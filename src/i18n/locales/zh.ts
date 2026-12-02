import type { Dict } from "../en";

export const zh: Dict = {
  nav: {
    features: "功能",
    skillTree: "技能树",
    progress: "进度",
    faq: "常见问题",
    getTheApp: "获取应用",
    downloadTheApp: "下载应用",
    lightMode: "浅色模式",
    darkMode: "深色模式",
    language: "语言",
    back: "返回",
    openMenu: "打开菜单",
    closeMenu: "关闭菜单",
  },
  moves: {
    pullUp: "引体向上",
    muscleUp: "双力臂",
    frontLever: "前水平",
    pistolSquat: "手枪深蹲",
    handstand: "倒立",
    dragonFlag: "龙旗",
    plancheLean: "俄挺前倾",
    lSit: "L支撑",
    nordicCurl: "北欧弯举",
    archerPushUp: "弓箭手俯卧撑",
    humanFlag: "人体旗帜",
    hollowBody: "空心支撑",
    pushUp: "俯卧撑",
    pikePushUp: "派克俯卧撑",
    hollowBodyHold: "空心支撑保持",
    dip: "臂屈伸",
  },
  hero: {
    badge: "街头健身训练日志",
    titleLine1: "每一次重复，都有记录。",
    titleLine2: "每一项技能，终将解锁。",
    body: "Calistify 把自重训练变成一份看得懂的记录。一分钟内完成一次训练打卡，看着个人纪录自己被打破，再沿着技能树从第一个引体向上一路推进到前水平。",
    ctaPrimary: "获取应用",
    ctaSecondary: "查看技能树",
    fact1: "120+ 动作",
    fact2: "自动记录个人纪录",
    fact3: "24 项技能树",
    today: "今天",
    sessionName: "推力 + 核心",
    inProgress: "进行中",
    duration: "时长",
    minutesShort: "分钟",
    records: "纪录",
    prsCount: "3 项个人纪录",
    streak: "连续打卡",
    daysCount: "天",
    pullUpPr: "引体向上纪录",
    repsShort: "次",
  },
  features: {
    eyebrow: "功能",
    title: "为街头健身者真正的训练方式而打造",
    description:
      "没有杠铃，数字就很容易丢失。Calistify 把每一次重复、每一次保持和每一阶段进阶都放在同一个地方。",
    items: [
      {
        title: "60 秒记录一次训练",
        body: "选动作、点组数，完成。次数、保持时间和附加重量在同一行——不用表格，不用猜。",
      },
      {
        title: "纪录自动更新",
        body: "每次保存即刻计分。当某个数字超过你的最佳成绩，Calistify 会盖上个人纪录标记，并保留旧值以便查看差值。",
      },
      {
        title: "是技能树，不是清单",
        body: "五条路线、二十四项技能，每项都有真实标准。标记你正在训练的内容，看着这棵树逐渐填满。",
      },
      {
        title: "看得懂的进度",
        body: "周训练量、连续打卡和每个动作的最佳成绩都在一块安静的面板上——信号足够你调整下一个周期。",
      },
      {
        title: "为单杠而做，不为办公桌",
        body: "大尺寸点击区域、单手输入，以及能扛住靠着水瓶立起来的手机的布局。",
      },
      {
        title: "你的日志只属于你",
        body: "没有信息流，没有粉丝，没有攀比游戏。只有你的训练历史，存在你的账号里，随时翻阅。",
      },
    ],
    steps: [
      {
        title: "记录训练",
        body: "日期、动作、组数。Calistify 让界面靠边站，训练在你 cool down 之前就已记录完成。",
      },
      {
        title: "看数字",
        body: "训练量、连续打卡和个人纪录在保存时即时重算。你永远知道这个周期有没有效果。",
      },
      {
        title: "解锁技能",
        body: "当标准达成，把节点标记为已掌握，进阶的下一层就在你面前展开。",
      },
    ],
  },
  skills: {
    eyebrow: "技能树",
    title: "五条路线，从第一个动作到完整技能",
    description:
      "每条路线都是你可以实际检验的标准阶梯。训练眼前的节点——Calistify 会记住整棵树的状态。",
    progression: (name: string) => `${name}进阶路线`,
    tierLadder: (n: number) => `${n} 级阶梯`,
    mastered: "已掌握",
    inTraining: "训练中",
    locked: "未解锁",
    tracks: {
      push: {
        name: "推力",
        description: "从地面直到完整俄挺。",
        skills: {
          pushup: { name: "俯卧撑", cue: "3 × 20 次标准动作" },
          "diamond-pushup": { name: "钻石俯卧撑", cue: "3 × 15 次以肱三头肌主导" },
          "archer-pushup": { name: "弓箭手俯卧撑", cue: "3 × 8 次每侧" },
          "pseudo-planche": { name: "伪俄挺俯卧撑", cue: "身体前倾，髋部抬高" },
          planche: { name: "完整俄挺", cue: "身体笔直，悬空" },
        },
      },
      pull: {
        name: "拉力",
        description: "杠上动作直到前水平。",
        skills: {
          "dead-hang": { name: "被动悬挂", cue: "60 秒被动 → 主动" },
          pullup: { name: "引体向上", cue: "3 × 10 次严格动作" },
          "chest-to-bar": { name: "胸触杠引体", cue: "爆发拉至胸骨" },
          "muscle-up": { name: "双力臂", cue: "不用摆动完成过渡" },
          "front-lever": { name: "前水平", cue: "身体水平，手臂锁死" },
        },
      },
      handstand: {
        name: "倒立",
        description: "先平衡，再推起。",
        skills: {
          "wall-plank": { name: "靠墙平板支撑", cue: "肩膀叠放对齐" },
          "wall-handstand": { name: "靠墙倒立", cue: "胸口贴墙，30 秒" },
          "heel-pull": { name: "脚跟离墙", cue: "找到平衡点" },
          "free-handstand": { name: "自由倒立", cue: "20 秒无辅助保持" },
          hspu: { name: "倒立撑", cue: "靠墙全程幅度" },
        },
      },
      core: {
        name: "核心",
        description: "支撑每一项技能的空心姿势。",
        skills: {
          "hollow-body": { name: "空心支撑", cue: "30 秒，背部贴平" },
          "l-sit": { name: "L支撑", cue: "20 秒离杠" },
          "leg-raise": { name: "悬垂举腿", cue: "脚尖触杠，控制下落" },
          "dragon-flag": { name: "龙旗", cue: "8 次慢速离心" },
          "v-sit": { name: "V支撑", cue: "双脚高于头部" },
        },
      },
      legs: {
        name: "腿部",
        description: "单腿力量与落地控制。",
        skills: {
          squat: { name: "深蹲", cue: "3 × 30 次节奏训练" },
          "split-squat": { name: "保加利亚分腿蹲", cue: "3 × 12 次每条腿" },
          "shrimp-squat": { name: "虾式深蹲", cue: "3 × 8 次每条腿" },
          "pistol-squat": { name: "手枪深蹲", cue: "3 × 5 次每侧" },
          "nordic-curl": { name: "北欧弯举", cue: "5 次严格动作，全程幅度" },
        },
      },
    },
  },
  progress: {
    eyebrow: "进度",
    title: "看得见的力量累积",
    description:
      "Calistify 在你保存的那一刻就为每个动作计分，然后把训练汇总成周训练量、连续打卡和每个动作的最佳成绩。",
    stats: [
      { label: "周训练量", suffix: "次" },
      { label: "当前连续天数", suffix: "天" },
      { label: "已记录训练", suffix: "总计" },
    ],
    chartTitle: "周训练量",
    chartSubtitle: "最近 12 周的计分总次数",
    units: { reps: "次", sec: "秒", perLeg: "每条腿" },
    when: { thisWeek: "本周", lastWeek: "上周", twoWeeksAgo: "2 周前" },
  },
  manifesto: {
    eyebrow: "方法",
    title: "重力是你唯一需要的器械。",
    subtitle:
      "其余的都是记录工作——而那部分应该用不了一分钟。",
    body: "街头健身回报的是以月计的耐心，而不是以分钟计的急躁。Calistify 存在的意义，就是让测量永远不挡训练的路：把这一组写下来，看着数字动起来，然后继续。",
    principles: [
      {
        title: "循序渐进，而非随兴",
        body: "同一个动作，每周难一点。Calistify 帮你留住这条线，让你永远不必凭记忆重来。",
      },
      {
        title: "要标准，不要感觉",
        body: "一项技能要么掌握，要么没有。树上的每个节点都带着一个你随时可以检验的数字。",
      },
      {
        title: "坚持会复利",
        body: "一次训练是数据，二十次是趋势。连续打卡和训练量曲线存在的意义，是让你保持诚实。",
      },
    ],
  },
  compare: {
    eyebrow: "为什么选 Calistify",
    title: "笔记本负责记住，Calistify 负责计算。",
    description:
      "纸确实是记录的好地方。只是它没法告诉你某个数字何时是个人纪录——也没法告诉你过去八周到底加起来是多少。",
    notebookTitle: "普通笔记本",
    calistifyTitle: "Calistify",
    notebookItems: [
      "只有你记得昨天的数字，个人纪录才算数",
      "训练量和趋势无处存放",
      "技能标准都留在脑子里",
      "找上个月的训练记录得一页页翻",
      "你跳过一周，没有任何东西会注意到",
    ],
    calistifyItems: [
      "每组都自动与你保存的最佳成绩比对计分",
      "记录的同时自动计算周训练量和连续打卡",
      "24 项你可以实际检验的技能标准",
      "全部历史，滚动即达",
      "即使你不够诚实，记录依然诚实",
    ],
  },
  anywhere: {
    eyebrow: "随时随地",
    title: "为单杠、吊环和客厅地板而打造",
    description:
      "街头健身不需要健身房。无论你在什么表面上训练，Calistify 都会为你计分——唯一的器械就是你自己。",
    places: [
      {
        title: "在公园",
        copy: "单杠、吊环和双杠。刚下杠的那一刻，把引体向上、臂屈伸和双力臂尝试记录下来。",
      },
      {
        title: "在家",
        copy: "一张垫子和两米地板。俯卧撑阶梯、空心支撑和手枪深蹲同样计入。",
      },
      {
        title: "在旅途",
        copy: "酒店房间、海滩、山间小屋——自重标准随你同行，连续打卡也一直在数。",
      },
    ],
  },
  faq: {
    title: "问题，逐一解答",
    items: [
      {
        q: "我需要器械吗？",
        a: "不需要。Calistify 里每个动作都按自重计分——次数、保持时间，或者穿负重背心/腰带时可选的附加重量。一根引体杠和一对吊环能打开整棵树，但只用地板也足够撑过第一个月。",
      },
      {
        q: "自动个人纪录检测是如何工作的？",
        a: "每个动作都有一种计分方式：次数、保持秒数或附加负荷。当你保存训练时，Calistify 会取出每个动作的最佳一组，与你已保存的最佳成绩比较，打破纪录时自动晋升——并保留旧值，让你看到差值。",
      },
      {
        q: "什么算解锁一项技能？",
        a: "由你来定。树上每项技能都带着一个具体标准——一个次数、一段保持时间或一次干净的技术测试——达标时，你把节点从训练中移到已掌握。没有任何东西会替你颁发，这正是意义所在。",
      },
      {
        q: "我可以跟着教练或计划训练吗？",
        a: "可以。训练记录是自由格式的：给这一天命名，加上别人给你的动作，如实记录你做了什么。Calistify 只汇报结果，不试图规定输入。",
      },
      {
        q: "有信息流或社交功能吗？",
        a: "没有信息流，没有粉丝，没有排行榜。Calistify 是一本日志——比较的对象始终是你自己的历史。",
      },
    ],
  },
  footer: {
    badge: "现已上线",
    title: "今天就开始你的第一次训练",
    body: "下载它，一分钟内建好你的日志，然后让个人纪录自己叠起来。",
    downloadCta: "下载应用",
    guideCta: "查看用户指南",
    tagline:
      "一本会算分的街头健身训练日志。记录训练、追踪个人纪录、解锁技能。",
    product: "产品",
    resources: "资源",
    legal: "法律",
    userGuide: "用户指南",
    getTheApp: "获取应用",
    terms: "服务条款",
    privacy: "隐私政策",
    rights: "保留所有权利。",
    copyright: (year: number) => `© ${year} Calistify。`,
  },
  seo: {
    home: {
      title: "Calistify — 自重训练记录",
      description:
        "Calistify 是自重训练记录应用：不到一分钟记下一次训练，个人纪录自动更新，并沿 24 项技能树逐步进阶。",
    },
    guide: {
      title: "Calistify 帮助中心 — 使用指南",
      description:
        "如何记录训练、读懂自动个人纪录、使用技能树，以及解决 Calistify 的常见问题。",
    },
    terms: {
      title: "服务条款 — Calistify",
      description:
        "使用 Calistify 时适用的条款：应用是什么、账户、健康与安全、可接受的使用方式以及变更。",
    },
    privacy: {
      title: "隐私政策 — Calistify",
      description:
        "Calistify 收集什么、训练数据如何使用、由谁处理，以及如何导出或删除你的数据。",
    },
  },
  help: {
    label: "帮助中心",
    title: "我们能帮你什么？",
    subtitle: "关于记录训练、个人纪录、技能树和你的数据的简短实用解答。",
    search: "搜索指南",
    searchEmpty: "没有文章符合该搜索。",
    topics: "按主题浏览",
    allArticles: "全部文章",
    articles: (n: number) => `${n} 篇文章`,
    minutes: (n: number) => `阅读约 ${n} 分钟`,
    onThisPage: "本页内容",
    helpful: "这个页面有帮助吗？",
    yes: "有帮助",
    no: "没有",
    thanks: "谢谢，已记录。",
    related: "相关文章",
    previous: "上一篇",
    next: "下一篇",
    openTopics: "浏览主题",
    menu: "主题",
    closeTopics: "收起主题",
    feedback: {
      yesTitle: "太好了！哪里对你最有用？",
      noTitle: "抱歉——哪里卡住了？",
      yesOptions: [
        "指南符合我的预期",
        "很容易找到需要的信息",
        "很容易理解产品和功能",
        "文档是最新的",
      ],
      noOptions: [
        "这里没有我要的答案",
        "很难找",
        "步骤不管用",
        "缺少内容或已过时",
      ],
      comment: "（可选）愿意多说一点你的体验吗？",
      cancel: "取消",
      submit: "提交反馈",
      thanksTitle: "感谢你的反馈！",
      thanksBody: "它帮助我们把指南做得更有用。",
    },
  },
  site: {
    backToSite: "返回站点",
    lastUpdated: "最后更新",
  },
};
