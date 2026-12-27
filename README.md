# 第七张明信片 · La Settima Cartolina

一个在 3D 意大利里边走边学意大利语的游戏。双击 `启动游戏.bat` 即可开始（需要 Node.js，推荐 Chrome 或 Edge）。

![七座城市](docs/preview.jpg)

**在线玩**：<https://liyucheng1997.github.io/511_lab-italian-learning/>

**下载玩**：到 [Releases](https://github.com/Liyucheng1997/511_lab-italian-learning/releases/latest) 下载压缩包，解压后双击 `启动游戏.bat`。

## 内容
- 7 座城市：罗马、佛罗伦萨、威尼斯、那不勒斯、五渔村、米兰、托斯卡纳，21 个人物
- 63 段对话（21 个场景 × 初级 A1–A2 / 中级 B1 / 高级 B2–C1），共 376 个互动回合，63 条语法与文化笔记
- 4300 多条意大利语母语神经语音，逐词高亮；任意单词可点，看原形、语法、中文
- 6 个听力小游戏、听词寻物、间隔复习、开口跟读评分与语调对比
- 模型、贴图、音乐、环境声全部由代码生成

## 操作
WASD / 方向键 / 点地面移动，拖动转视角，滚轮缩放，E 互动，Shift 跑，M 地图，B 笔记本。
对话中：1–3 选择，R 重听，T 看翻译，空格继续。

## 开发
- `npm run dev` 开发，`npm run build` 构建
- 台词在 `src/content/*.js`，格式说明见 `src/content/parse.js` 开头
- 改台词后依次运行：`npm run content`（检查并提取）→ `npm run voice`（只补新语音，需 `pip install edge-tts` 和 ffmpeg）→ 新词补进 `tools/gloss.txt` 后 `python tools/gloss.py` → `python tools/font.py`
- 自动测试在 `tools/test/`，先 `npm run dev`，再在项目根目录运行，如 `python tools/test/t_dialogs.py`

## 说明
跟读评分用浏览器自带的语音识别（Chrome 会把录音发给 Google 识别），需要联网和麦克风权限；不想用可以随时跳过。其余内容离线可玩。

## 第三方
three.js（MIT）、N8AO（CC0），Bodoni Moda、Titillium Web、Noto Serif SC 字体（SIL OFL 1.1），地图轮廓来自 Natural Earth（公有领域），语音由微软在线语音合成生成。
