// 站点全部文案集中在这里：改文案只改本文件。
// 结构上 zh / en 必须保持同样的键，页面组件按 lang 取用。

export type Lang = 'zh' | 'en';

export const SITE = {
  url: 'https://golder-cli.pages.dev',
  repo: 'https://github.com/getan/golder',
  releases: 'https://github.com/getan/golder/releases',
  androidApk: 'https://github.com/getan/golder/releases/latest/download/golder-android.apk',
  issues: 'https://github.com/getan/golder/issues',
  changelog: 'https://github.com/getan/golder/blob/master/CHANGELOG.md',
  siteRepo: 'https://github.com/getan/golder-site',
  contactEmail: 'getanhkhappy@163.com',
  // install.sh 由 CI 从主仓库镜像到本站（同一份源码，脚本自带 sha256 校验）；
  // 站点域名对大陆网络更友好，raw.githubusercontent.com 时常不可达。
  installCmd: 'curl -fsSL https://golder-cli.pages.dev/install.sh | sh',
};

export interface Feature {
  icon: string;
  title: string;
  body: string;
}

export interface Step {
  title: string;
  body: string;
  codes: string[];
  /** Render "or" between command alternatives instead of stacking them. */
  codeJoin?: 'or';
}

export interface FaqItem {
  q: string;
  a: string; // 允许内联 HTML（链接）
}

const zh = {
  meta: {
    title: 'golder — 桌面、Android 与终端的 AI 编码助手',
    description:
      '用 Go 编写的开源 AI 编码助手：原生桌面、Android App、终端工作区和 CLI 共享 Agent 核心，连接模型、文件、命令、浏览器和 Android CI，支持审批与沙箱。',
  },
  nav: {
    demo: '演示',
    features: '特性',
    highlights: '亮点',
    architecture: '架构',
    quickstart: '上手',
    faq: 'FAQ',
    github: 'GitHub',
    switch: 'English',
  },
  hero: {
    eyebrow: 'golder-cli.pages.dev · Go · MIT',
    title: '桌面、Android 与终端的 AI 编码助手',
    lead:
      'Golder 是用 Go 编写的开源 AI 编码助手。用原生 GUI 管理项目、对话、工具和审批；用 Android 原生 App 在手机上运行共享 Agent、构建并安装 APK；用终端工作区并排运行 agent、shell 和浏览器；也可以用 CLI、REPL 或无头模式接入已有工作流。',
    ctaPrimary: '三步上手',
    ctaSecondary: '在 GitHub 上看源码',
    ctaDesktop: '下载桌面版',
    ctaAndroid: '下载 Android APK',
    starOffer: {
      repoLink: '给 Golder 点个 GitHub Star',
      emailPrompt: '，把截图发到',
      reply: '。收到后，我会通过邮件免费赠送你一个可使用一个月的 OpenCode Go Key。',
      quotaNote: '赠送的 Key 使用共享额度，主要供支持者体验 OpenCode Go。个人开发不易，无法保证重度使用的体验，感谢理解。',
    },
    installHint: '这是 CLI 安装命令；桌面版请点击上方按钮选择。浏览器功能可使用本机安装的 Chrome 或 Chromium。',
    guiAlt: 'Golder GUI 实际界面：项目与会话导航、Agent 对话和应用内架构图预览',
    guiCaption: '桌面版实际界面：项目、会话、Agent 对话与 SVG 预览。',
    videoTitle: '终端工作区 — 浏览器与后端协作',
    videoCaption:
      '真实录制：agent 在同一工作区开发、验证后端并操作浏览器（3 分 31 秒，4 倍速）。',
  },
  highlights: {
    title: '为什么是 golder',
    sub: '同一套 Agent 核心，适合桌面、Android、终端与自动化。',
    items: [
      { icon: 'box', title: '一个 Agent，桌面 / Android / 终端都能用', body: '同一套 Go Agent 核心驱动原生桌面、Android App、终端工作区与 CLI；从哪里开始，会话和工具能力都一致。' },
      { icon: 'box', title: '原生桌面 + 真正的 Computer Use', body: 'GUI 直接观察和操作你选定的桌面窗口与浏览器，点击、输入前先获得授权，不是把 TUI 包进窗口。' },
      { icon: 'box', title: 'agent、shell、浏览器同屏', body: 'golder workspace 一个面板里改代码、跑测试、操作浏览器；预设和 snapshot 把多 pane 上下文一次交给模型。' },
      { icon: 'shield', title: '安全边界是默认值', body: '权限模式、审批、路径授权和 OS 沙箱约束每次调用；网络按次授权，越界读取先问过你。' },
      { icon: 'globe', title: '换模型，不换会话', body: '/provider 随时换网关，/resume 在当前 provider 上继续同一份上下文；19 个内置网关，也可接任意兼容端点。' },
      { icon: 'terminal', title: '纯 Go，单二进制，易扩展', body: '没有 Node/Python 运行时；加工具、provider 或审批规则，一次 go build 就够。' },
    ] as Feature[],
  },
  features: {
    title: '更多特性',
    sub: '安全边界、长任务、会话管理都是内建的——这些才是每天用得到的部分。',
    items: [
      { icon: 'terminal', title: '桌面、终端与无头模式', body: 'GUI 与 CLI 共享 Agent 核心；分屏 workspace、全屏 TUI、行式 REPL 和 -p/stream-json 按场景切换。' },
      { icon: 'box', title: 'Android 端到端', body: '在手机上跑共享 Agent，构建、下载、安装 APK 都不离开 App。' },
      { icon: 'branch', title: '会话是资产', body: '/resume、/fork、/tree、/rewind、/export：历史、分支、回滚和存档都在一条命令里。' },
      { icon: 'gauge', title: '长任务不掉线', body: '/compact、上下文预算、/goal、持久记忆和 /dream；断流从断点续写。' },
      { icon: 'key', title: '凭据先脱敏，再给模型', body: '工具输出、prompt、记忆和 session 落盘前统一扫描；off / observe / redact / block 四档。' },
      { icon: 'branch', title: '扩展不必改核心', body: 'CLI 工具、MCP、Skills 和旧 RPC 插件统一走 /extensions 和同一审批门。' },
      { icon: 'box', title: '命名工作区', body: 'golder workspace -s coding 从任何目录进入独立 daemon；new / attach / list / status / stop / rm 都按名字。' },
    ] as Feature[],
  },
  architecture: {
    title: '从界面到 Agent：Golder 如何工作',
    sub: '一张图看清桌面、Android、终端、模型、工具和权限边界之间的关系。',
    alt: 'Golder 系统架构图：GUI、Android、终端与 CLI 连接 Agent 运行时、模型、工具、Android CI、Android App 控制和安全边界',
    tuiTitle: 'TUI 工作区',
    tuiAlt: 'Golder workspace 真实会话：agent、后端 shell 和浏览器并排工作',
    tuiCaption: 'agent、后端 shell 和浏览器在同一个终端工作区。',
    guiTitle: '桌面 GUI',
    guiAlt: 'Golder GUI：项目与会话导航、Agent 对话、审批和架构图预览',
    guiCaption: '项目、会话、Agent 对话、diff 与审批。',
    androidTitle: 'Android 主会话',
    androidBody: '同一套 Agent 核心在手机上通过 JNI 运行；构建结果可直接 Install APK，上下文占用会在重开 App 后恢复。',
    androidAlt: 'Golder Android 主会话：Android 构建结果、Install APK 操作和上下文占用',
    androidCaption: 'Android 演示：GitHub Actions 构建成功、Install APK 操作和 6% 上下文占用。',
    caption: '架构概览为简化示意；具体权限和平台支持以实际工具及配置为准。',
    items: [
      { title: '01 / 选择入口', body: '原生 GUI、Android App、终端 TUI / REPL、CLI 和 workspace 使用同一个 Agent 核心；Android 通过 JNI 接入，workspace 的 daemon 与 agent pane 是独立进程。' },
      { title: '02 / Agent 循环', body: '运行时组装上下文、调用所选模型、执行工具并继续对话；会话、压缩与记忆帮助任务延续。' },
      { title: '03 / 能力与边界', body: '文件、Git、Shell、Web、MCP、Skills 和 Android 构建/下载/安装工具连接本地与外部环境；适用调用经权限、审批、路径授权和沙箱处理，再访问项目、浏览器、窗口或 Android 安装包。' },
    ],
    link: '查看主仓库文档',
  },
  quickstart: {
    title: '三步上手',
    sub: '桌面版和 CLI 分开安装；下面是两种入口。',
    desktopTitle: '先试试 Golder GUI',
    desktopBody: '选择你的电脑版本下载安装。启动后选择项目，在设置中配置模型与凭证，即可通过桌面界面开始对话。',
    desktopAction: '下载桌面版',
    macNoticeTitle: 'macOS 首次打开提示',
    macNotice: '新版 macOS GUI 已使用 Developer ID 签名并经过 Apple 公证。首次打开时可能要求确认打开从互联网下载的应用；辅助功能和屏幕录制等系统权限仍需按需授权。',
    macNoticeLink: '查看 macOS 安装说明',
    steps: [
      {
        title: '安装 CLI',
        body: 'CLI 推荐用一键脚本（macOS / Linux）：同一份脚本，缺失时顺带装好 ripgrep，并在 Linux 上检查 bubblewrap。也可以用 Homebrew。Windows 不能运行 sh：CLI 从 Releases 下载 .zip，解压后把 golder.exe 放进 PATH；或者直接用桌面版安装包，它已内置 ripgrep。',
        codes: [SITE.installCmd, 'brew install getan/tap/golder'],
        codeJoin: 'or',
      },
      {
        title: '配置凭证',
        body: '默认网关 OpenCode 只需一个 API Key；也可指向任意 OpenAI 兼容端点，或用本地 Ollama。',
        codes: ['export OPENCODE_API_KEY=...'],
      },
      {
        title: '在终端打开工作区',
        body: 'golder workspace 打开全局 default：第一格是 agent，Ctrl+b c 开 shell，浏览器由 agent 按需自己打开。Ctrl+b d 只断开客户端，daemon 和 pane 继续跑；golder workspace -s coding 从任何目录进入另一套命名会话，list / attach / stop 都按名字。已经习惯 tuios / herdr / tmux / zellij / screen 的话，直接在它的 pane 里跑 golder 单 agent 模式。',
        codes: [
          'golder workspace',
          'golder workspace -s coding   # 另一套命名会话',
          'golder   # 已有复用器时：单个 agent',
        ],
      },
    ] as Step[],
  },
  faq: {
    title: '常见问题',
    sub: '还有别的问题？到 GitHub 提 issue。',
    items: [
      {
        q: 'macOS GUI 经过签名和公证了吗？',
        a: '新版 macOS GUI 已使用 Developer ID 签名并经过 Apple 公证；旧版可能尚未公证。首次打开时，系统仍可能要求确认打开从互联网下载的应用；辅助功能、屏幕录制等系统授权也可能出现。请只从官方 Releases 下载，遇到其他安全告警时先确认具体原因。',
      },
      {
        q: '需要 Node 或别的运行时吗？',
        a: '运行 Golder 不需要 Node 或 Python；GUI 和 CLI 是分别发布的程序。从源码构建需要 Go，浏览器功能可使用本机 Chrome 或 Chromium，Linux GUI 还需要相应的系统图形库。',
      },
      {
        q: '我的代码会被上传到哪里？',
        a: '对话和用于完成任务的上下文会发送给你配置的模型服务；使用浏览器、网络工具或 MCP 扩展时，这些服务也可能接收相应请求。会话、记忆和凭据保存在本地，具体发送内容取决于你选择的模型、工具和授权。',
      },
      {
        q: '支持哪些模型？',
        a: '内置 20 个网关（19 个会话网关 + 审批用的决策模型 typesafe，它不接会话）。会话不绑厂商：/provider 换网关后用 /resume 继续同一份上下文，/provider default <名称> 把常用网关设为新会话默认；推理档位 off 到 max，也可以指向本地 Ollama。',
      },
      {
        q: '安全吗？它会乱改我的文件吗？',
        a: '三道门：静态硬拒（sudo、rm -rf /、写 ~/.ssh 与凭据路径直接拒绝，凭据永远不可授权）→ 逐调用审查（auto 档每次改动型调用都过决策模型，拿不准升级给会话模型：低风险放行、需隔离的进沙箱、高危拒绝，各给一行理由）→ OS 沙箱（读白名单、写限项目与临时目录；网络默认关闭且按次授权，随同一次能力评审放行——没有持久化网络白名单，也没有 /network 命令）。想先观察可以切到 read-only。',
      },
      {
        q: '国内网络能用吗？',
        a: 'golder 支持按 provider 配代理，国内模型直连；内置 Chromium pane 也能用 /proxy browser on 走同一个代理（下次打开 browser pane 生效）。注意本站是 Cloudflare 免费子域，少数网络下可能打不开，仓库和 Releases 始终是备选入口。',
      },
      {
        q: '和 pi 是什么关系？',
        a: 'golder 是 pi 的 Go 重实现，此后独立演进，MIT 许可。',
      },
      {
        q: 'Android 上怎么登录 GitHub？',
        a: '设置 → GitHub 默认选 GitHub 登录；点登录后打开 github.com/login/device 输入设备码，授权后 access token 会自动刷新。需要最小权限时切到 Fine-grained PAT，选 Contents、Workflows、Actions 为 Read and write。退出登录只删除本机 token；要撤销 GitHub 授权，用“在 GitHub 撤销授权”。',
      },
      {
        q: '怎么更新？',
        a: '跑 golder update 即自更新；重跑安装脚本也可以。',
      },
    ] as FaqItem[],
  },
  footer: {
    license: 'MIT License',
    siteSource: '本站源码',
    mainRepo: '主仓库',
    issues: '问题反馈',
    releases: '版本发布',
  },
  notFound: {
    title: '404 — 页面不存在',
    body: '这个地址没有内容。回首页，或者去 GitHub 看源码。',
    home: '回首页',
  },
};

const en = {
  meta: {
    title: 'golder — an AI coding agent for desktop, Android and terminal',
    description:
      'An open-source AI coding agent in Go: a native desktop app, Android app, terminal workspace and CLI share an Agent core for models, files, commands, browser and Android CI, with configurable approvals and sandboxing.',
  },
  nav: {
    demo: 'Demo',
    features: 'Features',
    highlights: 'Highlights',
    architecture: 'Architecture',
    quickstart: 'Quickstart',
    faq: 'FAQ',
    github: 'GitHub',
    switch: '简体中文',
  },
  hero: {
    eyebrow: 'golder-cli.pages.dev · Go · MIT',
    title: 'An AI coding agent for desktop, Android and terminal',
    lead:
      'Golder is an open-source AI coding agent written in Go. Manage projects, conversations, tools and approvals in a native GUI; run the shared Agent in a native Android app with on-device tools and APK install; run the agent, a shell and a browser side by side in a terminal workspace; or use the CLI, REPL and headless mode.',
    ctaPrimary: 'Get started',
    ctaSecondary: 'Source on GitHub',
    ctaDesktop: 'Download desktop app',
    ctaAndroid: 'Download Android APK',
    starOffer: {
      repoLink: 'Star Golder on GitHub',
      emailPrompt: ' and email a screenshot showing your star to ',
      reply: '. I’ll reply with a free OpenCode Go key you can use for one month.',
      quotaNote: 'The keys draw from a shared quota and are mainly for supporters to try OpenCode Go. As a solo developer, I can’t guarantee a smooth experience for heavy users. Thanks for understanding.',
    },
    installHint: 'This command installs the CLI; use the button above to choose the desktop app. Browser features can use an installed Chrome or Chromium.',
    guiAlt: 'Golder GUI showing project and chat navigation, an Agent conversation and an architecture diagram preview',
    guiCaption: 'Golder GUI: projects, sessions, an Agent conversation and an in-app SVG preview.',
    videoTitle: 'Terminal workspace — browser and backend together',
    videoCaption:
      'A real session: the agent develops and checks a backend while using the browser in the same workspace (3:31, 4× speed).',
  },
  highlights: {
    title: 'Why golder',
    sub: 'A shared Agent core for desktop, Android, terminal and automation.',
    items: [
      { icon: 'box', title: 'One Agent for desktop, Android and terminal', body: 'The same Go Agent core powers the native desktop app, Android app, terminal workspace and CLI, so context and tools stay consistent wherever you start.' },
      { icon: 'box', title: 'Native desktop with real Computer Use', body: 'The GUI observes and operates a user-selected desktop window and the browser — click and type after permission, not a TUI wrapped in a window.' },
      { icon: 'box', title: 'Agent, shell and browser in one panel', body: 'golder workspace patches code, runs tests and drives the browser together; presets and snapshot hand the model every pane’s context at once.' },
      { icon: 'shield', title: 'A real security boundary by default', body: 'Permission modes, approvals, path grants and OS sandboxing govern each call; network is per-call and out-of-workspace reads ask first.' },
      { icon: 'globe', title: 'Switch providers, keep the session', body: '/provider changes gateways at any time and /resume continues the same context on the new provider; 19 built-in gateways plus any compatible endpoint.' },
      { icon: 'terminal', title: 'Pure Go, one binary, easy to extend', body: 'No Node or Python runtime; a new tool, provider or approval rule is one go build away.' },
    ] as Feature[],
  },
  features: {
    title: 'More features',
    sub: 'Safety boundaries, long tasks, and session management are built in — the parts you actually use every day.',
    items: [
      { icon: 'terminal', title: 'Desktop, terminal and headless', body: 'The GUI and CLI share the Agent core; choose a split-pane workspace, full-screen TUI, line REPL, or -p/stream-json for scripts and CI.' },
      { icon: 'box', title: 'Android end to end', body: 'Run the shared Agent on the phone and build, download and install APKs without leaving the app.' },
      { icon: 'branch', title: 'Sessions are assets', body: '/resume, /fork, /tree, /rewind and /export keep history, branches, rollbacks and archives one command away.' },
      { icon: 'gauge', title: 'Built for long tasks', body: '/compact, context budgets, /goal, persistent memory and /dream; a cut stream resumes where it stopped.' },
      { icon: 'key', title: 'Secrets redacted before the model sees them', body: 'Tool output, prompts, memory and session files are scanned first, with off / observe / redact / block modes.' },
      { icon: 'branch', title: 'Extend without touching the core', body: 'CLI tools, MCP, Skills and legacy RPC plugins share /extensions and the same approval gate.' },
      { icon: 'box', title: 'Named workspaces', body: 'golder workspace -s coding enters an independent daemon from any directory; new / attach / list / status / stop / rm address a name.' },
    ] as Feature[],
  },
  architecture: {
    title: 'From interface to Agent: how Golder works',
    sub: 'A map of the desktop, Android, terminal, models, tools and permission boundaries.',
    alt: 'Golder architecture diagram: GUI, Android, terminal and CLI connect to the Agent runtime, models, tools, Android CI, Android app control and security boundaries',
    tuiTitle: 'TUI workspace',
    tuiAlt: 'A real golder workspace session with the agent, a backend shell and a browser side by side',
    tuiCaption: 'The agent, a backend shell and a browser in one terminal workspace.',
    guiTitle: 'Desktop GUI',
    guiAlt: 'Golder GUI with project and session navigation, Agent conversation, approvals and an architecture preview',
    guiCaption: 'Projects, sessions, Agent conversation, diffs and approvals.',
    androidTitle: 'Android main session',
    androidBody: 'The same Agent core runs on the phone over JNI; a build result can install directly, and context usage is restored after reopening the app.',
    androidAlt: 'Golder Android main session showing an Android build result, the Install APK action and context usage',
    androidCaption: 'Android demo: a successful GitHub Actions build, the Install APK action and 6% context usage.',
    caption: 'Diagram labels are in Chinese. This overview is simplified; actual permissions and platform support depend on the tool and configuration.',
    items: [
      { title: '01 / Choose an interface', body: 'The native GUI, Android app, TUI / REPL, CLI and workspace use the shared Agent core; Android connects over JNI, while a workspace daemon and its agent panes are separate processes.' },
      { title: '02 / The Agent loop', body: 'The runtime assembles context, calls the selected model, executes tools and continues the conversation. Sessions, compaction and memory help work continue.' },
      { title: '03 / Capabilities and boundaries', body: 'Files, Git, shell, web, MCP, Skills and Android build/download/install tools connect local and external resources. Applicable calls pass through permissions, approvals, path grants and sandboxing before reaching a project, browser, window or Android package.' },
    ],
    link: 'Read the project documentation',
  },
  quickstart: {
    title: 'Get started in three steps',
    sub: 'The desktop app and CLI are installed separately. Choose the entry point that fits your work.',
    desktopTitle: 'Try Golder GUI',
    desktopBody: 'Choose the download for your computer. Open a project and configure a model and credential in Settings to start a conversation.',
    desktopAction: 'Download desktop app',
    macNoticeTitle: 'Opening the app on macOS',
    macNotice: 'Recent macOS GUI packages are Developer ID signed and Apple-notarized. The first launch may ask you to confirm an internet download; Accessibility and Screen Recording permissions may still be requested.',
    macNoticeLink: 'Read macOS installation details',
    steps: [
      {
        title: 'Install the CLI',
        body: 'The one-line script is the recommended CLI install on macOS and Linux: one script for both, and it installs ripgrep when missing and checks bubblewrap on Linux. Homebrew works too. Windows cannot run the script: download the CLI .zip from Releases and put golder.exe on PATH, or install the desktop app, whose package already bundles ripgrep.',
        codes: [SITE.installCmd, 'brew install getan/tap/golder'],
        codeJoin: 'or',
      },
      {
        title: 'Configure a credential',
        body: 'The default gateway (OpenCode) needs a single API key; any OpenAI-compatible endpoint or a local Ollama works too.',
        codes: ['export OPENCODE_API_KEY=...'],
      },
      {
        title: 'Open a terminal workspace',
        body: 'golder workspace opens the global default: the agent in the first pane, Ctrl+b c for a shell, and the agent opens the browser itself when needed. Ctrl+b d detaches; the daemon and its panes keep running. golder workspace -s coding enters another named session from any directory, and list / attach / stop all address a name. Already used to tuios / herdr / tmux / zellij / screen? Run the single-agent golder in its pane instead.',
        codes: [
          'golder workspace',
          'golder workspace -s coding   # another named session',
          'golder   # already in a multiplexer: single agent',
        ],
      },
    ] as Step[],
  },
  faq: {
    title: 'FAQ',
    sub: 'Something else on your mind? Open an issue on GitHub.',
    items: [
      {
        q: 'Is the macOS GUI signed and notarized?',
        a: 'Recent macOS GUI releases are Developer ID signed and Apple-notarized; older versions may not be. On first launch, macOS may ask to confirm opening an app downloaded from the internet. Accessibility and Screen Recording prompts may also appear. Download only from official Releases and check other security alerts on their own merits.',
      },
      {
        q: 'Does it need Node or any runtime?',
        a: 'Running Golder does not require Node or Python. The GUI and CLI are separate downloads; building from source requires Go, browser features can use a locally installed Chrome or Chromium, and the Linux GUI requires system graphics libraries.',
      },
      {
        q: 'Where does my code go?',
        a: 'Conversations and task context are sent to your configured model service. Browser, web and MCP tools may also send requests to the services you use. Sessions, memory and credentials are stored locally; what leaves your machine depends on your chosen models, tools and approvals.',
      },
      {
        q: 'Which models are supported?',
        a: '20 built-in gateways (19 conversation gateways plus the typesafe decision model, which does not serve conversations). Sessions are not tied to a vendor: switch with /provider and keep going with /resume on the new one, and /provider default <name> makes a gateway the default for new sessions. Reasoning levels run from off to max — or point it at a local Ollama.',
      },
      {
        q: 'Is it safe? Will it edit my files behind my back?',
        a: 'Three gates: a static hard-deny (sudo, rm -rf /, writes to ~/.ssh or credential material are refused outright — credentials are never grantable) → a per-call review (in auto every mutating call goes to the decision model, escalating to the session model when unsure: low risk runs, isolatable calls are contained, dangerous ones are denied, each with a one-line rationale) → the OS sandbox (read allow-list, writes limited to the project and temp dirs; the network is off by default and granted per call with the same capability review — there is no persistent network allow-list and no /network command). Switch to read-only to just watch.',
      },
      {
        q: 'Does the site work from mainland China?',
        a: 'golder itself supports per-provider proxies and connects directly to domestic models; its Chromium panes can share the same proxy with /proxy browser on (applied on the next browser launch). This site, however, is a free Cloudflare subdomain and may be unreachable on some networks — the GitHub repo and Releases are always the fallback.',
      },
      {
        q: 'Relation to pi?',
        a: 'golder is a Go re-implementation of pi, evolving independently under MIT.',
      },
      {
        q: 'How do I sign in to GitHub on Android?',
        a: 'Settings → GitHub defaults to GitHub login: open github.com/login/device, enter the device code, and the access token refreshes automatically. For least privilege, switch to Fine-grained PAT and grant Contents, Workflows and Actions read/write. Sign out removes local tokens only; to revoke the authorization itself, use Revoke access on GitHub.',
      },
      {
        q: 'How do I update?',
        a: 'Run golder update (self-update), or re-run the install script.',
      },
    ] as FaqItem[],
  },
  footer: {
    license: 'MIT License',
    siteSource: 'Site source',
    mainRepo: 'Main repo',
    issues: 'Issues',
    releases: 'Releases',
  },
  notFound: {
    title: '404 — Page not found',
    body: 'Nothing lives at this address. Head back home, or read the source on GitHub.',
    home: 'Back home',
  },
};

export const content = { zh, en };

export function langPath(lang: Lang, path = '/'): string {
  return lang === 'en' ? `/en${path === '/' ? '/' : path}` : path;
}

export function otherLang(lang: Lang): Lang {
  return lang === 'en' ? 'zh' : 'en';
}

/** 从 FAQ 答案里剥掉标签，供 JSON-LD 使用。 */
export function stripTags(html: string): string {
  return html.replace(/<[^>]+>/g, '');
}
