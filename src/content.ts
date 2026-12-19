// 站点全部文案集中在这里：改文案只改本文件。
// 结构上 zh / en 必须保持同样的键，页面组件按 lang 取用。

export type Lang = 'zh' | 'en';

export const SITE = {
  url: 'https://golder-cli.pages.dev',
  repo: 'https://github.com/getan/golder',
  extras: 'https://github.com/getan/golder-extras',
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

export interface HeroStep {
  title: string;
  body: string;
  code?: string;
  copy?: boolean;
  href?: string;
  linkLabel?: string;
}

export interface FaqItem {
  q: string;
  a: string; // 允许内联 HTML（链接）
}

export interface EcoItem {
  name: string;
  desc: string;
  href: string;
  /** Optional one-line command shown under an app (e.g. `<app> connect`). */
  cmd?: string;
}

const zh = {
  meta: {
    title: 'golder — 终端优先的开源 AI 编码助手',
    description:
      'golder 是 Go 编写的开源 AI 编码助手：先把 agent/shell/浏览器同屏的终端工作区跑起来，再按需使用原生桌面版；还有 Manager 多 worker 模式与 golder-extras 插件生态。',
  },
  nav: {
    quickstart: '上手',
    highlights: '亮点',
    ecosystem: '生态',
    features: '特性',
    demo: '演示',
    architecture: '架构',
    faq: 'FAQ',
    download: '下载',
    github: 'GitHub',
    switch: 'English',
  },
  hero: {
    eyebrow: 'golder-cli.pages.dev · Go · MIT',
    title: '四步开始用 golder',
    lead:
      '用 Go 编写的开源 AI 编码助手。先跑起 agent / shell / 浏览器同屏的 TUI 工作区，再按需使用桌面版。',
    ctaPrimary: '完整安装说明',
    ctaSecondary: '在 GitHub 上看源码',
    ctaDesktop: '下载桌面版',
    ctaAndroid: '下载 Android APK',
    quickSteps: [
      {
        title: '安装 Ghostty',
        body: 'Ghostty 是终端；macOS / Linux 官方安装包，macOS 也支持 Homebrew。',
        href: 'https://ghostty.org/download/',
        linkLabel: 'ghostty.org/download',
      },
      {
        title: '安装 golder',
        body: '打开 Ghostty，在终端里运行下面的安装命令。',
        code: SITE.installCmd,
        copy: true,
      },
      {
        title: '配置模型 Key',
        body: 'OpenCode Go 是默认网关；macOS 用 ~/.zshrc，Linux 用 ~/.bashrc。DashScope 用 DASHSCOPE_API_KEY，并在 ~/.golder/config.toml 设 provider=dashscope、model=qwen3.7-plus。',
        code: [
          '# macOS (zsh)',
          'echo \'export OPENCODE_API_KEY="<your-key>"\' >> ~/.zshrc',
          'source ~/.zshrc',
          '# Linux (bash)',
          'echo \'export OPENCODE_API_KEY="<your-key>"\' >> ~/.bashrc',
          'source ~/.bashrc',
        ].join('\n'),
      },
      {
        title: '进入项目并打开 workspace',
        body: '先进入项目目录；Ctrl+b d 脱离，再次运行接回。',
        code: 'cd ~/src/my-project && golder workspace',
        copy: true,
      },
    ] as HeroStep[],
    starOffer: {
      repoLink: '给 Golder 点个 GitHub Star',
      emailPrompt: '，把截图发到',
      reply: '。收到后，我会通过邮件免费赠送你一个可使用一个月的 OpenCode Go Key。',
      quotaNote: '赠送的 Key 使用共享额度，主要供支持者体验 OpenCode Go。个人开发不易，无法保证重度使用的体验，感谢理解。',
    },
    videoTitle: '终端工作区 — 浏览器与后端协作',
    videoCaption:
      '真实录制：agent 在同一工作区开发、验证后端并操作浏览器（3 分 31 秒，4 倍速）。',
  },
  highlights: {
    kicker: 'WHY GOLDER',
    title: '与其他 agent 不同的地方',
    sub: '原生多端、同屏工作区、Manager 模式与插件应用生态。',
    items: [
      { icon: 'box', title: 'TUI 工作区：agent、shell、浏览器同屏', body: 'golder workspace 一个面板里改代码、跑测试、操作浏览器；预设与 snapshot 把多 pane 上下文一次交给模型，命名会话各有独立 daemon。' },
      { icon: 'box', title: '桌面版和 Android App 按需使用', body: '同一个 Go Agent 核心驱动原生桌面 GUI、Android App 与终端；Android 通过 JNI 在手机上运行，并可构建、下载、安装 APK。' },
      { icon: 'box', title: 'Manager 模式', body: 'golder manager 让 Manager 会话评审 worker 证据、给建议、派发任务并跟踪进度；同一仓库单写租约，桌面 GUI 提供只读 Mgr 总览。' },
      { icon: 'globe', title: '应用插件生态', body: '第一方 golder-lark（飞书/Lark + Meegle）与 golder-docx；golder-extras 提供 Telegram、网易云音乐、哔哩哔哩、微博、雪球客户端，作为普通 MCP 接入。' },
      { icon: 'terminal', title: '桌面 Computer Use', body: 'GUI 直接观察并操作你选定的桌面窗口与浏览器，点击、输入前先获得授权。' },
      { icon: 'shield', title: '安全边界是默认值', body: '权限模式、审批、路径授权和 OS 沙箱约束每次调用；网络按次授权，凭据在到达模型前脱敏。' },
    ] as Feature[],
  },
  features: {
    kicker: 'DETAILS',
    title: '更多特色',
    sub: '这些细节让日常使用更顺手。',
    items: [
      { icon: 'box', title: 'Android 端到端', body: '在手机上运行共享 Agent；GitHub Actions 构建 APK，App 内直接 Install APK，还能通过 android_use 操作其他 App。' },
      { icon: 'terminal', title: '在 tuios / herdr 里是一等 agent', body: 'golder 在 tuios / herdr 的 rail 与 Inbox 上报状态和审批；golder host-compat install 写入 tuios 的 harness manifest。' },
      { icon: 'branch', title: '扩展不必改核心', body: '/extensions 管理 CLI 工具、MCP 服务、Skills 和旧 RPC 插件，全部走同一审批门。' },
      { icon: 'box', title: '命名工作区与脱离重连', body: 'golder workspace -s coding 从任何目录进入独立 daemon；Ctrl+b d 只断开客户端，daemon 与 pane 继续运行。' },
    ] as Feature[],
  },
  ecosystem: {
    kicker: 'ECOSYSTEM',
    title: '扩展与应用生态',
    sub: '第一方 helper 与 golder-extras 第三方应用都按普通 MCP/CLI 来源接入，来源显式信任，调用仍过同一审批门。',
    shotAlt: '四个 golder-extras 应用并排运行在同一个 golder workspace：X 推荐流、网易云音乐、雪球和哔哩哔哩',
    shotCaption: 'golder-extras 应用并排运行在同一个 golder workspace 里，作为普通 MCP 来源接入。',
    helpersTitle: '第一方 helper',
    helpers: [
      { name: 'golder-lark', desc: '飞书/Lark 文档、聊天、表格、Base 与 Meegle 项目需求/任务。', href: `${SITE.repo}/blob/master/extension/plugins/lark/README.md` },
      { name: 'golder-docx', desc: '工作区内读取、创建和编辑 .docx 文件。', href: `${SITE.repo}/blob/master/extension/plugins/docx/README.md` },
    ] as EcoItem[],
    extrasTitle: 'golder-extras 第三方应用',
    extrasNote: '每个程序本身都是完整终端应用（自带 daemon、TUI 与 MCP adapter），用 <app> connect 注册进 Golder；不随 Golder 发布，也不会自动安装。',
    extras: [
      { name: 'golder-bili', desc: '终端哔哩哔哩：热门、搜索、终端内播放。', href: `${SITE.extras}/tree/main/bilibili`, cmd: 'golder-bili connect' },
      { name: 'golder-netease', desc: '网易云音乐：我喜欢的音乐、漫游、搜索与播放队列。', href: `${SITE.extras}/tree/main/netease`, cmd: 'golder-netease connect' },
      { name: 'golder-telegram', desc: 'Telegram：聊天、联系人、搜索、媒体，发送需审批。', href: `${SITE.extras}/tree/main/telegram`, cmd: 'golder-telegram connect' },
      { name: 'golder-weibo', desc: '微博：首页推荐与热搜。', href: `${SITE.extras}/tree/main/weibo`, cmd: 'golder-weibo connect' },
      { name: 'golder-xueqiu', desc: '雪球：行情、信息流与扫码登录。', href: `${SITE.extras}/tree/main/xueqiu`, cmd: 'golder-xueqiu connect' },
    ] as EcoItem[],
    extrasLink: '打开 golder-extras 仓库',
    managerTitle: 'Manager 模式',
    managerBody: 'golder manager 打开 Manager 会话与 TUI：评审 worker 证据、给建议、派发任务、跟踪进度，并强制同一仓库只有一个写租约。worker 是 workspace 里的 agent pane；桌面 GUI 有只读 Mgr 快照。评审不是运行时审批，Manager 不会替你批准工具调用或合并。',
    managerCmd: 'golder manager',
    managerLink: '查看 Manager 设计文档',
    managerHref: `${SITE.repo}/blob/master/docs/golder-manager.md`,
  },
  architecture: {
    kicker: 'UNDER THE HOOD',
    title: '架构与演示',
    sub: '看清桌面、Android、终端、模型、工具和权限边界的关系。',
    alt: 'Golder 系统架构图：GUI、Android、终端与 CLI 连接 Agent 运行时、模型、工具、Android CI、Android App 控制和安全边界',
    tuiTitle: 'TUI 工作区',
    tuiAlt: 'Golder workspace 真实会话：agent、后端 shell 和浏览器并排工作',
    tuiCaption: 'agent、后端 shell 和浏览器在同一个终端工作区。',
    guiTitle: '桌面 GUI',
    guiAlt: 'Golder GUI：项目与会话导航、Agent 对话、审批和架构图预览',
    guiCaption: '项目、会话、Agent 对话、diff 与审批。',
    androidTitle: 'Android 主会话',
    androidBody: '同一套 Agent 核心在手机上通过 JNI 运行；构建结果可直接 Install APK。',
    androidAlt: 'Golder Android 主会话：Android 构建结果、Install APK 操作和上下文占用',
    androidCaption: 'Android 演示：GitHub Actions 构建成功、Install APK 和上下文占用。',
    caption: '架构概览为简化示意；具体权限和平台支持以实际工具及配置为准。',
    items: [
      { title: '01 / 选择入口', body: '原生 GUI、Android App、终端 TUI / REPL、CLI 和 workspace 使用同一个 Agent 核心；Android 通过 JNI 接入，workspace 的 daemon 与 agent pane 是独立进程。' },
      { title: '02 / Agent 循环', body: '运行时组装上下文、调用所选模型、执行工具并继续对话；会话、压缩与记忆帮助任务延续。' },
      { title: '03 / 能力与边界', body: '文件、Git、Shell、Web、MCP、Skills 和 Android 构建工具连接外部环境；适用调用先经权限、审批、路径授权和沙箱。' },
    ],
    link: '查看主仓库文档',
  },
  quickstart: {
    kicker: 'QUICKSTART',
    title: 'TUI 三步上手',
    sub: '终端优先；桌面版按需安装。',
    desktopTitle: '需要桌面版？',
    desktopBody: '选择你的电脑版本下载安装。打开项目，在设置中配置模型与凭证即可开始。',
    desktopAction: '下载桌面版',
    macNoticeTitle: 'macOS 首次打开提示',
    macNotice: '新版 macOS GUI 已使用 Developer ID 签名并经过 Apple 公证。首次打开时仍可能要求确认打开从互联网下载的应用。',
    macNoticeLink: '查看 macOS 安装说明',
    steps: [
      {
        title: '安装 CLI',
        body: 'macOS / Linux 推荐一键脚本（顺带安装 ripgrep，并在 Linux 上检查 bubblewrap），也可以用 Homebrew；Windows 从 Releases 下载 .zip 或直接用桌面版。',
        codes: [SITE.installCmd, 'brew install getan/tap/golder'],
        codeJoin: 'or',
      },
      {
        title: '配置凭证',
        body: '默认网关 OpenCode 只需一个 API Key；也可以指向任意 OpenAI 兼容端点或本地 Ollama。',
        codes: ['export OPENCODE_API_KEY=...'],
      },
      {
        title: '在终端打开工作区',
        body: 'golder workspace 打开 default：第一格是 agent，Ctrl+b c 开 shell，浏览器由 agent 按需打开；Ctrl+b d 只断开客户端，daemon 继续运行。golder workspace -s coding 进入另一套命名会话。已有 tuios / herdr / tmux 时，直接在它的 pane 里跑 golder。',
        codes: [
          'golder workspace',
          'golder workspace -s coding   # 另一套命名会话',
          'golder   # 已有复用器时：单个 agent',
        ],
      },
    ] as Step[],
  },
  faq: {
    kicker: 'FAQ',
    title: '常见问题',
    sub: '还有别的问题？到 GitHub 提 issue。',
    items: [
      {
        q: 'macOS GUI 经过签名和公证了吗？',
        a: '新版已使用 Developer ID 签名并经过 Apple 公证；首次打开仍可能要求确认打开下载的应用。系统权限按需授权，请只从官方 Releases 下载。',
      },
      {
        q: '需要 Node 或别的运行时吗？',
        a: '运行 Golder 不需要 Node 或 Python；从源码构建需要 Go，浏览器功能可使用本机 Chrome 或 Chromium。',
      },
      {
        q: '我的代码会被上传到哪里？',
        a: '对话与任务上下文会发给你配置的模型服务；浏览器、网络工具或 MCP 扩展也可能访问对应服务。会话、记忆与凭据保存在本地。',
      },
      {
        q: '支持哪些模型？',
        a: '内置 19 个会话网关，另有审批用的决策模型 typesafe。用 /provider 随时换网关，/resume 继续同一份上下文，也可以指向本地 Ollama。',
      },
      {
        q: '安全吗？它会乱改我的文件吗？',
        a: '四档权限模式、逐调用审批、路径授权和 OS 沙箱（网络按次授权）约束每次调用；凭据在到达模型前脱敏，凭据路径永不可授权。',
      },
      {
        q: '国内网络能用吗？',
        a: '支持按 provider 配代理，国内模型直连；Chromium pane 也可用 /proxy browser on 走同一代理。本站是 Cloudflare 免费子域，个别网络可能打不开，仓库与 Releases 始终可用。',
      },
      {
        q: 'Android 上怎么登录 GitHub？',
        a: '设置 → GitHub 默认用 GitHub 登录（github.com/login/device 输入设备码）；也可以切到 Fine-grained PAT 做最小权限授权。',
      },
      {
        q: '怎么更新？',
        a: '运行 golder update，或重跑安装脚本。',
      },
    ] as FaqItem[],
  },
  footer: {
    license: 'MIT License',
    tagline: '用 Go 编写的开源 AI 编码助手。',
    siteSource: '本站源码',
    mainRepo: '主仓库',
    extras: '插件生态',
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
    title: 'golder — a terminal-first open-source AI coding agent',
    description:
      'An open-source AI coding agent in Go. Start with the agent/shell/browser terminal workspace, then use the desktop app when you need it; Manager mode and the golder-extras ecosystem are also built in.',
  },
  nav: {
    quickstart: 'Quickstart',
    highlights: 'Highlights',
    ecosystem: 'Ecosystem',
    features: 'Features',
    demo: 'Demo',
    architecture: 'Architecture',
    faq: 'FAQ',
    download: 'Download',
    github: 'GitHub',
    switch: '简体中文',
  },
  hero: {
    eyebrow: 'golder-cli.pages.dev · Go · MIT',
    title: 'Start with golder in four steps',
    lead:
      'An open-source AI coding agent in Go. Start with the agent / shell / browser TUI workspace, then use the desktop app when you need it.',
    ctaPrimary: 'Full install guide',
    ctaSecondary: 'Source on GitHub',
    ctaDesktop: 'Download desktop app',
    ctaAndroid: 'Download Android APK',
    quickSteps: [
      {
        title: 'Install Ghostty',
        body: 'Ghostty is a terminal; official builds for macOS and Linux, with Homebrew on macOS.',
        href: 'https://ghostty.org/download/',
        linkLabel: 'ghostty.org/download',
      },
      {
        title: 'Install golder',
        body: 'Open Ghostty and run this install command in its terminal.',
        code: SITE.installCmd,
        copy: true,
      },
      {
        title: 'Configure a model key',
        body: 'OpenCode Go is the default gateway; use ~/.zshrc on macOS or ~/.bashrc on Linux. For DashScope, set DASHSCOPE_API_KEY and add provider=dashscope, model=qwen3.7-plus to ~/.golder/config.toml.',
        code: [
          '# macOS (zsh)',
          'echo \'export OPENCODE_API_KEY="<your-key>"\' >> ~/.zshrc',
          'source ~/.zshrc',
          '# Linux (bash)',
          'echo \'export OPENCODE_API_KEY="<your-key>"\' >> ~/.bashrc',
          'source ~/.bashrc',
        ].join('\n'),
      },
      {
        title: 'Open your project in the workspace',
        body: 'Change into the project first; Ctrl+b d detaches, run it again to reattach.',
        code: 'cd ~/src/my-project && golder workspace',
        copy: true,
      },
    ] as HeroStep[],
    starOffer: {
      repoLink: 'Star Golder on GitHub',
      emailPrompt: ' and email a screenshot showing your star to ',
      reply: '. I’ll reply with a free OpenCode Go key you can use for one month.',
      quotaNote: 'The keys draw from a shared quota and are mainly for supporters to try OpenCode Go. As a solo developer, I can’t guarantee a smooth experience for heavy users. Thanks for understanding.',
    },
    videoTitle: 'Terminal workspace — browser and backend together',
    videoCaption:
      'A real session: the agent develops and checks a backend while using the browser in the same workspace (3:31, 4× speed).',
  },
  highlights: {
    kicker: 'WHY GOLDER',
    title: 'What sets golder apart',
    sub: 'Native surfaces, one-panel workspace, Manager mode and an app ecosystem.',
    items: [
      { icon: 'box', title: 'TUI workspace: agent, shell and browser in one panel', body: 'golder workspace patches code, runs tests and drives the browser together; presets and snapshot hand the model every pane’s context at once, and named sessions get their own daemon.' },
      { icon: 'box', title: 'Desktop and Android when you want them', body: 'One Go Agent core drives the native desktop GUI, Android app and terminal; Android runs the shared Agent over JNI and can build, download and install APKs.' },
      { icon: 'box', title: 'Manager mode', body: 'golder manager reviews worker evidence, advises, assigns tasks and tracks progress; one write lease per repository, with a read-only Mgr overview in the desktop GUI.' },
      { icon: 'globe', title: 'App and plug-in ecosystem', body: 'First-party golder-lark (Feishu/Lark + Meegle) and golder-docx; golder-extras adds Telegram, NetEase Cloud Music, Bilibili, Weibo and Xueqiu clients as ordinary MCP sources.' },
      { icon: 'terminal', title: 'Desktop Computer Use', body: 'The GUI observes and operates a user-selected desktop window and the browser, asking before clicks and typing.' },
      { icon: 'shield', title: 'A real security boundary by default', body: 'Permission modes, approvals, path grants and OS sandboxing govern each call; network is per-call and secrets are redacted before reaching the model.' },
    ] as Feature[],
  },
  features: {
    kicker: 'DETAILS',
    title: 'More features',
    sub: 'The details that make everyday use smoother.',
    items: [
      { icon: 'box', title: 'Android end to end', body: 'Run the shared Agent on the phone; GitHub Actions builds APKs, the app installs them directly, and android_use operates other Android apps.' },
      { icon: 'terminal', title: 'A first-class agent in tuios / herdr', body: 'golder reports state and approvals to the tuios / herdr rail and Inbox; golder host-compat install writes the tuios harness manifest.' },
      { icon: 'branch', title: 'Extend without touching the core', body: '/extensions manages CLI tools, MCP services, Skills and legacy RPC plugins, all through the same approval gate.' },
      { icon: 'box', title: 'Named workspaces and detach', body: 'golder workspace -s coding enters an independent daemon from any directory; Ctrl+b d detaches the client while the daemon and its panes keep running.' },
    ] as Feature[],
  },
  ecosystem: {
    kicker: 'ECOSYSTEM',
    title: 'Extensions and app ecosystem',
    sub: 'First-party helpers and golder-extras apps register as ordinary MCP/CLI sources; sources are explicitly trusted and calls pass the same approval gate.',
    shotAlt: 'Four golder-extras apps side by side in one golder workspace: X feed, NetEase Cloud Music, Xueqiu and Bilibili',
    shotCaption: 'golder-extras apps running side by side in one golder workspace as ordinary MCP sources.',
    helpersTitle: 'First-party helpers',
    helpers: [
      { name: 'golder-lark', desc: 'Feishu/Lark documents, chats, Sheets, Base and Meegle project requirements/tasks.', href: `${SITE.repo}/blob/master/extension/plugins/lark/README.md` },
      { name: 'golder-docx', desc: 'Read, create and edit .docx files inside the workspace.', href: `${SITE.repo}/blob/master/extension/plugins/docx/README.md` },
    ] as EcoItem[],
    extrasTitle: 'golder-extras third-party apps',
    extrasNote: 'Each app is a complete terminal application first (daemon, TUI and MCP adapter); `<app> connect` registers it with Golder. Nothing ships with Golder or is installed automatically.',
    extras: [
      { name: 'golder-bili', desc: 'Terminal Bilibili: popular feed, search and in-terminal playback.', href: `${SITE.extras}/tree/main/bilibili`, cmd: 'golder-bili connect' },
      { name: 'golder-netease', desc: 'NetEase Cloud Music: liked songs, FM/漫游, search and play queue.', href: `${SITE.extras}/tree/main/netease`, cmd: 'golder-netease connect' },
      { name: 'golder-telegram', desc: 'Telegram: chats, contacts, search, media, approval-gated sending.', href: `${SITE.extras}/tree/main/telegram`, cmd: 'golder-telegram connect' },
      { name: 'golder-weibo', desc: 'Weibo: home feed and hot search.', href: `${SITE.extras}/tree/main/weibo`, cmd: 'golder-weibo connect' },
      { name: 'golder-xueqiu', desc: 'Xueqiu: quotes, feed and QR login.', href: `${SITE.extras}/tree/main/xueqiu`, cmd: 'golder-xueqiu connect' },
    ] as EcoItem[],
    extrasLink: 'Open the golder-extras repository',
    managerTitle: 'Manager mode',
    managerBody: 'golder manager opens a Manager session and TUI: it reviews worker evidence, advises, assigns tasks, tracks progress and enforces one write lease per repository. Workers are agent panes in the workspace; the desktop GUI has a read-only Mgr snapshot. Reviews are not runtime approvals: Manager never approves tool calls or merges for you.',
    managerCmd: 'golder manager',
    managerLink: 'Read the Manager design',
    managerHref: `${SITE.repo}/blob/master/docs/golder-manager.md`,
  },
  architecture: {
    kicker: 'UNDER THE HOOD',
    title: 'Architecture and demo',
    sub: 'How the desktop, Android, terminal, models, tools and permission boundaries fit together.',
    alt: 'Golder architecture diagram: GUI, Android, terminal and CLI connect to the Agent runtime, models, tools, Android CI, Android app control and security boundaries',
    tuiTitle: 'TUI workspace',
    tuiAlt: 'A real golder workspace session with the agent, a backend shell and a browser side by side',
    tuiCaption: 'The agent, a backend shell and a browser in one terminal workspace.',
    guiTitle: 'Desktop GUI',
    guiAlt: 'Golder GUI with project and session navigation, Agent conversation, approvals and an architecture preview',
    guiCaption: 'Projects, sessions, Agent conversation, diffs and approvals.',
    androidTitle: 'Android main session',
    androidBody: 'The same Agent core runs on the phone over JNI; a build result installs directly as an APK.',
    androidAlt: 'Golder Android main session showing an Android build result, the Install APK action and context usage',
    androidCaption: 'Android demo: a successful GitHub Actions build, the Install APK action and context usage.',
    caption: 'Diagram labels are in Chinese. This overview is simplified; actual permissions and platform support depend on the tool and configuration.',
    items: [
      { title: '01 / Choose an interface', body: 'The native GUI, Android app, TUI / REPL, CLI and workspace use the shared Agent core; Android connects over JNI, while a workspace daemon and its agent panes are separate processes.' },
      { title: '02 / The Agent loop', body: 'The runtime assembles context, calls the selected model, executes tools and continues the conversation. Sessions, compaction and memory help work continue.' },
      { title: '03 / Capabilities and boundaries', body: 'Files, Git, shell, web, MCP, Skills and Android build tools connect local and external resources; applicable calls pass through permissions, approvals, path grants and sandboxing.' },
    ],
    link: 'Read the project documentation',
  },
  quickstart: {
    kicker: 'QUICKSTART',
    title: 'Start in the TUI',
    sub: 'Terminal first; add the desktop app when you want it.',
    desktopTitle: 'Need the desktop app?',
    desktopBody: 'Choose the download for your computer. Open a project and configure a model and credential in Settings to start.',
    desktopAction: 'Download desktop app',
    macNoticeTitle: 'Opening the app on macOS',
    macNotice: 'Recent macOS GUI packages are Developer ID signed and Apple-notarized. The first launch may still ask you to confirm opening an internet download.',
    macNoticeLink: 'Read macOS installation details',
    steps: [
      {
        title: 'Install the CLI',
        body: 'The one-line script is recommended on macOS and Linux (installs ripgrep and checks bubblewrap on Linux); Homebrew works too. On Windows, download the CLI .zip from Releases or use the desktop package.',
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
        body: 'golder workspace opens the global default: the agent in the first pane, Ctrl+b c for a shell, and the agent opens the browser itself when needed. Ctrl+b d detaches; the daemon keeps running. golder workspace -s coding enters another named session from any directory. Already in tuios / herdr / tmux? Run golder in its pane instead.',
        codes: [
          'golder workspace',
          'golder workspace -s coding   # another named session',
          'golder   # already in a multiplexer: single agent',
        ],
      },
    ] as Step[],
  },
  faq: {
    kicker: 'FAQ',
    title: 'FAQ',
    sub: 'Something else on your mind? Open an issue on GitHub.',
    items: [
      {
        q: 'Is the macOS GUI signed and notarized?',
        a: 'Recent macOS GUI releases are Developer ID signed and Apple-notarized; the first launch may still ask you to confirm an internet download. System permissions are granted on demand. Download only from official Releases.',
      },
      {
        q: 'Does it need Node or any runtime?',
        a: 'Running Golder does not require Node or Python. Building from source requires Go, and browser features can use a locally installed Chrome or Chromium.',
      },
      {
        q: 'Where does my code go?',
        a: 'Conversations and task context are sent to your configured model service; browser, web and MCP tools may also reach their services. Sessions, memory and credentials stay local.',
      },
      {
        q: 'Which models are supported?',
        a: '19 built-in conversation gateways plus the typesafe decision model for reviews. Switch with /provider and keep going with /resume, or point it at a local Ollama.',
      },
      {
        q: 'Is it safe? Will it edit my files behind my back?',
        a: 'Four permission modes, per-call approvals, path grants and OS sandboxing (network granted per call) govern each call; secrets are redacted before reaching the model and credential paths are never grantable.',
      },
      {
        q: 'Does the site work from mainland China?',
        a: 'golder supports per-provider proxies and connects directly to domestic models; Chromium panes can share the same proxy with /proxy browser on. This free Cloudflare subdomain may be unreachable on some networks — the repo and Releases are always the fallback.',
      },
      {
        q: 'How do I sign in to GitHub on Android?',
        a: 'Settings → GitHub defaults to GitHub login (open github.com/login/device and enter the code); switch to a Fine-grained PAT for least privilege.',
      },
      {
        q: 'How do I update?',
        a: 'Run golder update, or re-run the install script.',
      },
    ] as FaqItem[],
  },
  footer: {
    license: 'MIT License',
    tagline: 'An open-source AI coding agent in Go.',
    siteSource: 'Site source',
    mainRepo: 'Main repo',
    extras: 'Ecosystem',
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
