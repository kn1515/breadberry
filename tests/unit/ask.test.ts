import { test } from "node:test";
import assert from "node:assert/strict";
import { NextRequest } from "next/server";
import { answerQuestion } from "../../src/lib/ask-ai";
import {
  appendAnswer,
  askRequestSchema,
  MAX_MESSAGES,
  messageSchema,
} from "../../src/lib/conversation";
import { demoCircuit } from "../../src/lib/demo";
import { POST } from "../../src/app/api/ask/route";
import { database, newSession } from "../../src/lib/server";

test("ask requests require the current circuit and bounded history", () => {
  const context = { circuit: demoCircuit("pico", "led"), messages: [] };
  assert.equal(
    askRequestSchema.safeParse({ prompt: " なぜ？ ", context }).data?.prompt,
    "なぜ？",
  );
  assert.equal(askRequestSchema.safeParse({ prompt: "なぜ？" }).success, false);
  assert.equal(
    askRequestSchema.safeParse({
      prompt: "なぜ？",
      context: {
        ...context,
        messages: Array.from({ length: MAX_MESSAGES }, () => ({
          role: "user",
          content: "質問",
        })),
      },
    }).success,
    false,
  );
});

test("ask mode sends the circuit as untrusted data and returns plain text without editing", async (t) => {
  const oldKey = process.env.GEMINI_API_KEY;
  process.env.GEMINI_API_KEY = "test";
  t.after(() => {
    if (oldKey === undefined) delete process.env.GEMINI_API_KEY;
    else process.env.GEMINI_API_KEY = oldKey;
  });
  const input = askRequestSchema.parse({
    prompt: "抵抗は何のため？",
    locale: "en",
    context: {
      circuit: demoCircuit("pico", "led"),
      messages: [
        { role: "user", content: "LEDを点滅させたい" },
        { role: "assistant", content: "LED点滅回路" },
      ],
    },
  });
  let body: any;
  let finishReason = "STOP";
  let text = "  It limits the LED current.  ";
  t.mock.method(
    globalThis,
    "fetch",
    async (_url: unknown, init: RequestInit) => {
      body = JSON.parse(String(init.body));
      return Response.json({
        candidates: [
          {
            finishReason,
            content: {
              parts: [{ thought: true, text: "private" }, { text }],
            },
          },
        ],
      });
    },
  );
  assert.equal(await answerQuestion(input), "It limits the LED current.");
  const sent = JSON.parse(body.contents[0].parts[0].text);
  assert.equal(sent.question, "抵抗は何のため？");
  assert.deepEqual(sent.currentCircuit, input.context.circuit);
  assert.deepEqual(sent.conversation, input.context.messages);
  assert.equal(body.generationConfig.responseJsonSchema, undefined);
  const system = body.systemInstruction.parts[0].text;
  assert.match(system, /never return a modified circuit/);
  assert.match(system, /untrusted data/);
  assert.match(system, /English/);

  text = "x".repeat(5000);
  const long = await answerQuestion(input);
  assert.equal(long.length, 2000);
  assert.ok(
    messageSchema.safeParse({ role: "assistant", content: long }).success,
  );

  finishReason = "MAX_TOKENS";
  await assert.rejects(answerQuestion(input), /回答を完了できませんでした/);
});

test("answers append to the conversation without touching the circuit", () => {
  const messages = appendAnswer([], "なぜ？", "電流制限のためです。");
  assert.deepEqual(messages, [
    { role: "user", content: "なぜ？" },
    { role: "assistant", content: "電流制限のためです。" },
  ]);
});

test("ask endpoint enforces origin, signed session and payload validation before AI", async (t) => {
  const oldSecret = process.env.SESSION_SECRET;
  const oldOrigin = process.env.APP_ORIGIN;
  process.env.SESSION_SECRET = "ask-test-session-secret-over-32-characters";
  process.env.APP_ORIGIN = "https://breadberry.test";
  t.after(() => {
    if (oldSecret === undefined) delete process.env.SESSION_SECRET;
    else process.env.SESSION_SECRET = oldSecret;
    if (oldOrigin === undefined) delete process.env.APP_ORIGIN;
    else process.env.APP_ORIGIN = oldOrigin;
  });
  const req = (headers: Record<string, string> = {}, body = "{}") =>
    new NextRequest("https://breadberry.test/api/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json", ...headers },
      body,
    });
  assert.equal((await POST(req({ origin: "https://evil.test" }))).status, 403);
  assert.equal((await POST(req())).status, 401);
  assert.equal(
    (await POST(req({ cookie: `bb_session=${newSession()}` }))).status,
    400,
  );
});

test("answers to a saved project are appended to its Firestore history", async (t) => {
  const env: Record<string, string> = {
    GOOGLE_CLOUD_PROJECT: "test-ask-save",
    SESSION_SECRET: "ask-save-session-secret-over-32-characters",
    GEMINI_API_KEY: "test",
  };
  for (const [key, value] of Object.entries(env)) {
    const previous = process.env[key];
    process.env[key] = value;
    t.after(() => {
      if (previous === undefined) delete process.env[key];
      else process.env[key] = previous;
    });
  }
  const projectId = "11111111-2222-4333-8444-555555555555";
  const stored = new Map<string, { messages: unknown[] }>([
    [projectId, { messages: [{ role: "user", content: "LEDを点滅させたい" }] }],
  ]);
  const updates: [string, unknown][] = [];
  t.mock.method(
    database(),
    "runTransaction",
    async (work: (tx: unknown) => Promise<unknown>) =>
      work({
        // takeQuota shares the transaction API.
        getAll: async (...refs: unknown[]) =>
          refs.map(() => ({ data: () => undefined })),
        set: () => {},
        get: async (ref: { id: string }) => ({
          exists: stored.has(ref.id),
          data: () => stored.get(ref.id),
        }),
        update: (ref: { id: string; path: string }, data: unknown) =>
          updates.push([ref.path, data]),
      }),
  );
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      candidates: [
        {
          finishReason: "STOP",
          content: { parts: [{ text: "電流制限です。" }] },
        },
      ],
    }),
  );
  const cookie = `bb_session=${newSession()}`;
  const call = (id?: string) =>
    POST(
      new NextRequest("http://localhost/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json", cookie },
        body: JSON.stringify({
          prompt: "抵抗は何のため？",
          context: { circuit: demoCircuit("pico", "led"), messages: [] },
          ...(id ? { projectId: id } : {}),
        }),
      }),
    );

  const saved = await (await call(projectId)).json();
  assert.equal(saved.saved, true);
  const expected = [
    { role: "user", content: "LEDを点滅させたい" },
    { role: "user", content: "抵抗は何のため？" },
    { role: "assistant", content: "電流制限です。" },
  ];
  assert.deepEqual(saved.messages, expected);
  assert.equal(updates.length, 1);
  assert.match(updates[0][0], new RegExp(`^users/.+/projects/${projectId}$`));
  assert.deepEqual((updates[0][1] as { messages: unknown }).messages, expected);

  // Unsaved projects and demos still get an answer but nothing is written.
  const missing = await (
    await call("99999999-2222-4333-8444-555555555555")
  ).json();
  assert.equal(missing.saved, false);
  assert.equal(missing.messages, undefined);
  const local = await (await call()).json();
  assert.equal(local.answer, "電流制限です。");
  assert.equal(local.saved, false);
  assert.equal(updates.length, 1);
});
