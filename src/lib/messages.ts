// Japanese source messages and their English translations.
export const messages: Record<string, string> = {
  マイコンをブレッドボードに挿す: "Mount the controller on the breadboard",
  "オス–オス": "Male–male",
  "{0} · 下向きオスヘッダー実装済み":
    "{0} · downward-facing male headers fitted",
  "電源を外し、Pico H（または下向きオスヘッダー付きPico）を部品面が上になるようMCU1の中央溝にまたがせます。USB端子を小さい行番号側へ向け、物理ピン1〜20をH6〜H25、40〜21をC6〜C25に挿します。GPはGPIO番号、pinは物理ピン番号、A〜Jと数字は穴の位置です。例：GP14は物理ピン19（H24）で、ジャンパ線は同じ導通列のJ24へ挿します。":
    "Disconnect power. Mount a Pico H (or Pico with downward-facing male headers) component side up across MCU1's center trench, with USB toward the low row numbers. Insert physical pins 1–20 into H6–H25 and 40–21 into C6–C25. GP identifies a GPIO, pin a physical pin, and A–J plus a number a breadboard hole. For example, GP14 is physical pin 19 (H24); connect its jumper to J24 on the same conductive strip.",
  "電源を外し、下向きのオスヘッダー付き30ピンESP32をMCU1とMCU2にまたがせます。USB端子を小さい行番号側へ向け、3V3をMCU1:A8、VINをMCU2:J8に合わせ、両側15本を8〜22行へ挿します。基板の幅に合わせて2枚の間隔を調整し、外側の空き穴へ配線します。38ピン版などピン配列の違う基板は対象外です。":
    "Disconnect power. Mount a 30-pin ESP32 with downward-facing male headers across MCU1 and MCU2, with USB toward the low row numbers. Align 3V3 with MCU1:A8 and VIN with MCU2:J8; insert both 15-pin banks into rows 8–22. Adjust the gap between breadboards to fit the board and connect jumpers to the exposed outer holes. Other pinouts, including 38-pin boards, are not supported.",
  "USBでビルド・実行": "Build and run over USB",
  "ESP32／PicoをUSB接続します（ESP32はMicroPythonと必要なドライバーを事前に導入）。MicroPythonが入っていないPicoは「MicroPythonを書き込む」で導入できます。PC版Chrome／EdgeでHTTPSまたはlocalhostから開き、「自動ビルド」→「接続してビルド・実行」で接続先を選ぶと、転送・ビルド・保存・実行が進みます。":
    "Connect an ESP32 or Pico via USB (install MicroPython and any required drivers on an ESP32 beforehand). A Pico without MicroPython can be set up with Install MicroPython. Open the app over HTTPS or localhost in desktop Chrome or Edge, then choose Auto build → Connect, build & run and select the port to upload, compile, save and run.",
  エラーはAIで解析: "Analyze errors with AI",
  "ビルドの失敗や動作のフィードバックをもとに、AIが原因と修正案を提示します。「AIによるコード変更」で、変更前に確認するか、自動修復するかを選べます。自動修復は最大3回まで再ビルドします。main.pyは上書きされ、直前のコードはバックアップされます。":
    "AI suggests causes and fixes based on build failures or behavior feedback. Under AI code changes, choose to approve changes or repair automatically. Automatic repair rebuilds up to three times. This replaces main.py and backs up the previous code.",
  自動ビルド: "Auto build",
  "自動ビルド・実行": "Auto build & run",
  ボードに接続中: "Connecting to board",
  実行環境を確認中: "Checking runtime",
  コードを転送中: "Uploading code",
  ボード上でビルド中: "Compiling on board",
  "main.pyを保存中": "Saving main.py",
  "実行中・ログを受信中": "Running \u00b7 receiving logs",
  "Raspberry Pi OSのコードはUSBシリアルから直接ビルドできません。ESP32またはPicoを選択してください。":
    "Raspberry Pi OS code cannot be built directly over USB serial. Select an ESP32 or Pico.",
  "この機能はMicroPython専用です。C++はコードをダウンロードして対応する開発環境でビルドしてください。":
    "This feature supports MicroPython. Download C++ code and build it with a compatible development environment.",
  "この回路には実行するコードがありません。":
    "This circuit has no executable code.",
  "コードが長すぎます。12000文字以内にしてください。":
    "Code must be no longer than 12,000 characters.",
  "シリアルポートを開けませんでした。": "Could not open the serial port.",
  "ボードとの接続が切れました。": "The board was disconnected.",
  "受信ログが多すぎます。出力頻度を下げてください。":
    "Too much serial output. Reduce the output rate.",
  "ボードの応答がタイムアウトしました。MicroPythonの導入と接続を確認してください。":
    "The board timed out. Check its connection and MicroPython installation.",
  "シリアルポートが接続されていません。": "No serial port is connected.",
  "MicroPythonが応答しません。MicroPythonが書き込まれていない可能性があります。Picoはこの画面の「MicroPythonを書き込む」から導入できます。ESP32はesptoolなどで導入してください。":
    "MicroPython is not responding. It may not be installed. For a Pico, use Install MicroPython in this dialog. For an ESP32, install it with a tool such as esptool.",
  "MicroPythonが入っていないPico": "Pico without MicroPython",
  ビルド成功: "Build succeeded",
  "{0} · main.pyを保存して実行を開始しました":
    "{0} · main.py saved and running",
  "新品のPicoはそのままUSB接続、書き込み済みのPicoはBOOTSELボタンを押しながら接続すると、RPI-RP2（Pico 2はRP2350）ドライブが現れます。「MicroPythonを書き込む」でそのドライブを選ぶと、MicroPython {0}を書き込みます。":
    "Connect a new Pico over USB as is, or hold BOOTSEL while connecting a programmed one, and an RPI-RP2 drive (RP2350 on Pico 2) appears. Select Install MicroPython and choose that drive to install MicroPython {0}.",
  MicroPythonを書き込む: "Install MicroPython",
  "{0}用UF2": "UF2 for {0}",
  "このブラウザはドライブへの直接書き込みに対応していません。UF2をダウンロードし、RPI-RP2（RP2350）ドライブへドラッグしてください。":
    "This browser cannot write to the drive directly. Download the UF2 and drag it onto the RPI-RP2 (RP2350) drive.",
  Picoのドライブを確認中: "Checking Pico drive",
  MicroPythonを準備中: "Preparing MicroPython",
  MicroPythonを書き込み中: "Installing MicroPython",
  "書き込みを中止しました。": "Installation stopped.",
  "ドライブの選択をキャンセルしました。": "Drive selection canceled.",
  "MicroPythonの書き込みに失敗しました。": "Failed to install MicroPython.",
  "MicroPythonを書き込みました。Picoの再起動後に「接続してビルド・実行」を押し、Picoのポートを選択してください。":
    "MicroPython installed. After the Pico restarts, select Connect, build & run and choose the Pico's port.",
  "選択したフォルダはPicoのドライブではありません。BOOTSELモードで表示されるRPI-RP2（Pico 2はRP2350）ドライブを選択してください。":
    "The selected folder is not a Pico drive. Choose the RPI-RP2 drive (RP2350 on Pico 2) shown in BOOTSEL mode.",
  "対応していないボードです。Raspberry Pi Pico／Pico 2のドライブを選択してください。":
    "Unsupported board. Choose a Raspberry Pi Pico or Pico 2 drive.",
  "MicroPythonのファームウェアが破損しています。":
    "The MicroPython firmware is corrupted.",
  "MicroPythonのファームウェアを取得できませんでした。":
    "Could not load the MicroPython firmware.",
  "MicroPythonから予期しない応答が返されました。":
    "Unexpected response from MicroPython.",
  "選択した基板と接続先の実行環境が一致しません。MicroPythonと基板を確認してください。":
    "The connected runtime does not match the selected board. Check the board and MicroPython installation.",
  "ボードとの接続を終了しました。": "Disconnected from the board.",
  "AIによるエラー解析は現在利用できません。":
    "AI error analysis is currently unavailable.",
  "AIがエラー解析を完了できませんでした。再試行してください。":
    "AI could not complete the error analysis. Please try again.",
  "AIの解析結果を読み取れませんでした。再試行してください。":
    "Could not read the AI analysis. Please try again.",
  "解析するコードとエラーログを確認してください。":
    "Check the code and error log to analyze.",
  "解析する回路データが不正です。": "The circuit data for analysis is invalid.",
  "AIによるエラー解析に失敗しました。": "AI error analysis failed.",
  "回路データを確認してください。": "Check the circuit data.",
  "ビルド・保存・プログラムの実行が完了しました。":
    "Build, save and program execution completed.",
  "接続を終了しました。ボード上のプログラムは停止しない場合があります。":
    "Disconnected. The program may continue running on the board.",
  "接続先の選択をキャンセルしました。": "Port selection was canceled.",
  "ビルドまたは実行に失敗しました。": "Build or execution failed.",
  "ESP32／PicoをUSBで接続し、接続先を選ぶと、転送・ビルド・保存・実行を自動で行います。ESP32はMicroPython導入済みのものを使ってください。PicoはMicroPythonが入っていなくても下から導入できます。":
    "Connect an ESP32 or Pico via USB and select its port to automatically upload, compile, save and run. Use an ESP32 with MicroPython already installed. A Pico without MicroPython can be set up below.",
  "現在のプログラムを中断し、main.pyを上書きします。元のファイルはmain.py.breadberry.bakに保存します。必要な外部ドライバーは事前に導入してください。":
    "The current program will be interrupted and main.py replaced. The original is backed up as main.py.breadberry.bak. Install any required external drivers first.",
  "Web Serialに対応したPC版Chrome／Edgeで、HTTPSまたはlocalhostから開いてください。":
    "Open this page over HTTPS or localhost in a desktop browser supporting Web Serial, such as Chrome or Edge.",
  "失敗したらAIで自動解析する（コード・回路・ログを送信）":
    "Automatically analyze failures with AI (sends code, circuit and logs)",
  "接続してビルド・実行": "Connect, build & run",
  切断: "Disconnect",
  ログを保存: "Save log",
  接続待ち: "Waiting for connection",
  "ビルド・保存済みです。実行ログを監視しています。切断してもボードは動作を続ける場合があります。":
    "Build and save completed. Monitoring runtime logs. The board may keep running after disconnecting.",
  "ビルド・実行ログ": "Build & runtime log",
  "ここにビルド結果と実行ログが表示されます。":
    "Build results and runtime logs will appear here.",
  修正案を作成中: "Preparing a fix",
  AIで再解析: "Analyze again with AI",
  AIエラー解析: "AI error analysis",
  エラーを解析中: "Analyzing error",
  AIでエラーを解析: "Analyze error with AI",
  修正コードを確認: "Review corrected code",
  "修正を反映して再ビルド・実行": "Apply fix, rebuild & run",

  "AIによるコード変更": "AI code changes",
  "変更前に確認する": "Ask before changing",
  "自動で修復する": "Repair automatically",
  "自動修復はコードを変更し、接続済みのボードで再ビルド・実行します。1回のビルドまたはフィードバックにつき最大{0}回です。": "Automatic repair changes the code, then rebuilds and runs it on the connected board, up to {0} times per build or feedback submission.",
  "自動修復: {0}/{1}回": "Automatic repair: {0}/{1}",
  "動作のフィードバック": "Behavior feedback",
  "例: ビルドは成功しましたが、LEDの点滅が速すぎます。1秒間隔にしてください。": "Example: The build succeeded, but the LED blinks too fast. Please change it to one-second intervals.",
  "コード・回路・ログと一緒にAIへ送信します。実行ログの監視中でも送信できます。": "Sent to AI with the code, circuit and logs. You can submit feedback while monitoring runtime logs.",
  "フィードバックから修正案を作成": "Suggest a fix from feedback",
  "AIによるファームウェア修復": "AI firmware repair",
  "解析を中止": "Cancel analysis",
  "この修正コードを反映してよいですか？": "Apply this corrected code?",
  "変更しない": "Keep current code",
  "自動修復を停止しました。修正案とログを確認してください。": "Automatic repair stopped. Review the suggested fix and logs.",
  "コードの変更案はありません。AIの対処方法を確認してください。": "No code change is suggested. Review the AI guidance.",
  "修正コードを反映しました。接続してビルド・実行してください。": "Corrected code applied. Connect the board to build and run it.",
  "解析中にコードまたは回路が変更されました。もう一度解析してください。": "The code or circuit changed during analysis. Please analyze it again.",

  回路図の操作: "Schematic controls",
  "CAD 回路図": "CAD schematic",
  縮小: "Zoom out",
  拡大: "Zoom in",
  全体表示: "Fit to view",
  "SVG 保存": "Save SVG",
  "74HC00 NANDゲート": "74HC00 NAND gates",
  "74HC08 ANDゲート": "74HC08 AND gates",
  "74HC32 ORゲート": "74HC32 OR gates",
  "74HC86 XORゲート": "74HC86 XOR gates",
  "74HC04 NOTゲート": "74HC04 NOT gates",
  "74HC14 シュミットトリガ": "74HC14 Schmitt triggers",
  "74HC74 Dフリップフロップ": "74HC74 D flip-flops",
  "74HC153 4入力マルチプレクサ": "74HC153 4-input multiplexer",
  コンデンサ: "Capacitor",
  "4連DIPスイッチ": "4-position DIP switch",
  ブレッドボードを管理: "Manage breadboards",
  "ブレッドボード {0}枚": "{0} breadboards",
  ブレッドボードを追加: "Add breadboard",
  部品や配線があるボードは削除できません:
    "Remove all parts and wires before removing a board",
  "{0}を削除": "Remove {0}",
  配置先のブレッドボード: "Destination breadboard",
  "ロジックICでつくる1bit CPU": "Build a 1-bit CPU with logic ICs",
  "4枚のブレッドボードで、1bitアキュムレータとALUを組み立てます。DIPスイッチで命令と入力を設定し、ボタンで1命令ずつ実行。マイコンは3.3Vの給電だけに使います。プログラムメモリ・自動実行・分岐は含みません。":
    "Build a 1-bit accumulator and ALU on four breadboards. Set the instruction and operand with DIP switches and execute one instruction per button press. The controller supplies 3.3V only. No program memory, automatic execution or branching is included.",
  "SW1: 1=入力D、2=OP0、3=OP1。OFF=0、ON=1。4=RESET（ONでA=0、実行時はOFF）。電源投入後は必ずRESETしてください。":
    "SW1: 1=operand D, 2=OP0, 3=OP1. OFF=0, ON=1. 4=RESET (ON clears A; OFF to execute). Always reset after power-up.",
  "OP1 OP0: 00=LOAD D、01=AND（A AND D）、10=XOR（A XOR D）、11=NOT A。SW2を押すとAを更新し、赤LEDでA=1を表示します。":
    "OP1 OP0: 00=LOAD D, 01=AND (A AND D), 10=XOR (A XOR D), 11=NOT A. Press SW2 to update A. The red LED indicates A=1.",
  "実行例: RESET→LOAD 1→AND 0→XOR 1→NOT。各命令でSW2を1回押すと、Aは0→1→0→1→0になります。":
    "Example: RESET → LOAD 1 → AND 0 → XOR 1 → NOT. Press SW2 once per instruction; A follows 0 → 1 → 0 → 1 → 0.",
  "命令と入力はクロック前に設定し、押している間は変更しないでください。RC＋74HC14でクロックを整形します。ボタンは200ms以上押し、離して300ms以上待ってから次を実行します。":
    "Set the instruction and operand before clocking and keep them stable during the press. RC + 74HC14 shapes the clock. Hold the button for at least 200ms and wait at least 300ms after release before the next instruction.",
  "74HCのPDIPを使用し、74HCTや表面実装品に置き換えないでください。ICは中央の溝を跨ぎ、切り欠きと1番ピンを実物のデータシートで確認します。未使用入力は固定、未使用出力は開放します。":
    "Use 74HC PDIP parts, not 74HCT or surface-mount parts. Straddle the center gap and check the notch and pin 1 against the device datasheet. Tie unused inputs to a defined level and leave unused outputs open.",
  "電源を切って配線し、各ICの100nFをVCC/GNDの近くに置きます。3.3VとGNDを4枚へ接続してください。レールが途中で分断されている製品では導通を確認し、同極レールを橋渡ししてください。":
    "Disconnect power before wiring. Place each 100nF capacitor near its IC VCC/GND pins. Connect 3.3V and GND across all four boards. Check continuity and bridge split power rails where needed.",
  "これは手動命令入力式の最小CPUです。PC・ROM・RAM・分岐命令はありません。回路の実機検証は未実施です。":
    "This is a minimal CPU with manually entered instructions. It has no PC, ROM, RAM or branch instructions. The hardware has not been tested.",
  命令に対応するALU結果を選択: "Select the ALU result for the instruction",
  "1bitアキュムレータAを保持": "Hold the 1-bit accumulator A",
  手動クロックのチャタリング対策: "Debounce the manual clock",
  "入力・命令・リセットを設定": "Set operand, instruction and reset",
  "1命令を実行する手動クロック": "Manual clock to execute one instruction",
  入力Dのプルダウン: "Pull down operand D",
  OP0のプルダウン: "Pull down OP0",
  OP1のプルダウン: "Pull down OP1",
  RESETのプルアップ: "Pull up RESET",
  クロックのRCプルアップ: "Clock RC pull-up",
  クロック放電時の電流制限: "Limit clock discharge current",
  LEDの電流制限: "Limit LED current",
  "{0}の電源バイパス": "{0} supply bypass",
  クロックのRCフィルタ: "Clock RC filter",
  "アキュムレータA=1を表示": "Indicate accumulator A=1",
  "GNDへ接続します。": "Connect to GND.",
  "3.3Vへ接続します。": "Connect to 3.3V.",
  "基板の給電端子を電源レールへ接続します。":
    "Connect the controller supply pins to the power rails.",
  "別のボードの同じ電源レールへ橋渡しします。":
    "Bridge to the same power rail on the next breadboard.",
  "OFF時の入力を0に固定します。": "Hold the input at 0 when OFF.",
  "RESETを通常HIGH、ONでLOWにします。":
    "Hold RESET HIGH normally; ON pulls it LOW.",
  "アキュムレータの非同期クリアへ接続します。":
    "Connect to the accumulator asynchronous clear.",
  "入力DをANDゲートへ接続します。": "Connect operand D to the AND gate.",
  "入力DをXORゲートへ接続します。": "Connect operand D to the XOR gate.",
  "LOAD命令の入力Dを選択候補0へ接続します。":
    "Connect operand D to mux input 0 for LOAD.",
  "OP0を選択ビットAへ接続します。": "Connect OP0 to select bit A.",
  "OP1を選択ビットBへ接続します。": "Connect OP1 to select bit B.",
  "AをANDゲートへ戻します。": "Feed A back to the AND gate.",
  "AをXORゲートへ戻します。": "Feed A back to the XOR gate.",
  "AND結果を選択候補1へ接続します。": "Connect the AND result to mux input 1.",
  "XOR結果を選択候補2へ接続します。": "Connect the XOR result to mux input 2.",
  "NOT Aを選択候補3へ接続します。": "Connect NOT A to mux input 3.",
  "命令の結果を次のAの入力Dへ接続します。":
    "Connect the instruction result to the next accumulator D input.",
  "100kΩと1uFでクロック入力を平滑化します。":
    "Filter the clock input with 100kΩ and 1uF.",
  "RC信号をシュミット入力へ接続します。":
    "Connect the RC signal to the Schmitt input.",
  "放電用抵抗へ接続します。": "Connect to the discharge resistor.",
  "クロックボタンを10kΩ経由で接続します。":
    "Connect the clock button through 10kΩ.",
  "押下時の立ち上がりでAを更新します。":
    "Update A on the rising edge when pressed.",
  "Aを2.2kΩ経由でLEDへ出力します。": "Drive the LED from A through 2.2kΩ.",
  "LEDのアノードへ接続します。": "Connect to the LED anode.",
  登録済みの商品候補: "Registered product candidates",
  "{0}の検索結果": "Search results for {0}",
  "確認できる国内ショップでの取り扱いが見つかりません。登録済みの検索リンクから、型番・ピン数・出品者を確認して購入してください。":
    "No verifiable store carries this part. Use the registered search link and check the model, pin count and seller before buying.",
  "在庫・価格・適合性は未確認です。商品ページで仕様と入数を確認してください。":
    "Stock, price and compatibility are unverified. Check specifications and pack size on the product page.",

  "対応するセンサー・部品": "Supported sensors and parts",
  部品一覧を閉じる: "Close parts catalog",
  "3Dモデルと名前を確認し、使いたい部品を選択してください。":
    "Browse the 3D models and names, then choose a part to use.",
  対応部品を検索: "Search supported parts",
  "{0}種類の部品": "{0} types of parts",
  "{0}の3Dモデル": "3D model of {0}",
  "{0}を選択": "Select {0}",
  この部品を使う: "Use this part",
  "3Dプレビューを表示できません。": "3D preview unavailable.",
  アクセスコードを入力: "Enter access code",
  "利用を開始するには、管理者から案内されたアクセスコードを入力してください。":
    "Enter the access code provided by your administrator to continue.",
  続ける: "Continue",
  操作チュートリアル: "Interactive tutorial",
  完了: "Finish",
  "「サンプル」から回路を選べます。今表示されている回路で操作を体験しましょう。":
    "Choose a circuit from Samples. Try the controls with the circuit already on screen.",
  "ここに作りたいものや修正内容を入力します。「回路を修正」で今の回路を変更できます。":
    "Describe what to build or change here. Revise circuit applies your changes to the current design.",
  "このボタンを押すと、対応部品の3Dモデルと名前を一覧で確認できます。":
    "Press this button to browse supported parts with their 3D models and names.",
  "組み立てを再生しています。このボタンで一時停止・再開できます。スライダーで工程を選べます。":
    "Assembly is playing. Use this button to pause or resume, or the slider to choose a step.",
  "Editorに切り替えました。部品を追加・移動し、レイアウトチェックで配置を確認できます。":
    "The workspace is now in Editor. Add or move parts and use Check layout to inspect their placement.",
  "部品リストはここからダウンロードできます。「保存」で回路を残し、「購入する」で商品を確認できます。":
    "Download the parts list here. Save keeps your circuit, and Buy parts shows matching products.",

  "3D表示を開始できませんでした。「回路図」タブで接続を確認できます。":
    "Could not start the 3D view. Check connections in the Schematic tab.",
  "WebGLを利用できません。3Dを表示できるブラウザをご利用ください。配置の変更は下の「配置する穴」からも行えます。":
    "WebGL is unavailable. Use a browser with 3D support. You can also move parts using the Placement hole field below.",
  ブレッドボードの3D配線モデル: "3D breadboard wiring model",
  回路設計チャット: "Circuit design chat",
  往復: "exchanges",
  設計モード: "Design mode",
  現在の回路を修正: "Revise current circuit",
  新しい回路: "New circuit",
  質問のみ: "Ask only",
  "「この抵抗は何のため？」「GP15を選んだ理由は？」など、回路やコードについて質問できます。回路は変更されません。":
    "Ask about the circuit or code, such as “What is this resistor for?” or “Why GP15?”. The circuit will not be changed.",
  "回答を考えています…": "Thinking about an answer…",
  質問を入力: "Ask a question",
  "例：この回路で抵抗が必要なのはなぜ？":
    "Example: Why does this circuit need a resistor?",
  回路は変更されません: "The circuit will not change",
  回答しています: "Answering",
  質問する: "Ask",
  "AIが回答を考えています…": "AI is preparing an answer…",
  "回答を取得できませんでした。": "Could not get an answer.",
  "AIへの質問は現在利用できません。": "Asking AI is currently unavailable.",
  "AIが回答を完了できませんでした。質問を短くして再試行してください。":
    "AI could not finish the answer. Shorten the question and try again.",
  "質問対象の回路データが不正です。プロジェクトを開き直してください。":
    "The circuit data for this question is invalid. Reopen the project.",
  "1〜2000文字で入力してください。会話が50往復に達した場合は新しい回路を開始してください。":
    "Enter 1–2000 characters. If the conversation has reached 50 exchanges, start a new circuit.",
  会話履歴: "Conversation history",
  回路設計の実行履歴: "Circuit design run history",
  "処理中…": "Processing…",
  実行中: "Running",
  正常終了: "Done",
  中断: "Stopped",
  "{0}ステップ": "{0} steps",
  "試行{0}": "Attempt {0}",
  回路生成: "Generate circuit",
  部品選定: "Select parts",
  接続検査: "Check connections",
  回路を自動修正: "Auto-repair circuit",
  検証完了: "Verified",
  開始: "Started",
  成功: "Passed",
  問題を検出: "Issue found",
  再試行: "Retry",
  指摘を反映して回路を修正: "Revise circuit using feedback",
  接続チェックを通過: "Passed connection check",
  補助レビューを実行: "Running assistant review",
  レビューを取得できませんでした: "Could not get a review",
  生成処理が完了: "Generation finished",
  検査エラーに基づき再生成: "Regenerating from check errors",
  レビューの修正指摘に基づき再生成: "Regenerating from review feedback",
  "部品選定: {0}": "Parts: {0}",
  "回路を見ながら、何度でも相談。": "Keep refining your circuit together.",
  "「抵抗を470Ωにして」「LEDを追加して」など、変更したいことを送信してください。サンプル回路からも始められます。":
    "Describe a change, such as “Use a 470Ω resistor” or “Add an LED”. You can start with a sample circuit.",
  あなた: "You",
  "回路を設計しています…": "Designing your circuit…",
  "この会話は50往復に達しました。「新しい回路」から続けてください。":
    "This conversation has reached 50 exchanges. Continue with New circuit.",
  変更したいことを入力: "Describe your changes",
  作りたいもの: "What would you like to build?",
  "例：LEDを青色に変更して、点滅間隔を1秒にして":
    "Example: Change the LED to blue and blink it every second",
  使用する基板: "Board",
  設計しています: "Designing",
  回路を生成: "Generate circuit",
  回路を修正: "Revise circuit",
  "AIが回路を設計しています…": "AI is designing the circuit…",
  "接続データを生成しています…": "Generating connection data…",
  "接続検査と補助レビューを進めています…":
    "Checking connections and running the advisory review…",
  "Ctrl / ⌘ + Enter で送信": "Ctrl / ⌘ + Enter to send",
  "3Dエディターを準備中": "Preparing the 3D editor",
  レイアウトエディター: "Layout editor",
  追加するパーツ: "Part to add",
  LEDの色: "LED color",
  追加するLEDの色: "Color of new LED",
  パーツを追加: "Add part",
  元に戻す: "Undo",
  やり直す: "Redo",
  レイアウトチェック: "Check layout",
  "3Dの部品をクリックして選択し、ドラッグして移動します。空いている穴のクリックでも移動できます。背景のドラッグで回転、スクロールでズーム。Escで移動をキャンセル。配線を変えた場合はコードも確認してください。":
    "Click a 3D part to select it, then drag it to move. You can also click an empty hole. Drag the background to rotate; scroll to zoom. Press Esc to cancel a move. Check the code after changing wiring.",
  真上から編集: "Edit from above",
  視点をリセット: "Reset camera",
  "選択:": "Selected:",
  なし: "None",
  "3D配置エディター": "3D layout editor",
  選択中のパーツ: "Selected part",
  部品: "Part",
  編集する部品: "Part to edit",
  選択してください: "Choose a part",
  先頭ピンの穴: "First pin hole",
  配置する穴: "Placement hole",
  "値・仕様": "Value / specification",
  パーツの値: "Part value",
  向きを反転: "Reverse orientation",
  部品を削除: "Delete part",
  "配線を編集（": "Edit wires (",
  "本）": " wires)",
  接続元: "From",
  配線の接続元: "Wire source",
  選択: "Choose",
  接続先: "To",
  配線の接続先: "Wire destination",
  ユーザーが追加した配線: "User-added wire",
  配線を追加: "Add wire",
  削除: "Delete",
  "レイアウトチェック: 問題は見つかりませんでした":
    "Layout check: No issues found",
  レイアウトチェック結果を閉じる: "Close layout check results",
  閉じる: "Close",
  部品を選択: "Select part",
  "表示モデルと導通列の検査です。実物の寸法・定格・動作を保証するものではありません。":
    "Checks the displayed model and breadboard connections. This does not guarantee physical dimensions, ratings, or operation.",
  "3Dプレビューを表示できません。下の色名から選択できます。":
    "The 3D preview is unavailable. Choose a color below.",
  LEDの色別3Dモデル: "LED 3D models by color",
  "追加するLEDを選択して「パーツを追加」を押してください。":
    "Choose an LED and press Add part.",
  "8色のLEDモデルプレビュー": "Preview of eight LED colors",
  "下の色名からLEDを選択してください。":
    "Choose an LED using the color names below.",
  LEDモデルの色: "LED model color",
  "商品検索に失敗しました。": "Product search failed.",
  "接続状態を確認できませんでした。閉じて再度お試しください。":
    "Could not check the connection. Close this window and try again.",
  "DigiKeyの商品検索は準備中です。管理者に連携設定を依頼してください。":
    "DigiKey search is not configured. Ask your administrator to set it up.",
  "利用期限が切れました。一覧を閉じて再度お試しください。":
    "Start a session in Connection settings to search for parts.",
  "接続状態を確認できませんでした。": "Could not check the connection.",
  部品を購入する: "Buy parts",
  購入一覧を閉じる: "Close purchase list",
  "AIが回路の仕様に最も合う商品を選択します。選定理由と商品ページの仕様・端子・入数を確認してください。商品や数量は変更できます。":
    "AI selects the product that best matches the circuit specifications. Check its reasoning, product specifications, pins, and pack size. You can change products and quantities.",
  接続設定を開く: "Open connection settings",
  "テスト用の商品情報です。実際の検索条件と一致しないためカートへ追加できません。":
    "These are test products and may not match your search. They cannot be added to the cart.",
  必要数: "Required:",
  再検索: "Search again",
  "商品検索・AIによる選定中…": "Searching and selecting with AI…",
  "候補が見つかりません。検索語や型番を変更してください。":
    "No candidates found. Try different search terms or a part number.",
  "AIの選定結果:": "AI recommendation:",
  "DigiKey・秋月・千石・共立・マルツ・Amazonを比較し、回路に合う商品を部品ごとに1つ選びます。売り切れ・在庫を確認できない商品はおすすめに含めません。":
    "AI compares DigiKey, Akizuki, Sengoku, Kyoritsu, Marutsu, and Amazon and chooses one suitable product per part. Sold-out products and products with unverified availability are excluded.",
  おすすめ購入リスト: "Recommended shopping list",
  "確認できた候補の中から、適合性・必要数量・価格を比較して選定しています。在庫・価格は取得時点の情報です。購入前に各商品ページで再確認してください。":
    "Selected from verified candidates by compatibility, required quantity, and price. Stock and prices reflect the information retrieved. Check each product page before purchasing.",
  "各ショップの商品・在庫を確認中…":
    "Checking products and availability across stores…",
  "在庫と適合性を確認できる商品が見つかりませんでした。再検索してください。":
    "No products with verified availability and compatibility were found. Please search again.",
  "時間内に在庫と適合性を確認できませんでした。候補から手動で選択するか、この部品だけ再検索してください。":
    "Availability and compatibility could not be verified in time. Select an option manually or retry this part.",
  "注文数 {0} × {1}個入り（必要数 {2}）":
    "Order {0} × {1} units per pack (required: {2})",
  価格は商品ページで確認: "Check the product page for the price",
  "商品代金 {0}（送料別）": "Product total {0} (excluding shipping)",
  "購入前の確認:": "Before purchasing:",
  "在庫確認:": "Availability:",
  "確認日時:": "Checked at:",
  "在庫 {0}（DigiKey API）": "In stock: {0} (DigiKey API)",
  "{0}の検索の参照元": "Search sources for {0}",
  "検索条件・DigiKeyの商品を変更": "Change search terms or DigiKey products",
  秋月電子通商: "Akizuki Denshi",
  千石電商: "Sengoku Densho",
  共立エレショップ: "Kyoritsu Eleshop",
  マルツ: "Marutsu",
  購入する商品: "Product to purchase",
  "購入対象に含めない（商品を選択）":
    "Exclude from purchase (select a product)",
  "· 在庫": "· In stock:",
  購入数量: "Order quantity",
  最少: "Minimum:",
  "/ 在庫": "/ In stock:",
  価格はDigiKeyで確認: "Check price on DigiKey",
  "最低購入数量・在庫数の範囲内で整数を指定してください。":
    "Enter a whole number within the minimum order and available stock limits.",
  "商品を選択 ·": "products selected ·",
  "＋ 価格未確認分": " + unpriced items",
  "概算・送料等を除く。同一商品は数量を合算します。最終価格と注文確定はDigiKeyで確認してください。":
    "Estimate excludes shipping and other fees. Quantities of identical products are combined. Confirm the final price and place your order on DigiKey.",
  "同一商品の合計数量を含め、最低購入数量・在庫数・購入上限を確認してください。":
    "Check minimum quantity, stock, and order limits, including combined quantities of identical products.",
  "購入する · DigiKeyのカートへ": "Buy · Open DigiKey cart",
  "DigiKeyへ送信しました。開いたタブで追加結果を確認してください。":
    "Sent to DigiKey. Check the new tab to confirm the items were added.",
  接続データから描画した回路図: "Schematic drawn from connection data",
  "接続図 · 交差する線は接続されません。端子名を基準に確認してください。":
    "Connection diagram · Crossing lines are not connected. Check the pin labels.",
  "3Dワークスペースを準備中": "Preparing the 3D workspace",
  "サンプル回路を開きました。生成APIは使用していません。":
    "Opened a sample circuit without using the generation API.",
  "セッションを開始しました。回路を生成できます。":
    "Session started. You can now generate circuits.",
  "接続できませんでした。": "Connection failed.",
  "接続設定からセッションを開始してください。":
    "Start a session in Connection settings.",
  "回路と会話履歴をこのブラウザに保存しました。":
    "Saved the circuit and conversation in this browser.",
  "回路の生成は完了しましたが、ブラウザに保存できません。JSONをダウンロードしてください。":
    "The circuit is ready, but browser storage failed. Download the JSON file.",
  "回路を生成し、保存しました。": "Circuit generated and saved.",
  "生成に失敗しました。": "Generation failed.",
  "手動編集後の補助レビューは未実施です。コードは自動更新されません。":
    "No advisory review has been run after manual editing. Code is not updated automatically.",
  "このプロジェクトは保存済みです。": "This project is already saved.",
  "編集した回路と配置を保存しました。": "Saved the edited circuit and layout.",
  "このブラウザに保存しました。プロジェクト一覧から開けます。":
    "Saved in this browser. Open it from Projects.",
  "クラウドに保存できなかったため、このブラウザに保存しました。":
    "Cloud storage failed. Saved in this browser instead.",
  "回答をクラウドに保存できませんでした。保存ボタンからこのブラウザに保存できます。":
    "Could not save the answer to the cloud. Use Save to keep it in this browser.",
  "保存できません。JSONをダウンロードしてください。":
    "Could not save. Download the JSON file.",
  "一覧を取得できません。": "Could not load the list.",
  "保存データがありません。": "No saved data found.",
  "保存したプロジェクトを開きました。": "Opened the saved project.",
  "読み込めませんでした。": "Could not load the project.",
  仕様: "Specification",
  数量: "Quantity",
  "breadberry ホーム": "breadberry home",
  接続設定: "Connection settings",
  アクティビティバー: "Activity bar",
  移動: "Navigation",
  ワークスペース: "Workspace",
  プロジェクト: "Projects",
  ワークスペースモード: "Workspace mode",
  "Viewer · 閲覧": "Viewer · View",
  "Editor · 編集": "Editor · Edit",
  "3Dと組み立て手順": "3D view and assembly steps",
  "部品の追加・移動・配線": "Add, move, and wire parts",
  回路ファイル: "Circuit files",
  サンプル: "Samples",
  温湿度センサー: "Temperature & humidity sensor",
  LEDブリンク: "LED blink",
  "DS18B20 温度計": "DS18B20 thermometer",
  OLEDディスプレイ: "OLED display",
  保存: "Save",
  エクスポート: "Export",
  サポート: "Support",
  使い方を見る: "View instructions",
  ヘルプ: "Help",
  手動編集した回路: "Manually edited circuit",
  AI生成: "AI generated",
  パーツライブラリ: "Parts library",
  "対応するセンサー・部品（": "Supported sensors and parts (",
  "種類）": " types)",
  "Raspberry Pi 4/5はADC非搭載です": "Raspberry Pi 4/5 has no built-in ADC",
  "（ADCが必要）": " (ADC required)",
  パーツを検索: "Search parts",
  "パーツを検索…": "Search parts…",
  この回路に必要なもの: "What this circuit needs",
  "該当する部品がありません。": "No matching parts.",
  部品リストをダウンロード: "Download parts list",
  購入する: "Buy parts",
  "小さな一歩が、大きな発見に。": "Small steps, big discoveries.",
  "すべてのパーツには役割があります。": "Every part has a purpose.",
  "ひとつずつ、つないでみましょう。": "Connect them one at a time.",
  回路の表示: "Circuit view",
  ブレッドボード: "Breadboard",
  回路図: "Schematic",
  コード: "Code",
  "400穴ブレッドボード": "400-point breadboard",
  表示をリセット: "Reset view",
  真上から表示: "View from above",
  全画面: "Full screen",
  "このブラウザは全画面表示に対応していません。":
    "This browser does not support full screen.",
  "ドラッグで回転 · スクロールでズーム": "Drag to rotate · Scroll to zoom",
  "配線ガイド · 実寸ではありません": "Wiring guide · Not to scale",
  ダウンロード: "Download",
  "必要なライブラリ・実行環境は下の設計メモをご確認ください。コードは自動実行されません。":
    "See the design notes below for required libraries and runtime setup. Code is not executed automatically.",
  一時停止: "Pause",
  組み立てを再生: "Play assembly",
  "回路のできあがり。": "Your circuit is ready.",
  "さあ、組み立てましょう。": "Let’s start assembling.",
  パーツを追加してください: "Add some parts",
  組み立て工程: "Assembly step",
  前の工程: "Previous step",
  次の工程: "Next step",
  再生速度: "Playback speed",
  組み立てガイド: "Assembly guide",
  すべての工程を表示中: "Showing all steps",
  工程を選んで確認できます: "Select a step to inspect",
  "配線中は電源をオフに。": "Turn off power while wiring.",
  "通電前に実物のピン表記を確認。":
    "Check physical pin labels before powering on.",
  "手動編集あり · Editorでレイアウトを確認してください":
    "Manually edited · Check the layout in Editor",
  接続データの整合性チェック済み: "Connection data consistency checked",
  "· 実機動作は未検証": "· Hardware operation not verified",
  サンプル回路: "Sample circuit",
  レビュー済み: "Reviewed",
  レビュー未実施: "Not reviewed",
  保存済み: "Saved",
  ブラウザでプレビュー: "Browser preview",
  設計ノート: "Design notes",
  "配線・コードの注意点を確認": "Review wiring and code notes",
  補助レビュー: "Advisory review",
  アイデアを伝える: "Share your idea",
  "つくりたいものを、あなたの言葉で。": "Describe what you want to build.",
  パーツをそろえる: "Gather your parts",
  "回路に必要な部品を、ひと目で。": "See all the parts your circuit needs.",
  "ひとつずつ、つなぐ": "Connect one at a time",
  "3Dガイドと一緒に、最初の一歩。": "Take the first step with the 3D guide.",
  "AIとの接続を、準備しよう。": "Get ready to connect with AI.",
  "キーはサーバーの環境変数で管理されます。設定がなくてもサンプル回路を体験できます。":
    "Keys are managed through server environment variables. You can explore sample circuits without configuring them.",
  設定済み: "Configured",
  未設定: "Not configured",
  アクセスコード: "Access code",
  セッションを開始: "Start session",
  セットアップ手順を見る: "View setup instructions",
  "つくる、の続きを。": "Pick up where you left off.",
  "このブラウザのセッションに紐づくプロジェクトです。":
    "Projects associated with this browser session.",
  ブラウザ保存: "Browser storage",
  "保存したプロジェクトがここに並びます。":
    "Your saved projects will appear here.",
  サンプルを保存する: "Save the sample",
  "まずは、回路をひとつ。": "Start with a circuit.",
  "「サンプル」から好きな回路を選びましょう。AIで作るなら、接続設定を済ませてチャットの「新しい回路」へ。":
    "Choose a circuit from Samples. To create one with AI, finish Connection settings and select New circuit in the chat.",
  "例：LEDを点滅させたい": "Example: Make an LED blink",
  回路ができる: "Create a circuit",
  "再生して、つなぎ方を見る。": "Play and watch the connections.",
  "Viewerの再生ボタンで、部品と配線を順番に確認。3Dはドラッグで回転でき、「回路図」「コード」にも切り替えられます。":
    "Use the Viewer play button to see parts and wires in order. Drag to rotate the 3D view, or switch to Schematic and Code.",
  組み立てガイドの各工程もクリックできます:
    "You can also click each step in the assembly guide",
  ひとつずつ確認: "Check each step",
  "調整したら、保存しよう。": "Make adjustments, then save.",
  "変更はチャットで相談するか、Editorで部品や配線を編集。「保存」した回路は「プロジェクト」から開けます。":
    "Ask the chat for changes, or edit parts and wiring in Editor. Open saved circuits from Projects.",
  "「エクスポート」でJSONのダウンロードもできます":
    "Use Export to download a JSON file",
  回路を編集: "Edit your circuit",
  "保存して、続きへ": "Save and continue later",
  チュートリアルを開く: "Open tutorial",
  使い方: "How to use",
  約30秒でわかる使い方: "Get started in 30 seconds",
  チュートリアルを閉じる: "Close tutorial",
  "アイデアから、動く回路へ。": "From an idea to a working circuit.",
  チュートリアルのステップ: "Tutorial steps",
  戻る: "Back",
  使ってみる: "Try it",
  次へ: "Next",
  "ヘッダーの本のアイコンから、いつでも見返せます":
    "Reopen this guide anytime using the book icon in the header",
  "A = アノード（長い脚）、K = カソード（短い脚）":
    "A = anode (long lead), K = cathode (short lead)",
  抵抗: "Resistor",
  "極性なし。指定の抵抗値を確認してください。":
    "No polarity. Check the specified resistance.",
  "DHT22 温湿度センサー": "DHT22 temperature & humidity sensor",
  "正面の通気穴を手前にして左から VCC / DATA / NC / GND。DATA に 10 kΩ プルアップが必要です。":
    "With the vented front facing you, pins from left: VCC / DATA / NC / GND. DATA needs a 10kΩ pull-up.",
  "CdS 光センサー": "CdS light sensor",
  "極性なし。抵抗との分圧回路が必要です。":
    "No polarity. Requires a resistor voltage divider.",
  "2ピン押しボタン": "Two-pin push button",
  "2ピン・常開タイプ。4ピンのタクトスイッチは対象外です。":
    "Two-pin, normally open switch. Four-pin tactile switches are not supported.",
  "BH1750 照度モジュール": "BH1750 light sensor module",
  "3.3 V 対応、プルアップ内蔵の4ピン変換基板。製品の印字を優先してください。":
    "3.3V four-pin breakout with built-in pull-ups. Follow the labels on your product.",
  "BME280 温湿度・気圧モジュール":
    "BME280 temperature, humidity & pressure module",
  "I2Cアドレス0x76。BMP280と異なり湿度も測れます。":
    "I2C address 0x76. Unlike BMP280, it also measures humidity.",
  "BMP280 温度・気圧モジュール": "BMP280 temperature & pressure module",
  "I2Cアドレス0x76。湿度は測れません。":
    "I2C address 0x76. Does not measure humidity.",
  "SHT31 温湿度モジュール": "SHT31 temperature & humidity module",
  "I2Cアドレス0x44。": "I2C address 0x44.",
  "{0} は出力可能なGPIOに接続してください（BLKは3.3Vも可）。":
    "Connect {0} to an output-capable GPIO (BLK may also connect to 3.3V).",
  "{0}: SPI信号をI2Cバスと共有できません。":
    "{0}: SPI signals cannot share an I2C bus.",
  "ST7789 1.54インチ TFT液晶 (M154-240240-RGB)":
    "ST7789 1.54-inch TFT LCD (M154-240240-RGB)",
  "秋月131019 / M154-240240-RGB。OLEDではなく240×240のTFT液晶。3.3V電源・3.3Vロジック専用（5V不可）。SCL=SCK、SDA=MOSIの4線式SPIで、I2Cではありません。RES/DC/CSは別々の出力GPIO、BLKは3.3Vまたは出力GPIO（HIGHで点灯）。8端子・2.54mmピッチ。基板32×43.72mm。ヘッダー実装状態を確認し、実物の端子印字を優先してください。":
    "Akizuki 131019 / M154-240240-RGB. 240×240 TFT LCD, not OLED. 3.3V supply and logic only; never use 5V. Four-wire SPI: SCL=SCK, SDA=MOSI, not I2C. RES/DC/CS need separate output GPIOs. BLK connects to 3.3V or an output GPIO (HIGH turns the backlight on). Eight pins at 2.54mm pitch; 32×43.72mm PCB. Check header assembly and follow the actual pin markings.",
  "SSD1306 OLEDディスプレイ": "SSD1306 OLED display",
  "128×64、I2Cアドレス0x3C、リセット回路内蔵の4端子モジュール。SPI版は対象外です。":
    "128×64, I2C address 0x3C, four-pin module with reset circuitry. SPI versions are not supported.",
  "DS18B20 温度センサー": "DS18B20 temperature sensor",
  "TO-92の平らな面を手前、脚を下にして左からGND / DQ / VDD。VDDは3.3V、DQは4.7kΩで3.3Vへプルアップ。寄生電源方式は使用しません。":
    "With the flat TO-92 face toward you and leads down, pins from left: GND / DQ / VDD. VDD = 3.3V; pull DQ up to 3.3V through 4.7kΩ. Parasitic power is not used.",
  可変抵抗: "Potentiometer",
  "10kΩの3端子可変抵抗。1=3.3V、3=GND、摺動端子W=ADC入力。端子の位置は製品仕様で確認。Pi 4/5はADC非搭載のため対象外です。":
    "10kΩ, three terminals. 1 = 3.3V, 3 = GND, wiper W = ADC input. Check physical pin positions. Pi 4/5 is not supported because it has no ADC.",
  "NTC サーミスタ": "NTC thermistor",
  "極性なし。10kΩ（25℃）を想定。3.3Vと10kΩ固定抵抗で分圧してADCで読み取ります。温度換算には実物のB定数・校正が必要です。Pi 4/5は対象外です。":
    "No polarity. Assumes 10kΩ at 25°C. Use a 3.3V divider with a fixed 10kΩ resistor and read it with an ADC. Temperature conversion requires the actual B coefficient and calibration. Pi 4/5 is not supported.",
  リードスイッチ: "Reed switch",
  "2端子・常開（NO）・無電圧接点タイプ。内部プルアップ対応GPIOとGNDの間に接続。磁石で開閉します。ガラス管の脚を根元で曲げないでください。":
    "Two-terminal, normally open dry contact. Connect between a GPIO with internal pull-up and GND. Operated by a magnet. Do not bend the leads at the glass body.",
  傾斜スイッチ: "Tilt switch",
  "2端子・無電圧接点のボール式。内部プルアップ対応GPIOとGNDの間に接続。向きによるON/OFFとチャタリングを考慮してください。":
    "Two-terminal ball-type dry contact. Connect between a GPIO with internal pull-up and GND. Account for orientation and contact bounce.",
  "部品IDが重複しています。": "Duplicate part IDs.",
  "存在しないピンへの配線があります。": "A wire connects to a nonexistent pin.",
  "配線が重複しています。": "Duplicate wires.",
  "同じピンに配線が集中しています。抵抗の端子を分岐点にしてください。":
    "Too many wires share a pin. Use a resistor terminal as a branch point.",
  "{0}: 電源レールの空き穴がありません。":
    "{0}: No free holes remain on the power rail.",
  "{0}.{1} の入力レベルが定義されていません。":
    "{0}.{1} has no defined input level. Connect it to a driver, supply, or pull resistor.",
  "{0}: スイッチを閉じると電源が短絡します。":
    "{0}: Closing the switch would short the power rails.",
  "{0}: DIPスイッチを閉じると電源が短絡します。":
    "{0}: Closing the DIP switch would short the power rails.",
  "{0}.{1}: IC出力を電源や別の出力に直結できません。":
    "{0}.{1}: Do not connect an IC output directly to power or another output.",
  "3.3 V と GND が短絡しています。": "3.3V and GND are shorted.",
  "GPIOを電源に直結できません。": "Do not connect a GPIO directly to power.",
  "GPIO同士を直結できません。": "Do not connect GPIOs directly to each other.",
  "抵抗値は 330Ω や 10kΩ の形式で指定してください。":
    "Specify resistance as 330Ω or 10kΩ.",
  "LEDのKはGNDに接続してください。": "Connect LED K to GND.",
  "LEDのAを電源やGPIOに直結できません。":
    "Do not connect LED A directly to power or a GPIO.",
  "LEDには直列抵抗が必要です。": "An LED requires a series resistor.",
  "LEDの直列抵抗は220Ω以上にしてください。":
    "Use an LED series resistor of at least 220Ω.",
  "LEDを抵抗経由でGPIOに接続してください。":
    "Connect the LED to a GPIO through a resistor.",
  "LEDを抵抗経由でGPIOまたはロジックIC出力に接続してください。":
    "Connect the LED through a resistor to a GPIO or logic IC output.",
  "Raspberry Pi I2C1はSCL=GPIO3、SDA=GPIO2を使用してください。":
    "For Raspberry Pi I2C1, use SCL = GPIO3 and SDA = GPIO2.",
  "NTCは10kΩ、端子1=3.3V、端子2=ADCと10kΩ抵抗経由のGNDにしてください。":
    "Use a 10kΩ NTC: pin 1 = 3.3V, pin 2 = ADC and GND through a 10kΩ resistor.",
  "DHT22 DATAには10kΩのプルアップが必要です。":
    "DHT22 DATA requires a 10kΩ pull-up.",
  "DS18B20 DQには4.7kΩのプルアップが必要です。":
    "DS18B20 DQ requires a 4.7kΩ pull-up.",
  "可変抵抗は10kΩ、1=3.3V、3=GND、W=ADC入力にしてください。":
    "Use a 10kΩ potentiometer: 1 = 3.3V, 3 = GND, W = ADC input.",
  "同じI2Cバスでアドレスが重複しています。別のセンサーかバスを選んでください。":
    "Duplicate addresses on the same I2C bus. Choose another sensor or bus.",
  "400穴 · 30列": "400 points · 30 rows",
  ジャンパワイヤー: "Jumper wires",
  "オス–オス / 基板側に合うメス端子":
    "Male–male / female connectors to match the board",
  お部屋の小さな気象台: "A little weather station",
  "はじめての LED ブリンク": "Your first blinking LED",
  "温度と湿度を読み取り、LEDで動作を知らせる。デスクの上からはじめる、小さなものづくり。":
    "Read temperature and humidity, with an LED to indicate operation. Start making at your desk.",
  "LEDがゆっくり点滅する、電子工作の最初の一歩。抵抗と極性を学びましょう。":
    "A slowly blinking LED: your first step in electronics. Learn about resistance and polarity.",
  動作を知らせるインジケーター: "Operation indicator",
  LEDに流れる電流を制限: "Limit current through the LED",
  "GPIOから330Ωの抵抗へ接続します。基板の印字を確認してください。":
    "Connect the GPIO to the 330Ω resistor. Check the labels on the board.",
  "抵抗の反対側をLEDの長い脚（A）と同じ導通列へつなぎます。":
    "Connect the other end of the resistor to the same connected row as the LED’s long lead (A).",
  "LEDの短い脚（K）をGNDへつなぎます。":
    "Connect the LED’s short lead (K) to GND.",
  "配線中はUSB電源を抜いてください。接続完了後、極性とピン番号を実物で照合してください。":
    "Unplug USB power while wiring. When finished, check polarity and pin numbers against the physical components.",
  "3Dは配線を示す模式モデルです。基板や部品の外形・ピン順は製品によって異なります。":
    "The 3D view is a schematic wiring model. Shapes and pin orders vary by product.",
  "お部屋の温度・湿度を計測": "Measure room temperature and humidity",
  DHT22のデータ線をプルアップ: "Pull up the DHT22 data line",
  "3.3VをセンサーのVCCへ。5V端子には接続しません。":
    "Connect 3.3V to sensor VCC. Do not use the 5V pin.",
  "基板とセンサーのGNDを共通にします。":
    "Connect the board and sensor grounds together.",
  "センサーのDATAをGPIOに接続します。NC端子は空けておきます。":
    "Connect sensor DATA to the GPIO. Leave NC unconnected.",
  "DATAと同じ導通列から10kΩの抵抗に接続します。":
    "Connect a 10kΩ resistor to the same connected row as DATA.",
  "10kΩ抵抗のもう一端をVCCと同じ導通列につなぎます。":
    "Connect the other end of the 10kΩ resistor to the same connected row as VCC.",
  "サンプル回路です。AIによる生成・レビューは行っていません。":
    "Sample circuit. No AI generation or review was performed.",
  DS18B20でつくる温度計: "DS18B20 thermometer",
  OLEDにメッセージを表示: "Display a message on an OLED",
  "3端子の温度センサーを1-Wireで読み取ります。":
    "Read a three-pin temperature sensor using 1-Wire.",
  "I2C接続の128×64 OLEDに文字を表示します。":
    "Display text on an I2C 128×64 OLED.",
  "配線中はUSB電源を抜き、実物の端子名を確認してください。3Dは配線用の模式モデルです。":
    "Unplug USB power while wiring and check the physical pin labels. The 3D view is a schematic wiring model.",
  温度を読み取る: "Read temperature",
  "1-Wireデータ線をプルアップ": "Pull up the 1-Wire data line",
  "VDDに3.3Vを供給します。": "Supply 3.3V to VDD.",
  "GNDを共通にします。": "Connect the grounds together.",
  "DQをデータ用GPIOに接続します。": "Connect DQ to the data GPIO.",
  "DQと同じ導通列から4.7kΩ抵抗へつなぎます。":
    "Connect the 4.7kΩ resistor to the same connected row as DQ.",
  "抵抗の反対側を3.3Vにつなぎます。":
    "Connect the other end of the resistor to 3.3V.",
  "Raspberry Pi OSで1-Wireを有効にし、/boot/firmware/config.txtにdtoverlay=w1-gpio,gpiopin=4を設定して再起動。w1-gpio/w1-thermを使用します。":
    "Enable 1-Wire on Raspberry Pi OS. Add dtoverlay=w1-gpio,gpiopin=4 to /boot/firmware/config.txt and reboot. Uses w1-gpio/w1-therm.",
  "MicroPythonのonewireとds18x20が必要です。12bit測定の変換完了まで750ms待ちます。":
    "Requires MicroPython onewire and ds18x20. Wait 750ms for a 12-bit conversion.",
  文字を表示: "Display text",
  "3.3VをVCCへ。実物の端子順を確認します。":
    "Connect 3.3V to VCC. Check the physical pin order.",
  "クロック線SCLをつなぎます。": "Connect the SCL clock line.",
  "データ線SDAをつなぎます。": "Connect the SDA data line.",
  "3.3V対応・プルアップとリセット回路内蔵の4端子SSD1306、アドレス0x3Cを想定。表示は実機上で行い、3D画面では再現しません。":
    "Assumes a 3.3V four-pin SSD1306 with built-in pull-ups and reset circuitry, address 0x3C. Text is displayed on real hardware, not simulated in 3D.",
  "Raspberry Pi OSでI2Cを有効化。Adafruit Blinkaの環境を構築し、仮想環境にadafruit-circuitpython-ssd1306をインストールしてください。":
    "Enable I2C on Raspberry Pi OS. Set up Adafruit Blinka and install adafruit-circuitpython-ssd1306 in a virtual environment.",
  "MicroPython用ssd1306.pyドライバを基板の/libへコピーしてください。MicroPython公式ドキュメントのSSD1306ドライバを使用します。":
    "Copy the MicroPython ssd1306.py driver to /lib on the board. Use the SSD1306 driver from the official MicroPython documentation.",
  "回路は未完成か、自動回路検査の上限（部品48個・配線240本）を超えています。":
    "The circuit is incomplete or exceeds the automatic check limits (48 parts, 240 wires).",
  ユーザーが追加した部品: "User-added part",
  "必要数は配線の本数です。セット商品の入数と、オス・メス端子を確認して購入数量を調整してください。":
    "The required count is the number of wires. Check pack size and connector genders before adjusting the order quantity.",
  "基板の型番・ピン数・ヘッダーの有無を確認してください。":
    "Check the board model, pin count, and whether headers are included.",
  "400穴・30列のブレッドボードを確認してください。":
    "Choose a 400-point, 30-row breadboard.",
  緑: "Green",
  赤: "Red",
  青: "Blue",
  黄: "Yellow",
  白: "White",
  オレンジ: "Orange",
  紫: "Purple",
  ピンク: "Pink",
  "FirestoreのプロジェクトIDが未設定です。サンプル回路をお試しください。":
    "Firestore project ID is not configured. Try a sample circuit.",
  "セッション署名キーを32文字以上で設定してください。":
    "Set a session signing key of at least 32 characters.",
  "利用期限が切れました。再度お試しください。":
    "Start a session in Connection settings to save projects.",
  "この送信元からは操作できません。":
    "Requests from this origin are not allowed.",
  "リクエストが空です。": "The request is empty.",
  "入力が長すぎます。": "The input is too long.",
  "JSONの形式が不正です。": "Invalid JSON format.",
  "処理に失敗しました。Firestoreの接続・権限を確認し、再試行してください。":
    "The operation failed. Check Firestore connectivity and permissions, then try again.",
  "入力が安全性検査で拒否されました。電子工作の依頼として書き直してください。":
    "Your request was rejected by the safety check. Please rewrite it as an electronics request.",
  "生成した設計が安全性検査を通過しませんでした。要件を変えて再試行してください。":
    "The generated design did not pass the safety check. Change the requirements and try again.",
  "本日の生成回数の上限に達しました。":
    "You have reached today’s generation limit.",
  "本日の部品検索回数の上限に達しました。":
    "You have reached today’s parts search limit.",
  "AIサービスへの接続がタイムアウトしました。時間をおいて再試行してください。":
    "The AI service connection timed out. Try again later.",
  "AIサービスから不正な応答が返されました。":
    "The AI service returned an invalid response.",
  "回路生成は現在利用できません。サンプル回路をお試しください。":
    "Circuit generation is currently unavailable. Try a sample circuit.",
  "AIが設計を完了できませんでした。対応部品を使う、より小さな回路を指定してください。":
    "AI could not finish the design. Request a smaller circuit using supported parts.",
  "選択された基板と設計が一致しません。":
    "The design does not match the selected board.",
  "対応する回路形式ではありません。": "Unsupported circuit format.",
  不正な回路: "Invalid circuit",
  "補助レビューは現在利用できないため、実施していません。":
    "Advisory review is currently unavailable and has not been performed.",
  "補助レビューの応答を取得できませんでした。設計は保存できますが、補助レビューは未実施です。":
    "Could not get a response from the review service. You can save the design, but no advisory review was performed.",
  "DigiKeyの商品情報・通貨を確認できませんでした。再検索してください。":
    "Could not verify DigiKey product data or currency. Search again.",
  "DigiKeyに接続できませんでした。時間をおいて再検索してください。":
    "Could not connect to DigiKey. Try again later.",
  "DigiKeyの検索上限に達しました。時間をおいて再検索してください。":
    "DigiKey’s search limit was reached. Try again later.",
  "DigiKeyの認証に失敗しました。管理者に連携設定の確認を依頼してください。":
    "DigiKey authentication failed. Ask your administrator to check the configuration.",
  "DigiKeyの商品検索に失敗しました。時間をおいて再検索してください。":
    "DigiKey product search failed. Try again later.",
  "DigiKeyから不正な応答が返されました。":
    "DigiKey returned an invalid response.",
  "DigiKeyの認証応答が不正です。":
    "DigiKey returned an invalid authentication response.",
  "必要数量を購入できる候補がありません。":
    "No candidate can supply the required quantity.",
  "自動選択は現在利用できません。商品は手動で選択できます。":
    "Automatic selection is currently unavailable. You can select a product manually.",
  "AIの商品選定結果を確認できませんでした。再検索するか手動で選択してください。":
    "Could not verify AI’s product selection. Search again or select manually.",
  "配線 {0} → {1} を削除": "Delete wire {0} → {1}",
  "要確認: {0}件": "Needs attention: {0}",
  "{0}のLEDモデルを選択": "Select {0} LED model",
  "{0}の購入候補": "Purchase options for {0}",
  "{0}の検索語": "Search terms for {0}",
  "{0}の商品": "Product for {0}",
  "{0}の購入数量": "Order quantity for {0}",
  "{0} / 個": "{0} / unit",
  "{0}を使う回路と動作確認用のコードを作成してください。":
    "Create a circuit using {0} and code to test it.",
  "現在の回路に{0}を追加してください。": "Add {0} to the current circuit.",
  "{0}の使い方と注意点を教えてください。":
    "Explain how to use {0} and what to watch out for.",
  "ジャンパ線をつなぐ {0}": "Connect jumper wire {0}",
  "ステップ{0}：{1}": "Step {0}: {1}",
  "AIサービスがリクエストを処理できませんでした（{0}）。管理者はモデル名・APIキー・利用枠を確認してください。":
    "The AI service could not process the request ({0}). Administrators should check the model, API key, and quota.",
  "生成した設計は接続検査を通過しませんでした。{0} 要件を具体化して再試行してください。":
    "The generated design failed connection checks. {0} Refine the requirements and try again.",
  "3.3V対応・I2C設定済み・プルアップ内蔵の変換基板を使用。4信号を端子名で対応させて配線してください。図の並びは接続用の模式配置です。実物の印字を優先し、ピン順が違う場合はジャンパ線で引き出してください。{0}":
    "Use a 3.3V I2C breakout with built-in pull-ups. Match all four signals by pin label. The diagram is schematic; follow physical labels and use jumpers if the pin order differs. {0}",
  "不正な穴: {0}": "Invalid hole: {0}",
  "未対応ピン: {0}": "Unsupported pin: {0}",
  "{0} · 基板印字": "{0} · board label",
  "存在しないピン: {0}": "Nonexistent pin: {0}",
  "{0}: 導通列にジャンパ線を挿す空き穴がありません。":
    "{0}: No free hole for a jumper in this connected row.",
  "{0}: 接続できる空き穴がありません。":
    "{0}: No accessible hole is available for this connection.",
  "{0}: 電源レールに接続できる空き穴がありません。":
    "{0}: No accessible hole remains on the power rail.",
  "{0}: 液晶基板が接続先を覆っています。液晶を移動してください。":
    "{0}: The LCD covers this connection. Move the LCD.",
  "{0}: 液晶基板の外側にジャンパ線を挿す空き穴がありません。液晶の端子列をE列（通常向き）またはF列（反転）へ移動し、分岐用の穴を確保してください。":
    "{0}: No free jumper hole remains outside the LCD PCB. Move its header to column E (normal) or F (reversed) to leave room for branches.",
  "{0} · {1}を置く": "{0} · Place {1}",
  "{0} {1}。{2}": "{0} {1}. {2}",
  "接続先が不正です: {0} → {1}": "Invalid connection: {0} → {1}",
  "{0} の端子同士が短絡しています。": "{0} has shorted pins.",
  "{0}.{1} が未接続です。": "{0}.{1} is not connected.",
  "{0} の電源配線を確認してください。": "Check power wiring for {0}.",
  "{0}は内部プルアップ対応GPIOとGNDの間に接続してください。":
    "Connect {0} between a GPIO with internal pull-up and GND.",
  "{0}.{1} は双方向GPIOに接続してください。":
    "Connect {0}.{1} to a bidirectional GPIO.",
  "{0}には3.3V・抵抗・ADC入力の分圧回路が必要です。":
    "{0} requires a 3.3V resistor divider and an ADC input.",
  "{0}: {1} はブレッドボードの範囲外です。":
    "{0}: {1} is outside the breadboard.",
  "{0}: {1} が同じ穴を使用しています。": "{0}: {1} share the same hole.",
  "{0}: {1} が導通列を共有し、意図しない接続になります。":
    "{0}: {1} share a connected row, creating an unintended connection.",
  "{0}: 部品の本体が基板の外にはみ出しています。":
    "{0}: The part body extends beyond the breadboard.",
  "{0}: 部品の表示領域が重なっています。": "{0}: Part display areas overlap.",
  " ＋ 価格未確認分": " + unpriced items",
  "アクセスコードが正しくありません。": "Incorrect access code.",
  "保存する回路データが不正です。": "The circuit data to save is invalid.",
  "部品IDまたは配線の接続先が不正です。": "Invalid part IDs or wire endpoints.",
  "検索語と回路・部品情報を確認してください。":
    "Check the search terms, circuit, and part information.",
  "回路情報が不正です。プロジェクトを開き直してください。":
    "Invalid circuit data. Reopen the project.",
  "対象の部品が見つかりません。": "The requested part was not found.",
  "テスト用の商品情報のため自動選択しません。":
    "Test product data is not selected automatically.",
  "{0} 商品は手動で選択できます。": "{0} You can select a product manually.",
  "AIの自動選択を利用できません。商品は手動で選択できます。":
    "AI selection is unavailable. You can select a product manually.",
  "1〜2000文字で入力し、基板を選択してください。会話が50往復に達した場合は新しい回路を開始してください。":
    "Enter 1–2000 characters and select a board. Start a new circuit after 50 exchanges.",
  "修正元の回路データが不正です。プロジェクトを開き直してください。":
    "The source circuit is invalid. Reopen the project.",
  "回路生成は現在利用できません。":
    "Circuit generation is currently unavailable.",
  "保存に失敗しました。回路をJSONでダウンロードして保管してください。":
    "Saving failed. Download the circuit as JSON to keep it.",
  "プロジェクトが見つかりません。": "Project not found.",
  "確認済み {0} / {1} 部品": "Checked {0} / {1} parts",
  商品検索の進捗: "Product search progress",
  "見つかった商品から表示します。1部品の検索は最大80秒で一旦終了し、未完了の部品だけ再試行できます。":
    "Products appear as they are found. Each part's search stops after 80 seconds; you can retry unfinished parts.",
  検索を中止: "Stop search",
  未完了の部品を再試行: "Retry unfinished parts",
  この部品を再試行: "Retry this part",
  順番待ち: "Queued",
  "検索を開始しています…": "Starting search…",
  "DigiKeyの商品を検索中…": "Searching DigiKey…",
  "各ショップの商品を検索中…": "Searching stores…",
  "在庫・仕様を確認中…": "Checking stock and specifications…",
  確認完了: "Checked",
  "接続状態を確認中…": "Checking connection…",
  "DigiKeyの候補 {0}件を取得済み。下の詳細から選択できます。":
    "Found {0} DigiKey options. Select them in the details below.",
  "検索に時間がかかっているため中断しました。取得済みの候補を確認するか、この部品だけ再試行してください。":
    "Search timed out. Review the options already found or retry this part.",
  "検索を中止しました。未完了の部品だけ再試行できます。":
    "Search stopped. You can retry unfinished parts.",
  "接続状態の確認がタイムアウトしました。閉じて再度お試しください。":
    "Checking the connection timed out. Close and try again.",
  "利用状況の確認がタイムアウトしました。接続状態を確認して再試行してください。":
    "Checking usage limits timed out. Check the connection and try again.",
  "商品検索に失敗しました。接続状態を確認して再試行してください。":
    "Product search failed. Check the connection and try again.",
  "商品検索の応答が空です。再試行してください。":
    "Product search returned an empty response. Try again.",
  "商品検索の応答を確認できませんでした。":
    "Could not read the product search response.",
  "検索の応答が途中で途切れました。取得済みの候補を確認するか再試行してください。":
    "The search connection was interrupted. Review the options already found or try again.",
  "DigiKey・秋月・千石・共立・マルツ・Amazonから、回路に合う商品を見つけ次第表示します。全ショップを検索するとは限りません。売り切れ・在庫を確認できない商品はおすすめに含めません。":
    "Suitable products from DigiKey, Akizuki, Sengoku, Kyoritsu, Marutsu or Amazon appear as soon as they are verified. Not every store is searched. Sold-out products and products with unverified stock are excluded.",
  "適合性・必要数量を確認し、価格も考慮した商品を部品ごとに1つ表示します。在庫・価格は取得時点の情報です。購入前に各商品ページで再確認してください。":
    "One suitable product is shown per part after checking specifications, quantity and price. Stock and prices reflect the time checked. Confirm details on the product page before purchasing.",
  "有力な商品を検索中…": "Searching for a suitable product…",
  "DigiKeyは検索上限に達したため、今回の検索対象から外しています。ほかのショップは引き続き検索できます。":
    "DigiKey has reached its search limit and is excluded from this search. Other stores remain available.",
  "本日のショップ検索・商品確認回数の上限に達しました。":
    "Today's limit for store searches and product verification has been reached.",
  "リクエストがセキュリティ検査で拒否されました。入力内容を見直して再試行してください。":
    "The request was blocked by a security check. Review your input and try again.",
  "リクエストが集中しています。しばらく待ってから再試行してください。":
    "Too many requests. Wait a moment and try again.",
};
