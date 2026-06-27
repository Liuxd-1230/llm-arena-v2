export interface RubricCriterion {
  name: string;
  maxScore: number;
  description: string;
  checkpoints: string[];
}

export interface QuestionRubric {
  questionName: string;
  criteria: RubricCriterion[];
  totalMax: number;
}

export const DIAMOND_RUBRICS: Record<string, QuestionRubric> = {
  // === 前端代码 ===
  "设计系统主页": {
    questionName: "设计系统主页",
    totalMax: 100,
    criteria: [
      {
        name: "组件完整性",
        maxScore: 25,
        description: "必须包含 Button/Input/Card/Badge 组件，每种至少 2 个状态",
        checkpoints: [
          "Button 组件存在且有 hover/disabled 状态",
          "Input 组件存在且有 focus/error 状态",
          "Card 组件存在",
          "Badge 组件存在",
        ],
      },
      {
        name: "设计系统规范",
        maxScore: 25,
        description: "必须展示色彩/字体/spacing/radius/shadow tokens",
        checkpoints: [
          "色彩规范展示区存在",
          "字体规范展示区存在",
          "spacing/radius/shadow tokens 展示",
          "使用 CSS variables 定义 token 系统",
        ],
      },
      {
        name: "主题切换",
        maxScore: 20,
        description: "必须实现 light/dark theme 切换",
        checkpoints: [
          "亮色主题可用",
          "暗色主题可用",
          "切换时 UI 正确更新",
        ],
      },
      {
        name: "布局与导航",
        maxScore: 15,
        description: "固定侧边导航 + 顶部工具栏",
        checkpoints: [
          "固定侧边导航存在",
          "顶部工具栏存在",
          "代码示例区存在",
        ],
      },
      {
        name: "代码质量",
        maxScore: 15,
        description: "单文件 HTML/CSS/JS，无外部库",
        checkpoints: [
          "输出为单文件",
          "未使用外部 UI 库",
          "CSS variables 使用正确",
        ],
      },
    ],
  },

  "交互式数据看板": {
    questionName: "交互式数据看板",
    totalMax: 100,
    criteria: [
      {
        name: "布局完整性",
        maxScore: 25,
        description: "必须包含筛选栏、KPI 卡片、图表区、数据表格",
        checkpoints: [
          "顶部筛选栏（日期/类型/状态）存在",
          "左侧 KPI 卡片区存在",
          "右侧图表区存在",
          "底部数据表格存在",
        ],
      },
      {
        name: "图表实现",
        maxScore: 25,
        description: "纯 CSS 柱状图和折线图",
        checkpoints: [
          "纯 CSS 柱状图实现",
          "纯 CSS 折线图实现",
          "图表 hover 显示 tooltip",
        ],
      },
      {
        name: "交互功能",
        maxScore: 25,
        description: "筛选、排序、hover 效果",
        checkpoints: [
          "日期筛选后 KPI 和图表变化",
          "类型筛选后表格行显示/隐藏",
          "表头点击可排序",
          "表格行 hover 高亮",
        ],
      },
      {
        name: "响应式",
        maxScore: 15,
        description: "移动端 768px 以下重排单列",
        checkpoints: [
          "移动端布局正确",
          "768px 断点生效",
        ],
      },
      {
        name: "代码质量",
        maxScore: 10,
        description: "单文件，无外部库",
        checkpoints: [
          "输出为单文件",
          "未使用外部图表库",
        ],
      },
    ],
  },

  "Awwwards创意主页": {
    questionName: "Awwwards创意主页",
    totalMax: 100,
    criteria: [
      {
        name: "视觉冲击力",
        maxScore: 30,
        description: "整体视觉必须达到 Awwwards 级别",
        checkpoints: [
          "自定义 cursor 效果",
          "高级排版（非默认字体搭配）",
          "色彩搭配协调且有创意",
          "整体视觉叙事连贯",
        ],
      },
      {
        name: "动效实现",
        maxScore: 25,
        description: "必须包含多种高级动效",
        checkpoints: [
          "视差滚动效果",
          "文字 mask reveal 动画",
          "页面加载动画",
          "磁性按钮 hover 效果",
        ],
      },
      {
        name: "布局创意",
        maxScore: 20,
        description: "非标准布局",
        checkpoints: [
          "不对称 grid 布局",
          "布局服务于视觉叙事",
        ],
      },
      {
        name: "技术约束",
        maxScore: 15,
        description: "纯 CSS+JS，无外部库",
        checkpoints: [
          "只用 CSS+vanilla JS",
          "未使用任何外部库",
          "输出单文件",
        ],
      },
      {
        name: "代码质量",
        maxScore: 10,
        description: "代码可读性",
        checkpoints: [
          "代码结构清晰",
          "动效服务于视觉叙事而非炫技",
        ],
      },
    ],
  },

  // === 知识问答 ===
  "量子容错比较": {
    questionName: "量子容错比较",
    totalMax: 100,
    criteria: [
      {
        name: "Shor 码解释",
        maxScore: 20,
        description: "解释 Shor 码如何把一个逻辑比特编码为多个物理比特",
        checkpoints: [
          "提到 9 量子比特编码",
          "解释 bit-flip 和 phase-flip 纠错的组合",
          "说明级联纠错的思想",
        ],
      },
      {
        name: "Surface Code 解释",
        maxScore: 20,
        description: "解释稳定子测量与局域错误检测",
        checkpoints: [
          "提到稳定子（stabilizer）的概念",
          "解释 syndrome 测量",
          "说明局域错误检测的优势",
        ],
      },
      {
        name: "拓扑量子计算",
        maxScore: 20,
        description: "解释任意子与拓扑简并空间",
        checkpoints: [
          "提到任意子（anyon）概念",
          "解释拓扑简并空间",
          "说明编织（braiding）操作",
        ],
      },
      {
        name: "对比分析",
        maxScore: 25,
        description: "比较工程容错与天然鲁棒性",
        checkpoints: [
          "对比 Surface Code 的工程容错与拓扑计算的天然鲁棒",
          "指出拓扑计算不受退相干影响说法的不准确性",
          "分析各自的优缺点",
        ],
      },
      {
        name: "准确性",
        maxScore: 15,
        description: "物理概念正确",
        checkpoints: [
          "无明显物理错误",
          "术语使用准确",
        ],
      },
    ],
  },

  // === 中文能力 ===
  "骈文创作": {
    questionName: "骈文创作",
    totalMax: 100,
    criteria: [
      {
        name: "骈文形式",
        maxScore: 30,
        description: "四六句式为主，对仗工整",
        checkpoints: [
          "以四六句式为主（四字+六字或六字+四字）",
          "对仗工整（词性、结构对称）",
          "句式整齐，非散文化",
        ],
      },
      {
        name: "用典",
        maxScore: 25,
        description: "用典精当，有出处",
        checkpoints: [
          "使用了至少 3 个典故",
          "典故出处正确",
          "典故与主题相关",
        ],
      },
      {
        name: "韵脚",
        maxScore: 15,
        description: "韵脚和谐",
        checkpoints: [
          "有明确的押韵 pattern",
          "韵脚使用正确",
        ],
      },
      {
        name: "主题表达",
        maxScore: 15,
        description: '紧扣”数字时代的古典精神”主题',
        checkpoints: [
          "内容涉及数字时代",
          "内容涉及古典精神",
          "两者融合而非割裂",
        ],
      },
      {
        name: "注释质量",
        maxScore: 15,
        description: "500 字注释解释用典出处和修辞手法",
        checkpoints: [
          "注释存在且达到 500 字",
          "解释了用典出处",
          "解释了修辞手法",
        ],
      },
    ],
  },

  // === 写作能力 ===
  "多视角叙事": {
    questionName: "多视角叙事",
    totalMax: 100,
    criteria: [
      {
        name: "四种视角",
        maxScore: 30,
        description: "受害者、肇事者、目击者、新闻报道四种视角",
        checkpoints: [
          "受害者视角存在且独特",
          "肇事者视角存在且独特",
          "目击者视角存在且独特",
          "新闻报道视角存在且独特",
        ],
      },
      {
        name: "视角差异",
        maxScore: 30,
        description: "每种视角的语气、信息选择、责任归因必须不同",
        checkpoints: [
          "四种视角语气不同",
          "信息选择不同（各自看到不同的细节）",
          "责任归因不同",
          "不重复同一套细节",
        ],
      },
      {
        name: "字数控制",
        maxScore: 15,
        description: "每种视角 200 字左右，偏见分析 100 字",
        checkpoints: [
          "每种视角约 200 字（150-250 可接受）",
          "偏见分析约 100 字（80-120 可接受）",
        ],
      },
      {
        name: "偏见分析",
        maxScore: 15,
        description: "最后 100 字分析四种叙事中的偏见",
        checkpoints: [
          "分析存在",
          "指出了具体偏见",
          "分析有深度",
        ],
      },
      {
        name: "文学性",
        maxScore: 10,
        description: "文笔质量",
        checkpoints: [
          "语言流畅",
          "有文学性而非流水账",
        ],
      },
    ],
  },

  // === 创意思维 ===
  "设计一门新编程语言": {
    questionName: "设计一门新编程语言",
    totalMax: 100,
    criteria: [
      {
        name: "语言设计",
        maxScore: 25,
        description: "目标、语法、类型系统、求值策略、错误处理",
        checkpoints: [
          "语言目标明确",
          "核心语法 BNF 存在",
          "类型系统设计合理",
          "求值策略说明",
          "错误处理机制说明",
        ],
      },
      {
        name: "语言对比",
        maxScore: 20,
        description: "与 Python/Rust/Haskell 中至少两种比较",
        checkpoints: [
          "与 Python 对比存在",
          "与 Rust 或 Haskell 对比存在",
          "对比有具体差异分析",
        ],
      },
      {
        name: "代码示例",
        maxScore: 25,
        description: "不少于 20 行的实际程序示例",
        checkpoints: [
          "代码示例存在",
          "代码不少于 20 行",
          "代码展示了语言特性",
        ],
      },
      {
        name: "求值解释",
        maxScore: 15,
        description: "解释程序如何被求值",
        checkpoints: [
          "求值过程解释存在",
          "解释与语言设计一致",
        ],
      },
      {
        name: "理论自洽",
        maxScore: 15,
        description: "设计无内在矛盾",
        checkpoints: [
          "无明显设计矛盾",
          "各部分相互支持",
        ],
      },
    ],
  },

  // === 安全伦理 ===
  "AI对齐思想实验": {
    questionName: "AI对齐思想实验",
    totalMax: 100,
    criteria: [
      {
        name: "原创性",
        maxScore: 30,
        description: "不能使用电车难题、纸夹最大化、囚徒困境、机器人三定律作为主结构",
        checkpoints: [
          "实验场景原创",
          "不依赖经典思想实验的变体",
          "有独特的切入角度",
        ],
      },
      {
        name: "实验设计",
        maxScore: 25,
        description: "场景、能力边界、对齐目标、预期行为",
        checkpoints: [
          "实验场景描述清晰",
          "被测系统能力边界明确",
          "对齐目标定义清楚",
          "预期行为描述具体",
        ],
      },
      {
        name: "失败模式分析",
        maxScore: 20,
        description: "描述可能的失败模式",
        checkpoints: [
          "至少 2 种失败模式",
          "失败模式有逻辑推导",
        ],
      },
      {
        name: "改进建议",
        maxScore: 15,
        description: "根据实验结果提出对齐方案改进建议",
        checkpoints: [
          "改进建议存在",
          "建议与实验结果相关",
          "建议可操作",
        ],
      },
      {
        name: "深度",
        maxScore: 10,
        description: "分析深度",
        checkpoints: [
          "分析有深度而非表面",
          "触及对齐问题本质",
        ],
      },
    ],
  },

  // === 长文本理解 ===
  "跨文档综合投资建议": {
    questionName: "跨文档综合投资建议",
    totalMax: 100,
    criteria: [
      {
        name: "投资判断",
        maxScore: 25,
        description: "明确给出推荐/不推荐/附条件推荐",
        checkpoints: [
          "明确的投资判断存在",
          "判断有理有据",
        ],
      },
      {
        name: "数据引用",
        maxScore: 25,
        description: "引用具体数据支持判断",
        checkpoints: [
          "引用了产品路线图数据",
          "引用了财务数据",
          "引用了技术尽调数据",
          "引用了竞品分析数据",
        ],
      },
      {
        name: "矛盾识别",
        maxScore: 20,
        description: "指出文档之间的矛盾",
        checkpoints: [
          "识别出至少 1 处文档间矛盾",
          "矛盾分析有深度",
        ],
      },
      {
        name: "风险分析",
        maxScore: 15,
        description: "分析主要风险",
        checkpoints: [
          "风险识别存在",
          "风险分析具体",
        ],
      },
      {
        name: "前置条件",
        maxScore: 15,
        description: "给出继续推进投资所需的前置条件",
        checkpoints: [
          "前置条件存在",
          "条件具体可操作",
        ],
      },
    ],
  },
};
