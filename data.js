/* ChatGPT / Codex 更新雷达 · 数据层
   更新方法：把新条目按日期插进 ENTRIES（新的在前），改 META.updated，
   页面会自动重算统计、分日、筛选与矩阵。不需要动 index.html。 */

const META = {
  title: "ChatGPT & Codex 更新雷达",
  kicker: "WEEKLY SIGNAL · 第 53 周",
  lede: "按时间线读 OpenAI 这一期到底改了什么，每条都标注它在 DeepSeek Harness 里的落点：已经有了、底层能模仿，还是暂时做不到。",
  updated: "2026-12-28",
  window: "2026-10-01 → 2026-12-28",
  nextUpdate: "每周一 09:00",
  sources: [
    { label: "ChatGPT Release Notes", url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes" },
    { label: "ChatGPT & Codex Changelog", url: "https://learn.chatgpt.com/docs/changelog" },
    { label: "Model Release Notes", url: "https://help.openai.com/en/articles/9624314-model-release-notes" }
  ]
};

const STATUS = {
  has:   { label: "DSH 已有", short: "已有",   glyph: "●", tone: "ok"   },
  adapt: { label: "底层可移植", short: "可移植", glyph: "◐", tone: "amber" },
  no:    { label: "暂时做不到", short: "做不到", glyph: "○", tone: "hot"  }
};

const SOURCE = {
  chatgpt: { label: "ChatGPT", tone: "chatgpt" },
  codex:   { label: "Codex",   tone: "codex"   },
  ios:     { label: "手机端",   tone: "ios"     },
  model:   { label: "模型",     tone: "model"   }
};

const ENTRIES = [
  {
    id: "codex-0180",
    date: "2026-12-23",
    source: "codex",
    product: "Codex CLI 0.180.0",
    title: "exec 也能调推理强度，长跑 MCP 任务带进度",
    lede: "0.180.0 把推理档位和开关搬到命令行：codex exec / codex review 加 --effort，本地跑还能带 --verbosity 与 --reasoning-summary；合资格的 workspace-write 会话默认走自动审批复核。",
    points: [
      "codex exec 与 codex review 支持 --effort 设推理强度；本地执行另支持 --verbosity、--reasoning-summary",
      "本地 codex exec 可直接控制 service tier、审批复核者、网页搜索、记忆读取",
      "合资格的 workspace-write 会话默认自动审批复核，同时尊重显式选的复核者与受管策略",
      "能跟踪长耗时 MCP 任务到完成，TUI 与 codex exec 里显示实时进度",
      "回合进行中即可新开会话、按名字/ID 恢复线程、打开设置",
      "修复：/export 在历史只加载一部分时静默丢消息；重连 Cloud 线程不重发已确认消息；自动压缩先算进即将到来的提示词文本；Windows 外部编辑器 Enter/Backspace；Markdown 表格与内联十六进制色的 RTL 渲染"
    ],
    dsh: {
      status: "adapt",
      note: "命令行档位与默认自动审批能学，MCP 长任务进度做不了",
      detail: "DSH 的 CLI 也能接参数，推理强度/详细度这些开关属配置层，容易补；「workspace-write 默认自动审批」与我们的审批策略同构，值得借。终端的 MCP 任务进度要看 MCP 客户端是否暴露进度，DSH 目前没有统一的进度条。",
      path: "候选：exec --effort、按审批等级默认放行、MCP 进度显示"
    },
    src: [{ label: "ChatGPT & Codex Changelog · 2026-12-23", url: "https://learn.chatgpt.com/docs/changelog" }]
  },
  {
    id: "sound-gen",
    date: "2026-12-23",
    source: "chatgpt",
    product: "ChatGPT / Codex 音效生成",
    title: "在 Codex 和 Work 里用一句话加音效、配乐",
    lede: "12-23 起 Codex 与 ChatGPT Work 可用文字提示生成并叠加音效、环境声、器乐与语音；付费方案全量滚到网页与桌面端，ChatGPT 里需要更高推理档，暂不走 API。",
    points: [
      "文字直接描述要什么声音，可叠加到已有项目：如「整场加细雨，开门时有一声吱呀」",
      "覆盖音效、环境声、器乐音乐与语音",
      "全球付费 ChatGPT 方案，网页与桌面端；ChatGPT 里需要更高 reasoning",
      "暂不在 API 提供"
    ],
    dsh: {
      status: "adapt",
      note: "DSH 能出配音，音效与配乐生成没有",
      detail: "DSH 已有 TTS 做旁白，也能按关键词去音效库搜素材，但没有一句话生成音效/配乐的能力；若要「给视频项目加声音」，现成路径是外接音效库而不是生成。提示词改声音是交互层，可做但依赖音频生成模型。",
      path: "候选：项目里一句话生成/叠加音轨（需接音频生成模型）"
    },
    src: [{ label: "ChatGPT Release Notes · 2026-12-23", url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes" }]
  },
  {
    id: "live-12",
    date: "2026-12-18",
    source: "chatgpt",
    product: "ChatGPT Voice",
    title: "ChatGPT Voice 上 Live 1.2：能开摄像头和共享屏幕",
    lede: "Live 1.2 铺到 ChatGPT Voice：Free/Go 可纯语音，Plus 与所有 Pro 在 Chat 与 Work 里用语音；Plus/Pro 还能边聊边开摄像头或共享屏幕（限 iOS/Android App），另加 15 个音色。",
    points: [
      "Free/Go：纯语音，网页、桌面、iOS、Android 都能用",
      "Plus 与所有 Pro：语音接入 Work；Plus/Pro 可在 iOS/Android App 里开摄像头或共享屏幕边说边看",
      "新增 15 个音色，覆盖 Free 与 Go 等合资格方案",
      "开视频不会加快 Plus/Pro/Business 用户的额度消耗",
      "同页公告：2027-01-15 起停止支持 Intel Mac（ChatGPT 桌面端、Codex CLI 含 codex exec、Codex IDE 扩展）"
    ],
    dsh: {
      status: "adapt",
      note: "语音输入输出有，实时双向与屏幕共享没有",
      detail: "DSH 侧有语音播报与手机语音输入这类单向往返；Live 1.2 是低延迟双向实时音频，还把摄像头/屏幕帧当输入，DSH 目前没有实时音频通道与视频输入轨道。Intel Mac 停服与本机无关（Apple Silicon）。",
      path: "候选：手机端语音输入已有，可作为单向近似"
    },
    src: [{ label: "ChatGPT Release Notes · 2026-12-18", url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes" }]
  },
  {
    id: "codex-0179",
    date: "2026-12-17",
    source: "codex",
    product: "Codex CLI 0.179.0",
    title: "TUI 侧栏可整个收起，Cloud 任务能钉住",
    lede: "0.179.0 管终端手感：Ctrl+X 再 o 收起两侧栏只留对话且草稿不丢；Vim 动作可在 select 模式复制 transcript、回车打开链接；Cloud 任务能钉在 agents 概览。",
    points: [
      "Ctrl+X 再 o 同时收起两侧栏、专注对话，草稿保留",
      "select 模式下用 Vim 风格动作复制 transcript 文本，回车打开链接",
      "agents 概览里可钉住 Cloud 任务；共享区不可用时钉住存在本机",
      "macOS/Linux 上从 TUI 侧栏直接打开文件并在系统文件管理器里显示",
      "分组 transcript 里可展开单条命令；/mcp login 自动补全服务名",
      "修复：不带沙箱重试命令需再次审批；符号链接访问保持只读限制；HTTP 启动失败后后续轮次恢复 MCP 工具；重连 Cloud 线程不再出现重复/残缺回复"
    ],
    dsh: {
      status: "adapt",
      note: "侧栏收起与钉住能照做，Cloud 任务没有",
      detail: "侧栏折叠、transcript 内展开命令、任务置顶都是本地 GUI/终端的状态能力，DSH 的 Web GUI 与 TUI 都能补；Cloud 任务钉住依赖云端任务列表，DSH 没有对应后端。不带沙箱重试要再审批这条，正好对应我们「审批粒度」的既有约定。",
      path: "候选：侧栏一键收起、任务置顶、命令展开"
    },
    src: [{ label: "ChatGPT & Codex Changelog · 2026-12-17", url: "https://learn.chatgpt.com/docs/changelog" }]
  },
  {
    id: "codex-0178",
    date: "2026-12-15",
    source: "codex",
    product: "Codex CLI 0.178.0",
    title: "/goal 与 /persistent 上线，Tab 能在回合休眠时插话",
    lede: "0.178.0 给新会话默认 GPT-6.3 Astra（合资格且未配模型时）；新增 /goal 独立发目标、/persistent 切持久模式、Tab 在当前回合休眠时也能 steering；/status 显示月度花费并在 70%/85% 预警。",
    points: [
      "新会话默认 GPT-6.3 Astra（合资格消费级/商业账号且未配置模型）；可点 Try in this thread 临时切换而不改默认",
      "支持会话里先发 /goal 再给任务；/persistent 切换 Persistent 模式；Tab 可在当前回合休眠时继续 steering",
      "Cloud 会话里输入 $ 选已上传 skill、内置 ChatGPT skill 或已装插件的 skill；Windows 可用实验性 /agents 开 Cloud 会话",
      "/statusline 可选自定义 MCP footer（本地会话，无需实验开关或重启）",
      "/status 显示月度花费，达 70%/85% 预警；codex exec --json 补报工具调用、hook 提示与子代理活动，并区分警告与错误"
    ],
    dsh: {
      status: "adapt",
      note: "默认模型与 steering 能做，花费预警没有",
      detail: "DSH 能改默认模型；「回合休眠时还能插话」对应我们的 steering/追问队列，是可做的会话机制。「/status 月度花费 + 70%/85% 预警」依赖 OpenAI 的计费接口，DSH 侧只有本地用量统计，没有账单阈值可对。",
      path: "候选：回合休眠时接收 steering、exec --json 警告分栏"
    },
    src: [{ label: "ChatGPT & Codex Changelog · 2026-12-15", url: "https://learn.chatgpt.com/docs/changelog" }]
  },
  {
    id: "gpt63-astra",
    date: "2026-12-11",
    source: "model",
    product: "GPT-6.3 Astra",
    title: "GPT-6.3 Astra 分批上线：草图变网页，还能看视频",
    lede: "12-11 起 GPT-6.3 Astra 分批推给 Plus/Pro/Business/Enterprise/Edu：编码、视觉设计、分析三块加强，能把草图画成手机电脑都能用的网页，也能对比两份报告指出证据分歧。",
    points: [
      "分批开放给 Plus/Pro/Business/Enterprise/Edu；Work 里选 GPT-6.3 Astra，Codex 用 /model 或应用内选择",
      "能把草图画成响应式网页；能对比两份报告并指出证据哪里不一样",
      "在 Codex 里会遵循项目既有约定，并为自己改的代码跑测试",
      "新增视频理解：可对上传视频问「看到什么、听到什么」，支持按时间戳定位",
      "Plus/Pro 上会替换已保存的 GPT-6.2 Astra；旧会话可能仍显示 6.2，需在模型选择器里手动切",
      "同一天也在 OpenAI API 上线（模型 ID 与端点见模型参考页）；另有两家医疗配置 Astra / Luna / Terra Healthcare 走 Responses API 的专用医疗索引"
    ],
    dsh: {
      status: "adapt",
      note: "模型能注册，视频理解没有",
      detail: "DSH 的 provider 配置能接任意 OpenAI 兼容模型，换模型本身已能做；但「看视频理解音画」依赖多模态视频输入，DSH 侧目前只喂文本与图片，没有视频轨道。草图画网页是模型能力，换成能接的模型就能试。",
      path: "候选：把上传视频加进输入（取决于所选模型是否支持）"
    },
    src: [{ label: "ChatGPT Release Notes · 2026-12-11", url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes" }]
  },
  {
    id: "codex-0177",
    date: "2026-12-11",
    source: "codex",
    product: "Codex CLI 0.177.x",
    title: "6.3 Astra 成了默认模型，插件能在 Cloud 里搜",
    lede: "0.177.x 把 GPT-6.3 Astra 设为内置目录默认模型，Bedrock 与 Vertex AI 也能用；终端里 /plugins 可搜已装的 ChatGPT 插件，并靠自动补全 @ 出来。",
    points: [
      "GPT-6.3 Astra 成为 bundled catalog 默认模型，并在 Amazon Bedrock、Google Vertex AI 上可用",
      "/plugins 可在 Cloud 里搜索已安装的 ChatGPT 插件，输入时自动补全",
      "会话、侧聊与 Command Center 任务之间切换时保留实时输出与编辑器状态",
      "Vim 模式支持 3w / 2dd 这类数字前缀计数，新增 P、X、S 绑定",
      "Dot 会话里可看自动化审查卡与任务状态；可用托管网关已有凭据导出 OpenTelemetry 信号"
    ],
    dsh: {
      status: "adapt",
      note: "默认模型能换，插件生态没有",
      detail: "DSH 换默认模型是一行配置的事；但 /plugins 搜的是 ChatGPT 账号下的插件目录，DSH 的 skill 与插件是本地文件，没有可搜的云端目录。切换会话保留编辑器状态这条，本地 GUI 可以照着补。",
      path: "候选：会话切换保留编辑态"
    },
    src: [{ label: "ChatGPT & Codex Changelog · 2026-12-11", url: "https://learn.chatgpt.com/docs/changelog" }]
  },
  {
    id: "codex-app-261209",
    date: "2026-12-10",
    source: "codex",
    product: "Codex app 26.1209",
    title: "项目可以一键收起来，Code Review 记住看过的 PR",
    lede: "26.1209 给了几个顺手的小件：Projects 菜单一键收起所有项目下的会话、Code Review 侧栏打开 Recents 回到看过的 PR、diff 里可以默认展开测试文件。",
    points: [
      "Projects 菜单选 Collapse all projects：收起各项目下的会话，只留项目名",
      "Code Review 的 Sidebar display options 打开 Recents，回看打开过的 PR",
      "关掉 Collapse test files by default，diff 里直接看到测试文件的改动",
      "在 ChatGPT 草稿里选中文字再粘一个 URL，可直接把选中文字变成链接",
      "未发完的评论草稿回到同一 PR 时会恢复；steering 消息发送失败会回到消息队列"
    ],
    dsh: {
      status: "adapt",
      note: "收起与记忆状态都能做",
      detail: "这些是本地 GUI 的状态管理：折叠状态、最近访问列表、diff 展开偏好。DSH 的文档工作台已有标签与会话状态的基础，缺的是「记住每个项目/PR 的折叠与最近访问」，属于能补的工程项。",
      path: "候选：侧栏折叠状态与最近访问持久化"
    },
    src: [{ label: "ChatGPT & Codex Changelog · 2026-12-10", url: "https://learn.chatgpt.com/docs/changelog" }]
  },
  {
    id: "ios-336",
    date: "2026-12-10",
    source: "ios",
    product: "ChatGPT for iOS 1.2026.336",
    title: "iOS 336：云端任务能朗读回复，文件页可直接分享",
    lede: "这一版把 Read Aloud 铺到云端任务和已登录的配对电脑上，文件查看页可以直发文件，环境选择器里能搜云端电脑与保存过的环境。",
    points: [
      "云端任务与「已登录 ChatGPT 的配对电脑」上的完成回复可用 Read Aloud",
      "文件查看页可直接把文件分享出去",
      "环境选择器里能搜 Cloud computers 与保存的环境"
    ],
    dsh: {
      status: "no",
      note: "朗读与配对电脑是云侧能力",
      detail: "Read Aloud 与「配对电脑」都依赖 Codex Cloud 的账号与设备体系，DSH 本地单机没有中继；能搬的只有「文件页直接分享」这种界面动作。",
      path: "不排期"
    },
    src: [{ label: "ChatGPT & Codex Changelog · 2026-12-10", url: "https://learn.chatgpt.com/docs/changelog" }]
  },
  {
    id: "codex-0175",
    date: "2026-12-09",
    source: "codex",
    product: "Codex CLI 0.175.0",
    title: "脚本也能跑云端任务，/diff 覆盖整个工作区",
    lede: "0.175.0 让自动化接进云端：codex exec --cloud 能跑 Cloud 任务并把结果以 JSON 流吐出来；/diff 现在覆盖整个工作区，连未跟踪的新文件也算。",
    points: [
      "codex exec --cloud 从脚本跑 Cloud 任务、接续已有 Cloud 线程，结果以 JSON 流输出",
      "/diff 覆盖整个工作区：已暂存、未暂存、未跟踪的改动都算，在子目录里跑也一样",
      "config.toml 设 tui.max_conversation_width 限制宽终端上对话与输入框宽度",
      "可配置 Unicode 快捷键，快捷键指南里能试修饰键组合与动作名",
      "Agent Plugins 可在 plugin.json 里声明 hooks，走既有审批流程"
    ],
    dsh: {
      status: "adapt",
      note: "本地 exec 与 diff 都有，云端流式没有",
      detail: "DSH 有非交互执行与本地 diff 能力，exec --cloud 那半截缺的是云端执行环境与 JSON 事件流协议。plugin.json 声明 hooks 这条很值得抄：DSH 的插件配置目前没有声明式 hook 段，只能靠代码。",
      path: "候选：插件配置支持声明式 hooks"
    },
    src: [{ label: "ChatGPT & Codex Changelog · 2026-12-09", url: "https://learn.chatgpt.com/docs/changelog" }]
  },
  {
    id: "codex-app-261204",
    date: "2026-12-08",
    source: "codex",
    product: "Codex app 26.1204",
    title: "PR 评论里能直接看到建议替换的那几行",
    lede: "26.1204 让 PR 评论更具体：能看出 reviewer 建议替换或删除哪几行，还能复制建议的替换内容；SSH 项目里的文件可以下载一份到本机。",
    points: [
      "PR 评论里标出 reviewer 建议替换或删除的行，并可直接复制建议的替换文本",
      "SSH 项目里对文件选 Open → Download a copy，存到本机 Downloads",
      "自动审查因连续拒绝而结束回合时，显示最后被拦的动作与原因，并给出继续的办法",
      "管理员可在受管设备上禁用本地 Codex 会话，也可只关掉桌面宠物或其创建"
    ],
    dsh: {
      status: "adapt",
      note: "建议替换能展示，PR 面板没有",
      detail: "「建议替换的行 + 可复制」是 diff 渲染层的事，DSH 的审查脚本已经能产出精确到行的建议，缺的是把它渲染成 review 面板；管理员禁用会话这种企业管控，DSH 侧没有对应开关。",
      path: "候选：审查建议渲染成可复制行块"
    },
    src: [{ label: "ChatGPT & Codex Changelog · 2026-12-08", url: "https://learn.chatgpt.com/docs/changelog" }]
  },
  {
    id: "codex-0174",
    date: "2026-12-04",
    source: "codex",
    product: "Codex CLI 0.174.0",
    title: "终端能直接开云端会话，/diff 挪到聊天旁边",
    lede: "0.174.0 让终端直连云端：codex --cloud 开新会话、resume --cloud 接旧会话，--env 选环境且按项目记住；/diff 与文件引用改成并排看。",
    points: [
      "codex --cloud 起云端会话、codex resume --cloud 接续旧的，--env <ENV_ID> 指定环境并按项目记忆",
      "Agent Command Center 里本地与云端任务合并浏览；开 features.tui_workspace 后宽终端可把任务列表停靠并拖宽度",
      "/diff 与聊天并排；打开文件引用时整段被引行高亮；支持的终端可直接预览本地 Markdown 图片",
      "/config 的 Sessions 里可选 Auto / Concise / Detailed / None 推理摘要，终端里 OpenAI 模型默认 Auto",
      "登录引导默认支持 Google Cloud Vertex AI 与自定义网关，兼容网关可从 /models 填充模型列表"
    ],
    dsh: {
      status: "adapt",
      note: "并排看 diff 能做，云端会话没有",
      detail: "DSH 的 Web GUI 本来就能对话与文件并排，Markdown 图片也能本地渲染；缺的是 --cloud 那一层：OpenAI 的云端沙箱与账号环境，DSH 没有等价的托管执行环境。",
      path: "并排 diff 与图片预览继续在 GUI 里做；云端会话不排期"
    },
    src: [{ label: "ChatGPT & Codex Changelog · 2026-12-04", url: "https://learn.chatgpt.com/docs/changelog" }]
  },
  {
    id: "composer-predictions-ga",
    date: "2026-12-04",
    source: "chatgpt",
    product: "ChatGPT 输入框",
    title: "回完一句会递下一句，Tab 收下就行",
    lede: "Composer predictions 转正：回完一条消息，输入框可能出现一句基于当前对话的建议；桌面与网页按 Tab、手机按空格收下，收下后还能改。",
    points: [
      "回复后给出基于当前对话的下一句建议，Tab（桌面/网页）或空格（手机）填入输入框",
      "填入后仍可编辑或自己重写；生成建议不额外计费、不占额度",
      "面向 18 岁以上 Pro 用户与受支持地区，Codex 桌面端的本地/SSH 线程同样可用"
    ],
    dsh: {
      status: "no",
      note: "DSH 不做下一句预测",
      detail: "这是模型侧的产品能力，依赖 OpenAI 的对话模型与额度体系。DSH 的输入框是纯本地组件，没有可插的预测接口，也不值得为此常驻一路模型调用。",
      path: "不排期"
    },
    src: [{ label: "ChatGPT Release Notes · 2026-12-04", url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes" }]
  },
  {
    id: "plugin-edit",
    date: "2026-12-03",
    source: "chatgpt",
    product: "ChatGPT 插件",
    title: "插件可以不开对话直接改",
    lede: "有编辑权限的话，现在能直接打开一个插件改内容，比如改某个 skill 里的一句话，不必先起一段对话。",
    points: [
      "有插件编辑权限时，Plugins → 选插件 → 更多菜单 → Edit 直接改",
      "也可以在对话里描述改动，两条路并存"
    ],
    dsh: {
      status: "has",
      note: "DSH 的 skill 与插件本来就是改文件",
      detail: "DSH 的 skill 和插件就是磁盘上的文件，改一句话直接编辑即可，不需要「进入编辑模式」这一层；差别只在 ChatGPT 要点开面板，DSH 是文件即真相。",
      path: "无需改动"
    },
    src: [{ label: "ChatGPT Release Notes · 2026-12-03", url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes" }]
  },
  {
    id: "retire-gpt56",
    date: "2026-12-02",
    source: "model",
    product: "模型目录",
    title: "Codex 撤下 GPT-5.6 Sol / Terra，12 月 23 日起自动换",
    lede: "12 月 2 日 Codex 把 GPT-5.6 Sol 与 Terra 从多数用户的模型选择里移除；旧线程还能开，但 12 月 23 日起在那里发消息会自动切到 GPT-6.2 Sol / GPT-6.1 Terra。",
    points: [
      "12-02 从多数用户的 model picker 移除 GPT-5.6 Sol 与 GPT-5.6 Terra",
      "已有线程可继续使用，12-23 起发消息时自动切换：Sol → GPT-6.2 Sol，Terra → GPT-6.1 Terra",
      "12-23 已执行：Chat 里 GPT-5.6 Sol 已退休，Work 里 Sol 与 Terra 已退休，发消息自动切到受支持的替代模型；Luna 在 Work 与 Codex 仍可用",
      "例外：Daybreak Blue 用户与工作区保留原有 Sol/Terra 访问，UAE 推理驻留工作区暂时保留 Terra；API 不受影响"
    ],
    dsh: {
      status: "no",
      note: "Codex 的模型退市与 DSH 的模型选择无关",
      detail: "这是 OpenAI 自家模型目录的收口，不影响 DSH 跑 DeepSeek 模型。值得记的是它给的迁移节奏：先撤选择器、给一段缓冲，再强制自动切换，而不是一刀切断。",
      path: "仅作参考：换默认模型也照这个两步走"
    },
    src: [{ label: "ChatGPT & Codex Changelog · 2026-12-02", url: "https://learn.chatgpt.com/docs/changelog" }]
  },
  {
    id: "codex-0173",
    date: "2026-12-02",
    source: "codex",
    product: "Codex CLI 0.173.0",
    title: "MCP 连接默认共享，hook 失败能直接拦住工具",
    lede: "0.173.0 把 MCP 连接改成默认共享、兼容只认 initialize 的老服务端；同步的 command / MCP tool hook 可以设 onFailure = block，预检不过就不让工具跑。",
    points: [
      "MCP 连接默认共享；支持首个请求必须是 initialize 的老式本地服务端",
      "同步的 command 与 MCP tool hook 可设 onFailure = block，PreToolUse 预检失败即阻止该工具执行",
      "自定义状态行支持左 / 中 / 右对齐，或按终端宽度均分",
      "终端 Markdown 可渲染 Mermaid 箭头上的多行标签、公式里的带标 underbrace、单字符 \\widetilde",
      "管理员可用 features.daemon_updates = false（managed requirements.toml 或 MDM）同时禁掉定时与手动守护进程更新"
    ],
    dsh: {
      status: "adapt",
      note: "预检阻断这层 DSH 有，MCP 共享连接没有",
      detail: "DSH 的工具调用前后已有拦截点（权限与门禁），onFailure = block 这种「预检失败即阻断」的思路能直接搬过来；MCP 连接共享与老服务端 initialize 兼容属于 Codex 客户端自己的连接管理，DSH 这边是每条连接独立配置。",
      path: "候选：把「预检失败即阻断」写进 DSH 的 hook 约定"
    },
    src: [{ label: "ChatGPT & Codex Changelog · 2026-12-02", url: "https://learn.chatgpt.com/docs/changelog" }]
  },
  {
    id: "dots-plus",
    date: "2026-12-02",
    source: "chatgpt",
    product: "ChatGPT Dots",
    title: "Dots 进 Plus，多了 Activity 看它在忙什么",
    lede: "Dots 起对受支持地区 18 岁以上 Plus 开放，EEA / 英国 / 瑞士的 Pro 也能用；同时上线 Activity 视图，能看到这个常驻小助手正在做、做完了、后台盯着什么。",
    points: [
      "Dots 向受支持地区 18+ Plus 用户开放；EEA、英国、瑞士的 Pro 也能用",
      "新增 Activity 视图：正在做、已做完、后台盯着的事",
      "美国符合条件的 Plus / Pro 只要开了 dot，就能用 ChatGPT Wallet",
      "入口 chatgpt.com/dots（桌面浏览器）或桌面 / 手机 App 里找 dot"
    ],
    dsh: {
      status: "no",
      note: "跨会话常驻助手 DSH 没有",
      detail: "Dots 的前提是云端常驻进程 + 账号级状态 + 跨会话记忆。DSH 的 Bot 虽然也是长期会话，但没有「后台替你盯着并主动出手」的执行环境，尤其涉及支付、议价这类外部动作。",
      path: "不排期；Activity 那种「在做什么」面板可作为本地任务面板参考"
    },
    src: [{ label: "ChatGPT Release Notes · 2026-12-02", url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes" }]
  },
  {
    id: "codex-0172",
    date: "2026-11-24",
    source: "codex",
    product: "Codex CLI 0.172.0",
    title: "Tab 补全斜杠命令，stdio MCP 改成首次调用才启动",
    lede: "0.172.0 是效率向的一版：斜杠命令参数按 Tab 补全，搜索结果与 transcript 里的线程链接可直达旧会话，可选 stdio MCP 服务端改成第一次调用工具时才启动。",
    points: [
      "Tab 补全受支持斜杠命令的参数（/mcp lo 补成 /mcp login）",
      "搜索结果与 transcript 里的线程链接可直接打开旧会话与嵌套 agent",
      "命令中心用 Shift+Up / Shift+Down 在任务组之间跳",
      "带缓存工具列表的可选 stdio MCP 服务端，改为首次调用工具时才启动",
      "config.toml 可为单个已连接应用的工具单独指定审批人"
    ],
    dsh: {
      status: "adapt",
      note: "补全与懒启动能学，线程链接没有",
      detail: "DSH 的斜杠命令还不按 Tab 补参数，MCP 服务端也是连上就起，这两条都是本地能照着改的工程项。线程链接依赖 Codex 的会话存储与分享机制，DSH 没有等价的跨会话链接。",
      path: "候选：斜杠命令参数补全、MCP 懒启动"
    },
    src: [{ label: "ChatGPT & Codex Changelog · 2026-11-24", url: "https://learn.chatgpt.com/docs/changelog" }]
  },
  {
    id: "codex-app-261120",
    date: "2026-11-23",
    source: "codex",
    product: "Codex app 26.1120",
    title: "CSV 打开就是表格，Markdown 记住上次的模式",
    lede: "26.1120 把 CSV 变成可读的表：直接打开预览成表，点 View source 在同一个标签里改；Markdown 再打开时沿用上次的源码或预览。",
    points: [
      "打开 CSV 直接以表格预览，View source 在同一标签里切到编辑",
      "Markdown 记住上次用的是源码还是预览",
      "Windows 上多文件、长路径的分支审查，改动文件数与行数统计修正",
      "修复部分内嵌大图 / 大视频的 HTML 文件预览打不开"
    ],
    dsh: {
      status: "adapt",
      note: "表格预览 DSH 有，模式记忆没做",
      detail: "DSH 的文档工作台已能原位编辑 CSV，表格化预览也有对应组件；缺的是「同一文件按上次的模式打开」和「预览/源码一键互换」这种小习惯。HTML 内嵌大媒体那条正好是本地预览的常见坑。",
      path: "候选：文档标签记录上次视图模式"
    },
    src: [{ label: "ChatGPT & Codex Changelog · 2026-11-23", url: "https://learn.chatgpt.com/docs/changelog" }]
  },
  {
    id: "chatgpt-space-plus",
    date: "2026-11-20",
    source: "chatgpt",
    product: "ChatGPT Space",
    title: "Space 向 Plus 开放：能拉人一起改，还能自己更新",
    lede: "Space 全球向 18 岁以上 Plus 开放：跟 ChatGPT 一起做可交互的页面和幻灯片，拉人协作，还能按连着的应用自动刷新内容。",
    points: [
      "页面/幻灯片可邀请有 Space 权限的人一起建，评论里 @ChatGPT 直接让它改",
      "可设为根据连接的应用与工具自动更新（Slack 决策、待办、学习指南）",
      "Space 取代 Library，成为页面、幻灯片、图片、上传文件的首页；网页/桌面/iOS/Android 都能编辑",
      "打开共享内容要登录 Plus/Pro/Business/Enterprise；Free 打不开，也没有公开链接"
    ],
    dsh: {
      status: "adapt",
      note: "页面能生成，协作与自动同步没有",
      detail: "「生成一个能点的页面」DSH 本地已经能做（视图/图表/表单），但 Space 的核心是账号体系 + 共享权限 + 从连接应用持续拉数据刷新，DSH 没有云端工作区和多账号，这三样都缺。",
      path: "沿用本地视图交付；协作与自动同步不排期"
    },
    src: [{ label: "ChatGPT Release Notes · 2026-11-20", url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes" }]
  },
  {
    id: "codex-0171",
    date: "2026-11-20",
    source: "codex",
    product: "Codex CLI 0.171.0",
    title: "终端工作区转正，模型目录里多了 Sol 和 Astra",
    lede: "0.171.0 把 opt-in 的终端工作区改成默认开启：文档预览、图片预览、子代理记录并排摆着还能搜；模型目录加了 GPT-6.2 Sol 与 Astra，Sol 成为默认。",
    points: [
      "TUI workspace 默认开启，侧栏可搜文档、看图片预览与子代理 transcript",
      "模型目录新增 GPT-6.2 Sol 与 Astra，Sol 为默认目录选项",
      "非 Vim 输入框加了可配置的 undo/redo，能一并恢复附件与大段粘贴",
      "codex exec --remote ADDR 可在已有 app server 上起或接续非交互会话",
      "/rc 与 /remote 管本机远程控制、显示设备配对码；开 tui_extensions_statusline 后可用 /statusline 自定义 MCP 状态行"
    ],
    dsh: {
      status: "adapt",
      note: "布局和会话恢复能学，设备配对学不了",
      detail: "并排预览与子代理记录对应 DSH 的 Web GUI 右栏和 subagent 面板，是已有能力换个摆法；undo/redo 连附件一起恢复需要输入区状态机，能做；--remote 与 /rc 那套设备配对靠 OpenAI 账号侧中继，DSH 没有云账号，只能退化成同机多会话。",
      path: "先抄「子代理记录可回看模型与推理档位」；配对不做"
    },
    src: [{ label: "ChatGPT & Codex Changelog · 2026-11-20", url: "https://learn.chatgpt.com/docs/changelog" }]
  },
  {
    id: "ios-mobile-redesign",
    date: "2026-11-19",
    source: "ios",
    product: "ChatGPT 手机端新界面",
    title: "手机端换新皮：dot 有独立标签页，常用功能能钉到底栏",
    lede: "手机端改版先给 18 岁以上 Pro（dot 可用地区），dot 独占一个标签，Codex、Projects、Images 可以钉到底栏。",
    points: [
      "dot 独立 tab；Codex / Projects / Images 可钉在标签栏",
      "先给 Pro 18+，排除 EEA、英国、瑞士、韩国；少量 Plus 也会看到",
      "Settings 里出现 New ChatGPT design 就能自己开关",
      "同期 Health 扩到 Android、桌面、dot 与 sites，支持 Health Connect"
    ],
    dsh: {
      status: "no",
      note: "客户端改版，DSH 没有手机端",
      detail: "这是分发端的信息架构调整，不是可移植的机制；DSH 的入口是 Web GUI 与飞书卡片，没有手機端标签栏可改。唯一能抄的是「常用入口置顶」，侧栏已经这么做了。",
      path: "不排期"
    },
    src: [{ label: "ChatGPT Release Notes · 2026-11-19", url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes" }]
  },
  {
    id: "live-dictation",
    date: "2026-11-18",
    source: "chatgpt",
    product: "Live Dictation",
    title: "边说话边出字，10 分钟录音上限也取消了",
    lede: "听写变成边说边转：说的时候文字同步出现，点波形可随时收起，单次录音的 10 分钟上限没了，全平台全档位可用。",
    points: [
      "语音边说边转文字，不必等整段录完",
      "点或按波形可随时显示/隐藏实时文字",
      "取消 10 分钟录音上限；iOS、Android、网页、桌面全平台，所有档位",
      "同日还上了 Accounting 插件（对账、起草发票条目、月末报表），需先开 computer use"
    ],
    dsh: {
      status: "adapt",
      note: "转写有，流式接进输入框没有",
      detail: "本机已装 whisper 与 yt-dlp，离线转写这条路是通的；缺的是「录音流 → 增量转写 → 实时塞进输入框」这条管线，以及波形收起这类交互。是工程活，不是能力缺失。",
      path: "先做「录一段 → 转写 → 填进输入框」；流式增量后置"
    },
    src: [{ label: "ChatGPT Release Notes · 2026-11-18", url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes" }]
  },
  {
    id: "ios-314",
    date: "2026-11-18",
    source: "ios",
    product: "ChatGPT for iOS 1.2026.314",
    title: "侧聊能存到配对的电脑上，iPad 用 ⌘N 开新任务",
    lede: "手机上开的侧聊现在会存进配对电脑，回头能从原任务重新打开；新建任务的项目选择器先让你挑云或某台配对电脑，再挑项目。",
    points: [
      "侧聊保存到兼容的配对电脑，重开应用后可从原任务捡回",
      "项目选择器：先选 Cloud 或某台配对电脑，再选项目",
      "代码块与 diff 可单独切换自动换行；iPad 上 ⌘N 直接开新 Codex 任务",
      "子代理指示器只数还在工作或等待的；任务菜单里可回看已结束子代理用的模型与推理档位",
      "修了一批：从完成通知打开任务后输入框卡死、滚动内联视频崩溃、后续消息卡在队列"
    ],
    dsh: {
      status: "no",
      note: "「配对电脑」是云侧概念",
      detail: "保存侧聊、跨设备续接靠的是 Codex Cloud 的设备配对与账号体系，DSH 本地单机运行、没有云侧中继；能搬的只有界面小件：代码块独立换行、⌘N 快捷方式、子代理按「还在跑」计数。",
      path: "只捡 UI 小件；配对不做"
    },
    src: [{ label: "ChatGPT & Codex Changelog · 2026-11-18", url: "https://learn.chatgpt.com/docs/changelog" }]
  },
  {
    id: "codex-0170",
    date: "2026-11-18",
    source: "codex",
    product: "Codex CLI 0.170.0",
    title: "终端里能打实时语音，同名 MCP 不用改名字",
    lede: "0.170.0 给 TUI 加了 WebRTC 协商，实时语音通话能直接在终端里跑；不同环境里同名的 MCP server 现在可以并存。",
    points: [
      "TUI 内做 WebRTC 协商，支持实时语音通话",
      "OpenTelemetry HTTP exporter 的鉴权头自动刷新",
      "实验性支持「不同环境里同名 MCP server」并存",
      "修 MCP OAuth 在取消、登录、登出时的凭据竞态",
      "修 Cloud 会话重连、Windows 文件替换、子线程丢失沙箱限制、含空格查询的搜索片段"
    ],
    dsh: {
      status: "adapt",
      note: "同名 MCP 能用前缀绕开，语音没链路",
      detail: "DSH 的 MCP 一个连接挂多个 server，工具名靠 mcp__<server>__* 前缀区分，同名冲突用不同 serverName 就避开了，跟官方「跨环境同名」是一个效果两种做法。WebRTC 实时语音要终端侧音频栈与协商，DSH 现在没有；OTel 导出也还没有。",
      path: "MCP 同名写成 serverName 约定；语音不排期"
    },
    src: [{ label: "ChatGPT & Codex Changelog · 2026-11-18", url: "https://learn.chatgpt.com/docs/changelog" }]
  },
  {
    id: "model-gpt62",
    date: "2026-11-17",
    source: "model",
    product: "GPT-6.2 Astra / Sol",
    title: "GPT-6.2 分了两档：Astra 啃硬活，Sol 干日常",
    lede: "ChatGPT Work 和 Codex 都能选 GPT-6.2 Astra 与 Sol：Astra 给最难的项目，Sol 给日常编码、写作和多步流程。",
    points: [
      "Astra 面向跨代码库实现+测试、按自己的模板把报告变成幻灯片这类硬项目",
      "Sol 面向日常编码与写作；同付费档下比 6.1 Sol 能完成更多任务",
      "Pro $200 可在 Ultrafast 模式用 Sol；Pro $500 两档都能 Ultrafast",
      "模型入口在 Models，速度档位与工作区要求看 Speed",
      "同一天也在 OpenAI API 以 preview 提供，供需要更强推理的应用调用"
    ],
    dsh: {
      status: "adapt",
      note: "模型能注册，档位与计费不归 DSH",
      detail: "DSH 的 provider 配置能注册任意 OpenAI 兼容模型，切模型这件事本身已经能做；但 6.2 两档能不能调用取决于账号与 API 侧是否放开，Ultrafast 是订阅内的加速档，DSH 没有对应计费层，只能靠换更快模型或本地并发近似。",
      path: "provider 里加 6.2 目录项；Ultrafast 不做"
    },
    src: [{ label: "ChatGPT & Codex Changelog · 2026-11-17", url: "https://learn.chatgpt.com/docs/changelog" }]
  },
  {
    id: "chatgpt-wallet",
    date: "2026-11-13",
    source: "chatgpt",
    product: "ChatGPT Wallet",
    title: "点一下让它替你付钱：ChatGPT Wallet 开闸",
    lede: "让 dot 帮你在商家网页上把东西买下来：卡号既不进模型，也不给商家，你只用 Face ID 点头。",
    points: [
      "美国 18 岁以上 Pro 用户灰度，需美区卡与美区账单地址",
      "付款前你自己核对商家、条目、总额、选中的卡，再用指纹/面容授权",
      "结算用的是替代凭证，真实卡号对 agent 和商家都隐藏",
      "卡的积分与拒付保护仍归你；授权不等于下单，得看商家自己的确认"
    ],
    dsh: {
      status: "no",
      note: "这不是模型能力，是支付链路",
      detail: "背后是支付网关 + 卡令牌化 + 生物认证，缺任何一环都做不了；DSH 是开发环境，没有消费场景，也不该拿到支付凭据。真要沾，只能是「生成待付款清单交给人处理」。",
      path: "不排期；需要时做「报价单导出」这类只读旁路"
    },
    src: [{ label: "ChatGPT Release Notes · 2026-11-13", url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes" }]
  },
  {
    id: "codex-0169",
    date: "2026-11-13",
    source: "codex",
    product: "Codex CLI 0.169.0",
    title: "终端能开侧聊标签，旧任务可以按名字搜了",
    lede: "opt-in 的 terminal workspace 支持多个并行侧聊标签，键盘鼠标随便切，重启后还能把本地侧聊捡回来。",
    points: [
      "多侧聊标签并行，键盘或鼠标切换；重启 Codex 可重开保存的本地侧聊",
      "命令中心按名字、提示预览、工作目录三种方式搜旧任务",
      "全屏 transcript 可折叠已完成的执行细节，答案仍显示、工具输出仍可搜"
    ],
    dsh: {
      status: "adapt",
      note: "并行能力有，侧聊视图与恢复没有",
      detail: "子 agent 和后台 job 本来就能并行，但没有「同一任务旁边挂几条侧聊」的视图，也没有把本地侧聊持久化再恢复的索引——session 目录里全是原始记录，缺一层 side-thread 表。",
      path: "session 目录加 side-thread 索引 → 会话右侧开可拖拽分栏 → 重启按索引恢复"
    },
    src: [{ label: "Changelog · 2026-11-13", url: "https://learn.chatgpt.com/docs/changelog" }]
  },
  {
    id: "codex-0168",
    date: "2026-11-13",
    source: "codex",
    product: "Codex CLI 0.168.0",
    title: "它把模型提供方搬进面板，把对话拖成两栏",
    lede: "Sessions → Model providers 里挑默认提供方；打开 features.tui_workspace 就能在主对话旁开侧栏，拖分隔条调宽度。",
    points: [
      "Sessions → Model providers 浏览提供方并设定新会话默认值",
      "features.tui_workspace 开主/侧双栏，拖分隔条改宽度，leader z 放大当前栏",
      "音频模型可直接附录音，被拒的录音后续轮次跳过，按片段时长择优保留上下文"
    ],
    dsh: {
      status: "has",
      note: "多 provider 本来就是我们的底座",
      detail: "provider/model 写在会话配置里，随时换，不需要「开个面板设默认」这种折中；分栏是终端 UI 形态问题，Web GUI 用抽屉和多面板已经覆盖，不必照抄。",
      path: "无"
    },
    src: [{ label: "Changelog · 2026-11-13", url: "https://learn.chatgpt.com/docs/changelog" }]
  },
  {
    id: "voice-retirement",
    date: "2026-11-10",
    source: "chatgpt",
    product: "ChatGPT Voice",
    title: "Advanced 与 Standard 语音 12 月 11 日下线，只剩 GPT-Live",
    lede: "七月换到 GPT-Live 后语音用量几乎翻倍，旧的两档准备关掉；实时视频与共享屏幕暂时还跑在 Advanced 上。",
    points: [
      "Advanced / Standard voice 于 2026-12-11 从 ChatGPT Voice 移除",
      "常规语音由 GPT-Live 承接，实时视频与屏幕共享暂留 Advanced",
      "后续投入集中在应答深度、跨会话连续性与个性化"
    ],
    dsh: {
      status: "no",
      note: "我们还没走上语音这条路",
      detail: "DSH 没有语音模型也没有实时音视频通道，这条是纯观察项；真要接，得先落 TTS/ASR provider 和一条实时流，工程量在传输不在模型。",
      path: "不排期"
    },
    src: [{ label: "ChatGPT Release Notes · 2026-11-10", url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes" }]
  },
  {
    id: "business-hub",
    date: "2026-11-10",
    source: "chatgpt",
    product: "Business Hub",
    title: "商家能在 ChatGPT 里认领自己的店，还能挂个客服 agent",
    lede: "认领、验证身份后可以发商家信息、接商品 feed、看提及与点击；认证过的美区电商还能建一个回答客户问题的业务 agent。",
    points: [
      "Persona 身份验证通过后可发布商家信息、连商品 feed、看提及与网站点击",
      "美区有网站的电商/在线服务商家可创建业务 agent，先审后发",
      "入口在 ChatGPT Web 侧栏的 Business Hub"
    ],
    dsh: {
      status: "no",
      note: "OpenAI 的商业后台，与 DSH 无关",
      detail: "这是给商家用的经营入口，不是开发能力；我们既没有商家身份也没有它的商品库。",
      path: "无"
    },
    src: [{ label: "ChatGPT Release Notes · 2026-11-10", url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes" }]
  },
  {
    id: "ios-307",
    date: "2026-11-10",
    source: "ios",
    product: "ChatGPT for iOS 1.2026.307",
    title: "手机上能把图片和文件直接粘进全屏输入框了",
    lede: "这一版基本是 Codex 手机端的手感修补：全屏作曲器贴图贴文件、已发提示里的附件能点开、Windows 主机还能切盘符。",
    points: [
      "全屏作曲器支持粘贴图片与文件，已发提示里的附件可回开",
      "Windows 主机在文件夹选择器里切换盘符",
      "批注里可以口述；iPhone Duo 能隐藏任务列表而不离开当前任务",
      "修复了 iPad/iPhone Duo 键盘与工具栏、Windows 上打开改动文件与响应图的问题"
    ],
    dsh: {
      status: "adapt",
      note: "附件能收，全屏作曲器与回开附件还没有",
      detail: "手机网关能收图与文件，但没有「全屏写作 + 一次贴多个附件 + 从历史提示里点开当时那个附件」这一层；文件查看也只到单机路径。",
      path: "手机端作曲器改全屏面板 + 附件 chip → 提示气泡里附件可点开 → 补听写与隐藏任务列表"
    },
    src: [{ label: "Changelog · 2026-11-10", url: "https://learn.chatgpt.com/docs/changelog" }]
  },
  {
    id: "codex-0167",
    date: "2026-11-06",
    source: "codex",
    product: "Codex CLI 0.167.0",
    title: "Codex 有了「Agent 命令中心」和未读标记",
    lede: "终端里开出多会话总控台：一条命令看所有在跑的 agent，没看完的结果打未读标记，还能在选择器里换后端而不丢草稿。",
    points: [
      "codex agents --no-daemon 打开命令中心；命令中心与 session picker 标记未读结果",
      "终端内切换已连接的后端，切换时保留草稿",
      "批准弹窗里可直接展开 patch 细节；可选用 macOS / Windows 系统代理"
    ],
    dsh: {
      status: "adapt",
      note: "数据面齐了，缺视图面",
      detail: "agent_teams_status、list_agents、job_list 已经把「谁在跑、跑到哪、结果是什么」全吐出来了，缺的是把它们聚合成一个带未读态的会话中心——纯前端 + 一个 read_at 索引的活。",
      path: "会话列表加 read_at 状态文件 → job 完成后写入未读 → 前端按未读排序并列显示"
    },
    src: [{ label: "Changelog · 2026-11-06", url: "https://learn.chatgpt.com/docs/changelog" }]
  },
  {
    id: "ios-300",
    date: "2026-11-02",
    source: "ios",
    product: "ChatGPT for iOS 1.2026.300",
    title: "手机端作曲器直接管附件，已读状态跨设备同步",
    lede: "全屏作曲器里就能加、预览、删附件，不用退出输入框；任务已读状态与支持的宿主同步，消掉别的设备上的红点。",
    points: [
      "在作曲器内完成附件增删与预览",
      "任务已读状态与支持的宿主同步，清理跨设备陈旧红点"
    ],
    dsh: {
      status: "adapt",
      note: "能做的都做得到，只是形态不同",
      detail: "DSH 手机端是 Web + 网关，浏览器里做附件上传/预览完全可行；已读同步本质是服务端存 read_at，而 DSH 会话状态在本地，跨设备需要一个同步位。真正缺的是原生壳，不是能力。",
      path: "作曲器接入附件上传 → read_at 落到网关侧存储 → 多端拉同一份已读表"
    },
    src: [{ label: "Changelog · 2026-11-02", url: "https://learn.chatgpt.com/docs/changelog" }]
  },
  {
    id: "codex-0166",
    date: "2026-10-29",
    source: "codex",
    product: "Codex CLI 0.166.0",
    title: "终端补课：键盘选词、Markdown 回答、安全拦截说人话",
    lede: "这一版几乎全是 TUI 手感：按词/行/页选文本，异步提问统一 Markdown 渲染，拦截时给出更清楚的解释和更安全的后续选项。",
    points: [
      "键盘驱动的 transcript 选择（词 / 行 / 页）+ 集成搜索 + 可配快捷键",
      "codex queue --resume 恢复未加载线程；codex doctor --network-only 专查网络与 WebSocket"
    ],
    dsh: {
      status: "has",
      note: "对应物已经是别的形状",
      detail: "DSH 没有 TUI，这些交互在 Web 壳里天然不同：队列由后台 job 承担，诊断由 ego_doctor 与 MCP health check 承担，渲染直接是富文本组件而不是终端 Markdown。",
      path: "无需移植；仅「诊断命令」这一项可作为 CLI 子命令补齐"
    },
    src: [{ label: "Changelog · 2026-10-29", url: "https://learn.chatgpt.com/docs/changelog" }]
  },
  {
    id: "codex-0165",
    date: "2026-10-27",
    source: "codex",
    product: "Codex CLI 0.165.0",
    title: "Memory v2 默认开启，还能导入别家 Agent 的记忆",
    lede: "新 profile 默认带记忆；支持把外部 agent 的记忆导进来。同时默认允许在对话中改 reasoning effort，会话选择器加仓库过滤。",
    points: [
      "memory v2 对新 profile 默认开启，并支持导入外部 agent 的记忆",
      "会话中改 reasoning effort 默认可用；app-server 增加实验性 thread fork",
      "会话选择器加仓库过滤，命令中心按目录分组，跨 worktree 找会话"
    ],
    dsh: {
      status: "has",
      note: "比它更重，但少一个入口",
      detail: "DSH 的 Mnemon 是三层：runtime 记忆（MEMORY / USER）常驻上下文、项目文档库可检索、记忆空间还能建图关系与迭代查询。真正缺的是「把 Claude Code / Codex 的记忆导进来」这个迁移入口。",
      path: "缺导入器：读对方 MEMORY.md / 导出文件 → 映射到 runtime memory 或独立记忆空间"
    },
    src: [{ label: "Changelog · 2026-10-27", url: "https://learn.chatgpt.com/docs/changelog" }]
  },
  {
    id: "gpt61-terra",
    date: "2026-10-26",
    source: "model",
    product: "GPT-6.1 Terra",
    title: "GPT-6.1 Terra：会看屏幕、会操作电脑的工作模型",
    lede: "先上 Work 和 Codex，主打图像/屏幕理解 + computer use + 直接给结论的写作；Plus / Pro / Business / Enterprise / Edu 逐步开放。",
    points: [
      "在 Advanced 模型列表里选择，Work 手机端也支持",
      "不支持 UAE 推理驻留；企业可用性取决于管理员开关",
      "标准与快速档位都支持"
    ],
    dsh: {
      status: "has",
      note: "DSH 不绑模型，绑定的是工具面",
      detail: "模型本身由 provider 决定，接上就能用；computer use 这条 DSH 已经有落地件——ego 浏览器走 CDP，能真的点、填、截图、等响应。真正的不确定是这类模型在境内 provider 上开不开放。",
      path: "换 provider / 加模型路由即可；computer use 复用现有浏览器工具"
    },
    src: [
      { label: "Release Notes · 2026-10-26", url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes" },
      { label: "Changelog · 2026-10-26", url: "https://learn.chatgpt.com/docs/changelog" }
    ]
  },
  {
    id: "codex-0164",
    date: "2026-10-23",
    source: "codex",
    product: "Codex CLI 0.164.0",
    title: "十个数字槽位存常用提示词，/model 直接带参数",
    lede: "把高频提示词和 slash 命令塞进 1–0 十个槽位，键盘菜单一按就到；/model、/permissions 支持行内参数，不用再进菜单。",
    points: [
      "/presets 存十个可复用提示词与 slash 命令，带键盘菜单",
      "Kitty / Sixel 终端里全屏预览图片；MCP 支持需要 client secret 的 OAuth"
    ],
    dsh: {
      status: "adapt",
      note: "插件层几十行的事",
      detail: "DSH 有 skill 体系和 slash 插件位，但没有「十个槽位」这种肌肉记忆式预设。在 Web 壳或插件里加一个 presets 面板即可，不涉及内核。",
      path: "插件注册 10 个预设槽 → 键位绑定 → 一键填入作曲器"
    },
    src: [{ label: "Changelog · 2026-10-23", url: "https://learn.chatgpt.com/docs/changelog" }]
  },
  {
    id: "locked-chats",
    date: "2026-10-20",
    source: "chatgpt",
    product: "ChatGPT",
    title: "聊天可以上锁：4 位 PIN + 设备认证",
    lede: "被锁的会话留在账号里，但从历史、置顶和搜索里消失；用 4 位 PIN 或设备认证才打得开，保留策略与训练设置不变。",
    points: [
      "从会话的更多菜单里选 Lock chat",
      "覆盖 Free / Go / Plus / Pro，Web 与桌面端均支持"
    ],
    dsh: {
      status: "adapt",
      note: "能做，但要自己补加密",
      detail: "DSH 会话以本地 jsonl.zstd 落盘，没有加密存储原语，也没有 PIN 门。做成插件是可行的：加密索引 + 钥匙串存密钥 + 进入前解锁，但属于「自己造一套」而不是「开关一开」。",
      path: "会话目录加密（AES-GCM）→ 密钥进 macOS 钥匙串 → 解锁后解密到临时目录再读"
    },
    src: [{ label: "Release Notes · 2026-10-20", url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes" }]
  },
  {
    id: "slides",
    date: "2026-10-16",
    source: "chatgpt",
    product: "ChatGPT Slides",
    title: "对话里直接做 PPT，还能多人同时改",
    lede: "从对话、文件或大纲起一份 deck，也能给一份样例让它照着定风格；做好的稿子能在 Space 里邀请同事实时协作。",
    points: [
      "文本、图片、形状、图表直接在画布上改",
      "Space 内多人实时编辑、共享评论",
      "可导出 PowerPoint / PDF / Google Slides；桌面端可直接用 PowerPoint 或 Keynote 打开"
    ],
    dsh: {
      status: "adapt",
      note: "单人链路齐，差协作层",
      detail: "Univer Slide 覆盖了生成 → 编辑 → lint → 导出 pptx 的整条链路，页内还能用 SVG 精确排版。缺的是 Space 那种共享画布与实时协同——那是服务端 + CRDT 的工程量，不是加个按钮。",
      path: "单人链路已通；协作要另起共享存储与冲突合并层"
    },
    src: [{ label: "Release Notes · 2026-10-16", url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes" }]
  },
  {
    id: "codex-0163",
    date: "2026-10-15",
    source: "codex",
    product: "Codex CLI 0.163.0",
    title: "它回答到一半，你可以插话改方向",
    lede: "回复中发 follow-up 会立刻转向，打断会连 Code Mode 单元和它嵌套的工具调用一起停；同时允许并行跑独立只读工具。",
    points: [
      "回复期间插话立即生效；打断会停止 Code Mode cell 及其嵌套调用",
      "独立的只读工具（skill / memory / 会话历史）可并行执行",
      "/config 跨类搜索设置；/keymap 可配 leader key（默认 Ctrl+X）"
    ],
    dsh: {
      status: "has",
      note: "机制在，实时性差一档",
      detail: "DSH 的 run_code 里独立只读调用本来就并发（Promise.all），消息也能插队；差别是「边流式边转向」在 Web 端表现为排队消息，不是把当前回合就地掰弯。",
      path: "无需移植；若要实时转向需在 agent 循环里加中断点"
    },
    src: [{ label: "Changelog · 2026-10-15", url: "https://learn.chatgpt.com/docs/changelog" }]
  },
  {
    id: "composer-predictions",
    date: "2026-10-09",
    source: "codex",
    product: "Codex 桌面端",
    title: "输入框开始猜你下一句，Tab 接受",
    lede: "Codex 答完后，作曲器可能浮出一句建议；按 Tab 接受、可改再发，不会替你自动发送。beta 阶段不计额度。",
    points: [
      "基于当前线程的上下文预测下一条消息",
      "默认开启，可在 General → Composer 关闭 Show predictions"
    ],
    dsh: {
      status: "adapt",
      note: "架构上很轻，难在延迟与成本",
      detail: "在 Web 壳的作曲器上做 debounce + 小模型补全就能复刻；真正的取舍是每次停手都要打一次模型，要么本地小模型，要么严格限频。",
      path: "作曲器 onIdle → 一次受限补全请求 → Tab 接受填入；按会话限流"
    },
    src: [{ label: "Release Notes · 2026-10-09", url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes" }]
  },
  {
    id: "codex-0162",
    date: "2026-10-08",
    source: "codex",
    product: "Codex CLI 0.162.0",
    title: "Worktrees 进工具链，Code Mode 能按相关度搜工具",
    lede: "受信项目里可以创建和列出受管 git worktree；Code Mode 补了 JS 侧的流式 promise 助手，以及可选的工具相关度排序。",
    points: [
      "创建 / 列出受管 git worktree（需开启 worktrees 特性）",
      "Code Mode：流式 promise 结果助手 + opt-in ranked tool search",
      "/copy 复制 transcript 块，Ctrl+Insert 复制选区"
    ],
    dsh: {
      status: "adapt",
      note: "一半已经是我们的主场",
      detail: "run_code 就是 DSH 的 Code Mode：工具直接是 SDK 绑定，天生可并发、可组合，比「按相关度搜工具」更直接。worktree 反而没有内置工具，只能走 bash 或插件封装。",
      path: "worktree 薄封装成工具（git worktree add/list/remove + 会话绑定）"
    },
    src: [{ label: "Changelog · 2026-10-08", url: "https://learn.chatgpt.com/docs/changelog" }]
  },
  {
    id: "gpt6",
    date: "2026-10-07",
    source: "chatgpt",
    product: "GPT-6 + Intelligent UI",
    title: "GPT-6 与「智能界面」：边答边想，还会自己排版",
    lede: "同一篇公告里两件事：回答可以先出可靠结论、再继续思考或调工具补内容；界面可以自动在文字、图表、可交互小组件之间选格式。",
    points: [
      "Intelligent UI：文本 / 可视化 / 交互元素按问题自动组合，也能退回纯文字",
      "渐进式回答：不必再问一次，后续发现会接进同一条回答",
      "Chat 里 Plus / Pro / Business / Enterprise 用 GPT-6 Sol，Free / Go 用 GPT-6 Luna"
    ],
    dsh: {
      status: "has",
      note: "两条都踩中了，路径不同",
      detail: "dsh-ui / render_ui 的组件库（chart、table、mermaid、echart、choices、quiz、timeline、compare、entity-card…）覆盖「结构化回答」；publish_checkpoint 就是渐进式回答的骨架——本轮回复本身就在用。差别：DSH 是模型显式点组件、白名单固定，不是自动编排任意交互；也没有 token 级提前开口。",
      path: "已具备；若要「自动选格式」，可在 system prompt 里加一层格式决策，而不是改渲染层"
    },
    src: [
      { label: "Release Notes · 2026-10-07", url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes" },
      { label: "OpenAI · GPT-6 for everyone", url: "https://openai.com/index/gpt-6-for-everyone/" }
    ]
  },
  {
    id: "codex-0161",
    date: "2026-10-07",
    source: "codex",
    product: "Codex CLI 0.161.0",
    title: "默认换成 GPT-6.1 Sol，MCP 能当场登录",
    lede: "顺手把 MCP 的登录路径打通：终端会话里一条 /mcp login 就能完成授权，不用退出去配。",
    points: [
      "GPT-6.1 Sol 成为 bundled 与 Amazon Bedrock 目录的默认模型",
      "会话中用 /mcp login <name> 登录 MCP server",
      "可选麦克风 / 扬声器 / 输入声道，偏好保存在本地"
    ],
    dsh: {
      status: "has",
      note: "MCP 这块我们更完整",
      detail: "DSH 有连接器市场、OAuth 授权、健康检查、按会话启用工具，甚至有治理策略（连接 / Server / Tool 三层）。语音反而是缺口：只有 TTS，没有麦克风输入。",
      path: "MCP 无需移植；语音输入要另起音频栈"
    },
    src: [{ label: "Changelog · 2026-10-07", url: "https://learn.chatgpt.com/docs/changelog" }]
  },
  {
    id: "ios-widgets",
    date: "2026-10-02",
    source: "ios",
    product: "ChatGPT for iOS 1.2026.267",
    title: "手机小组件：最近任务和额度直接摆在桌面",
    lede: "主屏和锁屏小组件能看选中电脑上的最近任务、剩余用量与重置时间；还加了「发送后保持键盘」的小设置。",
    points: [
      "主屏小组件显示选中电脑的最近任务",
      "用量与重置时间进主屏 / 锁屏小组件"
    ],
    dsh: {
      status: "no",
      note: "没有原生壳就是没有",
      detail: "DSH 手机端是 Web + 网关，PWA 做不出主屏与锁屏小组件，也不进系统级通知中心。要补这块得先有 Swift 壳，属于新开一条战线。",
      path: "暂不可行：需要原生 iOS 客户端（WidgetKit）"
    },
    src: [{ label: "Changelog · 2026-10-02", url: "https://learn.chatgpt.com/docs/changelog" }]
  },
  {
    id: "codex-0160",
    date: "2026-10-01",
    source: "codex",
    product: "Codex CLI 0.160.0",
    title: "命令中心能翻旧任务，项目外也能开工",
    lede: "长会话列表加了键盘可达的「Show more」；策略允许时可以在项目外按 workspace 默认启动，恢复时会带回保存的权限。",
    points: [
      "命令中心翻更早任务；项目外按 workspace 默认启动",
      "opt-in Guardian 复核：回捞更早的用户指令，并带上 agent handoff 的上下文"
    ],
    dsh: {
      status: "adapt",
      note: "复核这件事我们有更硬的形态",
      detail: "「回捞更早指令」在 DSH 里对应 AgentTeams 的质量契约：objective / acceptance / verify 写在任务上，review 必须给 verdict 和 findings，还能被 amend 留痕——比一次性复核更可审计。缺的只是「项目外启动」这种目录策略。",
      path: "目录白名单 + 启动策略；复核无需移植"
    },
    src: [{ label: "Changelog · 2026-10-01", url: "https://learn.chatgpt.com/docs/changelog" }]
  }
];

const MATRIX = [
  {
    dim: "模型与推理",
    openai: "GPT-6 Sol/Luna → 6.1 Sol → 6.1 Terra，几周一换；reasoning effort 会话内可改",
    dsh: "不绑模型：provider 自由切换，effort 写进会话配置；缺的是运行时热切换 UI",
    status: "has"
  },
  {
    dim: "交互与呈现",
    openai: "Intelligent UI 自动选格式；渐进式回答；作曲器预测下一句",
    dsh: "dsh-ui 组件库 + publish_checkpoint 已有对应机制；预测补全需要前端加一层",
    status: "adapt"
  },
  {
    dim: "Agent 编排",
    openai: "命令中心、未读标记、跨后端切换、worktree 感知、插话转向",
    dsh: "AgentTeams（DAG + 质量门）、子 agent、后台 job 都在；缺「命令中心」这一层聚合视图",
    status: "adapt"
  },
  {
    dim: "开发扩展",
    openai: "MCP OAuth、插件进程宿主、Code Mode 工具检索、ACP 接别家 agent",
    dsh: "MCP 三层治理、插件系统、run_code（PTC）都更彻底；这项是 DSH 的强项",
    status: "has"
  },
  {
    dim: "记忆与上下文",
    openai: "memory v2 默认开 + 导入外部 agent 记忆；锁会话",
    dsh: "Mnemon 三层记忆与文档库更强；缺导入器与加密锁",
    status: "adapt"
  },
  {
    dim: "客户端形态",
    openai: "iOS 原生 + 小组件 + 锁屏；桌面端 Codex app",
    dsh: "Web GUI + 手机网关 + 桌面壳；没有原生 iOS，小组件与锁屏做不到",
    status: "no"
  }
];
