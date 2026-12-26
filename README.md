# 任务布置 · dsh-task-interview

[![npm](https://img.shields.io/npm/v/dsh-task-interview.svg)](https://www.npmjs.com/package/dsh-task-interview)
[![license](https://img.shields.io/npm/l/dsh-task-interview.svg)](./LICENSE)

一个给 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness)（DSH）用的**需求访谈板**：先定一个时长，然后与 DSH 一对一逐层把任务聊清楚；右侧实时整理需求，时间到后生成结论，结束后导出需求文档，或一键发进 DSH 工作区直接执行。任务做完后想继续调整，也可以从任意对话的右上角打开它，让它读取当前对话、接上上一轮，把后续修改一轮轮聊清楚并发回同一个对话。

> A voice-first requirement interview board for DeepSeek Harness: pick a duration, let DSH interview you layer by layer, watch the brief fill in live, then export a complete requirements document or send it to a new DSH session to execute. You can also open it from a conversation's right sidebar to read the current task, carry the previous round forward, and send each new round of adjustments back into the same conversation. Voice is optional — typing always works.

![访谈页](task-brief/docs/screenshots/interview.png)

## 它解决什么问题

把一件模糊的事交给 AI 执行，最容易翻车的地方不是模型能力，而是**需求没说清**。这个插件把"说需求"变成一场有时间盒的访谈：

- **先定边界**：3 / 5 / 10 / 15 / 30 分钟，时钟到了才解锁结论；结束权始终在你。
- **逐层追问**：一次只问一个最关键的问题，同时更新 16 个需求分区（背景、目标、对象、功能、数据、约束、验收……）。
- **看得见进度**：右侧需求板实时填充，未确认项单独列出，不会聊着聊着忘掉。
- **结果是文档，不是聊天记录**：结束或时间到后生成 3000–5000 字中文 Markdown 需求文档，带「背景与目标 / 要做成什么 / 功能需求 / 验收标准 / 执行步骤建议 / 待确认事项」等章节。
- **能直接开工**：导出 `.md`，或选择工作区/新建项目，把文档发进一个新的 DSH 会话执行。
- **能接着改**：在已有对话的右上角打开任务布置，自动读取当前对话并接上上一轮安排；每轮结束时把调整发回当前对话，直到满意为止。
- **断点不丢**：访谈、文档、语音设置都保存在本机，刷新或重启 DSH 后可恢复；6 小时后自动过期清理。

## 从当前对话继续调整

任务做完后想继续改，不用从头再说一遍。打开一个已有对话，点对话标题栏右侧的「任务布置」按钮（或从右侧栏引导卡打开），插件会：

1. 读取当前对话里最近的用户/助手文本（约 18,000 字符，仅用于本次访谈）；
2. 自动接上**同一个对话**上一轮的访谈安排（6 小时内有效）；
3. 你像第一次一样用语音或文字说明这一轮想改什么；
4. 结束时把调整后的安排发回**当前这个对话**，不新建会话，DSH 会接着现有结果修改；
5. 不满意就「再聊一轮」，每轮都会记录轮次并沿用上一轮的需求草稿。

从左侧栏打开的「任务布置」仍保留原来的独立模式：结束后可以选择工作区，把文档发进一个新会话。

![对话右侧栏中的任务布置](task-brief/docs/screenshots/31-conversation-sidebar.png)

## 界面

| 开始 | 访谈与需求板 | 结论与执行 |
| --- | --- | --- |
| ![开始页](task-brief/docs/screenshots/start.png) | ![访谈页](task-brief/docs/screenshots/interview.png) | ![结论页](task-brief/docs/screenshots/result.png) |

## 安装

需要 **DSH 0.3.0-rc.2 或更高（0.3 系列）**、Node.js 20+。

在 DSH 中打开 **Plugins → Add plugin**，输入 `dsh-task-interview`（或本地 `.tgz` / 目录路径）安装并启用，然后新开一个会话，侧边栏会出现「任务布置」。

也可以在本机终端用 DSH 的插件管理安装：

```bash
dsh plugin --profile web add dsh-task-interview
```

> 首次发布后的 24 小时内，pnpm 可能自动选到较早的版本；要立刻试用刚发布的版本，请显式指定版本号，例如 `dsh-task-interview@0.6.0`。

> 插件会注册 `/task-interview/api/*` 路由，并声明 `auth: 'required'`；DSH 对路由默认要求登录 Cookie 与同源校验。**不要在公网上以无认证的网关反向代理它**。

## 语音（可选）

**打字永远可用。** 语音是加分项，不装模型也能完整使用所有访谈、整理、导出、执行功能。

语音输入使用本机 SenseVoice（sherpa-onnx）识别，快速回复使用本机 Piper 朗读，音频不上传；高质感音色（OmniVoice）与声音克隆是额外的可选能力，需要本机 Python 环境。首次使用前，在插件目录执行一次模型下载（需要联网，约 300 MB）：

```bash
# npm 全局安装后（无需进入插件目录）
npx --yes dsh-task-interview-setup-voice
# 或在源码目录执行
node scripts/setup-voice.mjs
# 只装其中一项
npx --yes dsh-task-interview-setup-voice --asr
npx --yes dsh-task-interview-setup-voice --tts
```

模型默认位置：

- 识别：`~/.dsh/speech-to-text/sensevoice/models/`（可用 `TASK_INTERVIEW_ASR_MODEL` / `_TOKENS` / `_VAD` 覆盖）
- 朗读：`~/.dsh/task-interview/tts-model/`（可用 `TASK_INTERVIEW_TTS_MODEL` / `TASK_INTERVIEW_TTS_CONFIG` 覆盖）

装好后重启 DSH（或重新加载插件），点麦克风即可说话；模型缺失时界面会提示语音不可用，但打字不受影响。更细的语音设置（音色、回复模式、克隆）见 [docs/DETAIL.zh.md](docs/DETAIL.zh.md)。

## 使用

1. 独立访谈：点左侧栏「任务布置」，选一个时长，点开始。  
   继续调整：在已有对话的标题栏右侧点「任务布置」，插件会读取当前对话并接着上一轮；这一模式的默认时长是 5 分钟。
2. 直接说话或打字。每次回复只有一句 ≤25 字的自然口头回应，不会朗读长内容；右侧需求板持续更新。
3. 随时点「结束访谈」。如果还没到时间，会先确认；结束后生成完整需求文档。
4. 在结束页：
   - 独立访谈：**导出 Markdown**，或选/新建一个工作区，**发进新的 DSH 会话执行**；
   - 对话侧栏：**发回当前对话**，把这一轮调整接进现有任务；也可以**再聊一轮**，或回到访谈继续补充。

## 隐私与数据

- 访谈对话、当前对话上下文与文本附件会发送给你在 DSH 中配置的模型服务商（这是访谈本身的必要部分）；音频识别在本机完成，TTS 默认在本机合成（极端情况下会退回浏览器朗读）。
- 访谈快照、需求文档、语音设置保存在本机 `~/.dsh/task-interview/`（可用 `TASK_INTERVIEW_DATA_DIR` 覆盖），约 6 小时后过期；插件不上传遥测。
- 从对话侧栏打开时，插件会读取该对话最近的用户/助手文本作为本次访谈上下文，并随访谈快照保存在本机；发送调整前不会改动当前对话。
- 对话中的文本附件（≤2MB）会读取内容并发送给模型；图片等其他附件只发送**文件名和类型**，不读取文件内容。独立模式在「发送执行」前，需求内容不会进入 DSH 会话；发送时完整需求文档会进入新会话；对话侧栏模式在「发回当前对话」时把本轮调整发进当前会话。
- 插件没有独立账号体系；访问控制依赖 DSH 的路由认证与登录态。

## 配置

| 环境变量 | 作用 |
| --- | --- |
| `TASK_INTERVIEW_DATA_DIR` | 数据目录，默认 `~/.dsh/task-interview` |
| `TASK_INTERVIEW_ASR_MODEL` / `_TOKENS` / `_VAD` | 覆盖 SenseVoice 模型、词表、VAD 路径 |
| `TASK_INTERVIEW_TTS_MODEL` / `_CONFIG` | 覆盖 Piper 模型与其配置 |
| `TASK_INTERVIEW_TTS_PROVIDER` | 强制指定朗读后端（`piper` / `omnivoice` / …） |
| `TASK_INTERVIEW_TTS_VOICE` | 默认音色 id |
| `TASK_INTERVIEW_OMNIVOICE_MODEL` / `_PYTHON` / `_STEPS` / `_LANGUAGE` | OmniVoice 高质感音色的可选配置 |
| `TASK_INTERVIEW_PYTHON` | 指定 Python 解释器（Piper/OmniVoice 共用） |
| `TASK_INTERVIEW_PROJECT_ROOTS` | 允许「发送执行」时新建项目的根目录，用 `:`（Windows 用 `;`）分隔；默认仅家目录 |

## 开发

```bash
cd task-brief
npm install
npm test                    # Host 引擎测试（node:test）
node ../build/build-client.mjs   # 重建 client.js（esbuild）
```

源码在 `task-brief/src/`（React client）与 `task-brief/engine.js`（Host 引擎）；`client.js`、`src/client/generated-*.js` 为构建产物。构建脚本不会打包 `node_modules`。

## Host API

所有接口在 `/task-interview/api/` 下，均为 `POST`、JSON 收发，由 DSH 路由认证保护：

| 方法 & 路径 | 作用 |
| --- | --- |
| `POST /start` | 开始访谈（`durationSec`；可带 `sessionId`、`context`、`carryPrevious`） |
| `POST /chat` | 发送一条消息/语音转写，流式返回回复与需求快照（也负责复活已结束的访谈） |
| `POST /conclude` | 时长到达后让模型先出一版结论草稿 |
| `POST /end` | 结束访谈 |
| `POST /state` | 当前访谈、需求板、文档与状态（按 `interviewId` 或 `sessionId` 查询） |
| `POST /document` | 生成完整需求文档（流式） |
| `POST /delivered` | 标记本轮调整已发回当前对话 |
| `POST /health` | 引擎、ASR/TTS 就绪与统计 |
| `POST /transcribe` · `POST /asr/prewarm` | 本机语音转写（WAV）与预加载 |
| `POST /tts`、`/tts/mode`、`/tts/job/*`、`/tts/voice/*` | 朗读、后台任务与可选音色/克隆 |
| `POST /project/create` · `POST /home` | 「发送执行」的新建项目与默认目录 |

## 已知限制

- 语音为可选能力，新装环境需要显式下载模型；高质感音色/克隆还需要本机 Python 依赖。没有模型时请直接打字。
- 访谈整理与结论依赖 DSH 当前配置的模型；模型输出质量会影响需求完整性，请生成后检查「待确认事项」。
- 数据按 6 小时过期清理，重启后恢复的是本机最近的快照，不做云同步。
- 对话侧栏模式只读取最近约 18,000 字符的用户/助手文本，不读取工具输出；跨会话不会自动接上一轮。
- 当前主要面向中文需求访谈；英文界面字符串已提供，但访谈提示词与文档模板以中文为主。

## License

MIT © fuzhongxiang

语音模型由各自项目提供（SenseVoice / sherpa-onnx、Piper voices、Silero VAD、OmniVoice）；它们不随本插件包分发，按需下载，适用其各自许可证。
