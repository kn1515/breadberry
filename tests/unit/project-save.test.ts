import { test } from "node:test";
import assert from "node:assert/strict";
import { NextRequest } from "next/server";
import { database, newSession } from "../../src/lib/server";
import { POST } from "../../src/app/api/generate/route";
import { demoCircuit } from "../../src/lib/demo";

test("generated circuits are saved under a real users/{id} document", async (t) => {
  const env: Record<string, string> = {
    GOOGLE_CLOUD_PROJECT: "test-project-save",
    SESSION_SECRET: "project-save-session-secret-over-32-chars",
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
  const db = database();
  t.mock.method(
    db,
    "runTransaction",
    async (work: (tx: unknown) => Promise<unknown>) =>
      work({
        getAll: async (...refs: unknown[]) =>
          refs.map(() => ({ data: () => undefined })),
        set: () => {},
      }),
  );
  const writes: { path: string; data: Record<string, unknown> }[] = [];
  let fail = false;
  const realBatch = db.batch.bind(db);
  t.mock.method(db, "batch", () => {
    // Run the real client-side validation so unsupported values fail here too.
    const real = realBatch();
    const pending: typeof writes = [];
    return {
      set(ref: { path: string }, data: Record<string, unknown>, opts?: object) {
        real.set(ref as never, data, opts as never);
        pending.push({ path: ref.path, data });
        return this;
      },
      async commit() {
        if (fail) throw Object.assign(new Error("denied"), { code: 7 });
        writes.push(...pending);
      },
    };
  });
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      candidates: [
        {
          finishReason: "STOP",
          content: {
            parts: [{ text: JSON.stringify(demoCircuit("pico", "led")) }],
          },
        },
      ],
    }),
  );
  const generate = (accept: string) =>
    POST(
      new NextRequest("http://localhost/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          accept,
          cookie: `bb_session=${newSession()}`,
        },
        body: JSON.stringify({ prompt: "LEDを点滅", board: "pico" }),
      }),
    );
  const lastLine = async (res: Response) => {
    const lines = (await res.text()).trim().split("\n");
    const last = JSON.parse(lines[lines.length - 1]);
    return last.type ? last.data : last;
  };

  for (const accept of ["application/json", "application/x-ndjson"]) {
    writes.length = 0;
    const project = await lastLine(await generate(accept));
    assert.equal(project.storage, "firestore");
    assert.equal(writes.length, 2);
    assert.match(writes[0].path, /^users\/[0-9a-f-]{36}$/);
    assert.equal(writes[0].data.lastProjectId, project.id);
    assert.equal(writes[1].path, `${writes[0].path}/projects/${project.id}`);
    assert.equal(
      (writes[1].data.circuit as { title: string }).title,
      project.circuit.title,
    );
  }

  // A failed write is logged and falls back to browser storage visibly.
  fail = true;
  const logged: string[] = [];
  t.mock.method(console, "error", (line: string) => logged.push(line));
  const fallback = await lastLine(await generate("application/json"));
  assert.equal(fallback.storage, "browser");
  assert.match(fallback.warning, /保存に失敗しました/);
  assert.ok(
    logged.some((line) => /"operation":"generate.save".*"code":7/.test(line)),
  );
});
