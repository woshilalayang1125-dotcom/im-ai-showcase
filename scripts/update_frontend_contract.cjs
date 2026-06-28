const fs = require("fs");

const p = "public/data/frontend_data_contract.json";
const d = JSON.parse(fs.readFileSync(p, "utf8"));

const newSkills = [
  {
    id: "ai-aidc-investment-screening",
    name: "AI/AIDC Investment Screening",
    definition: "面向 AI 软件、AI 硬件和 AIDC 项目的一级市场研究与尽调 Skill，用于把项目材料转化为可验证问题清单、管理层访谈提纲和预期回复评估。",
    stage: "预筛与管访准备",
    inputs: ["公司 BP、产品资料、技术文档", "访谈纪要、财务及运营材料", "用户已整理的问题和判断假设"],
    outputs: ["管理层访谈问题清单", "问题-可能回答评估工作簿", "技术与商业判断、风险项、DD 优先级"],
    role: "在资料升级前先定义关键待证伪假设，把“我要问什么、为什么问、如何判断回答质量”结构化。",
    constraints: ["不编造客户、订单、认证、专利或访谈回答", "区分已验证事实、合理推断和假设条件", "问题必须锚定公司具体产品、技术路线、客户场景、财务或组织事实"],
    qualityGates: ["每个问题有投资判断目的", "每个关键问题关联材料证据或待核验缺口", "输出能直接支持管理层访谈和下一步 DD"],
    creationAndTuning: ["从 AI/AIDC 项目研究流程中沉淀", "按项目材料差异调整问题颗粒度", "根据访谈反馈补充反证问题和量化追问"],
  },
  {
    id: "market-competitive",
    name: "Market Competitive",
    definition: "面向项目市场空间和竞争格局的研究 Skill，用于形成可审计 TAM/SAM/SOM、供给/CapEx 测算和竞品 Benchmark 底稿。",
    stage: "市场规模与竞争分析",
    inputs: ["公司 BP、产品资料、技术文件", "访谈纪要、财务数据、用户研究材料", "公开资料、公司公告、招股书、行业协会和权威研究"],
    outputs: ["市场空间测算 Excel", "竞争格局 Benchmark Excel", "Base/Bull/Bear、敏感变量和未解决 DD 问题"],
    role: "把行研补充从泛化资料收集推进到可复算的市场建模和可比竞争判断。",
    constraints: ["不能把无法外部验证的公司主张写为事实", "不同口径数据不得直接并列", "无充分证据时留空或标为待核验"],
    qualityGates: ["关键数字保留来源、日期、口径、单位", "至少优先使用两种独立方法交叉验证市场空间", "竞品比较先定义可比性，再比较数值"],
    creationAndTuning: ["从市场空间和竞争格局研究流程中沉淀", "按赛道选择 Top-down、Bottom-up、Supply-side、Use-case 或 CapEx build", "根据项目阶段调整竞品维度和证据要求"],
  },
];

d.sampleData.skills = [
  ...newSkills,
  ...d.sampleData.skills.filter((s) => !newSkills.some((n) => n.id === s.id)),
];

d.sampleData.sopSteps = [
  {
    id: "sop-00-question-screening",
    order: 1,
    title: "问题清单梳理及预期回复生成",
    shortTitle: "问题预筛",
    description: "在资料升级前先梳理关键投资问题、管理层访谈问题和预期回复评估，明确后续资料收集和 DD 的验证方向。",
    inputs: ["公司 BP 与初始项目资料", "投资人已有疑问和假设", "AI/AIDC 项目研究框架"],
    actions: ["识别关键待证伪假设", "生成管理层访谈问题清单", "为每个问题设定判断目的和可能回答评估"],
    outputs: ["管访问题清单", "问题-可能回答评估", "DD 优先级和资料缺口"],
    humanReviewPoints: ["问题是否锚定投资判断", "是否覆盖技术、市场、客户、财务和组织关键变量", "是否避免泛化提问"],
    relatedSkills: ["ai-aidc-investment-screening"],
  },
  {
    id: "sop-01-material-collection",
    order: 2,
    title: "项目资料收集与资料池升级",
    shortTitle: "资料升级",
    description: "收集并整理公司 BP、访谈纪要、技术文档、产品资料、财务资料等原始项目材料，形成可追溯资料池。",
    inputs: ["公司 BP", "访谈纪要", "技术文档", "产品资料", "财务资料"],
    actions: ["投资人整理资料", "同步到 Google Drive", "同步到本地项目 datapack"],
    outputs: ["云端资料池", "本地 datapack", "资料缺口清单"],
    humanReviewPoints: ["资料是否完整", "文件命名是否可追溯", "是否存在关键缺口"],
    relatedSkills: [],
  },
  {
    id: "sop-02-research-expansion",
    order: 3,
    title: "大模型行研补充",
    shortTitle: "行研补充",
    description: "使用 ChatGPT、Gemini 等大模型调用资料池和互联网搜索，补充行业、技术、市场、公司信息。",
    inputs: ["云端资料池", "本地 datapack", "互联网公开资料"],
    actions: ["行业扫描", "深度研究", "数据交叉验证", "来源记录"],
    outputs: ["研究报告", "补充资料", "Excel/Word/PDF/md 文件"],
    humanReviewPoints: ["数据来源是否清晰", "推导是否可复现", "是否区分事实、推断和假设"],
    relatedSkills: [],
  },
  {
    id: "sop-03-market-competitive",
    order: 4,
    title: "市场规模及竞争分析",
    shortTitle: "市场/竞争",
    description: "把行研补充进一步落到可复算市场空间、供给约束、客户场景和竞品 Benchmark，形成支持投资判断的测算底稿。",
    inputs: ["项目资料池", "公开市场与竞品资料", "行研补充材料"],
    actions: ["定义市场边界和测算口径", "建立 TAM/SAM/SOM 或供给侧模型", "梳理竞品、客户验证和差异化变量"],
    outputs: ["市场空间测算 Excel", "竞争格局 Benchmark Excel", "敏感变量和未解决 DD 问题"],
    humanReviewPoints: ["市场边界是否清楚", "关键数字是否有来源", "竞品是否真正可比"],
    relatedSkills: ["market-competitive"],
  },
  {
    id: "sop-04-core-logic",
    order: 5,
    title: "投资人梳理核心主投资逻辑",
    shortTitle: "主逻辑",
    description: "投资人基于更新后的资料池，手动梳理 3-5 条核心主投资逻辑。",
    inputs: ["全部资料池", "补充研究报告", "市场规模及竞争分析底稿"],
    actions: ["人工判断", "归纳核心变量", "形成主投资逻辑文本"],
    outputs: ["3-5 条核心主投资逻辑"],
    humanReviewPoints: ["逻辑是否有投资意义", "是否能被证据支持", "是否避免空泛判断"],
    relatedSkills: [],
  },
  {
    id: "sop-05-logic-expansion",
    order: 6,
    title: "大模型扩展主逻辑与支撑子逻辑",
    shortTitle: "逻辑扩展",
    description: "把人工主逻辑扩展为可进入立项报告的章节逻辑、支撑子逻辑和证据链。",
    inputs: ["核心主投资逻辑", "资料池", "研究底稿"],
    actions: ["扩展因果链", "补充反证变量", "形成章节边界"],
    outputs: ["项目核心投资逻辑 PDF 或文字稿"],
    humanReviewPoints: ["因果链是否闭合", "行业逻辑是否被公司能力回应", "反证和风险是否保留"],
    relatedSkills: [],
  },
  {
    id: "sop-06-three-md",
    order: 7,
    title: "生成三个指导 PPT 图片生成的 .md 文件",
    shortTitle: "PPT 生成指导文件",
    description: "调用 Ic Investment Memo Sop，把投资逻辑和 datapack 转成三个指导 PPT 图片生成的 Markdown 文件：投资逻辑框架、Slides 框架结构、逐页内容与证据表。",
    inputs: ["项目核心投资逻辑", "datapack", "参考 PPT 和图片"],
    actions: ["结构化投资逻辑", "拆页序和章节", "建立逐页内容与证据表"],
    outputs: ["投资逻辑框架 .md", "Slides 框架结构 .md", "逐页内容与证据表 .md"],
    humanReviewPoints: ["章节结构是否服务投资判断", "页面标题是否为结论式表达", "证据是否可追溯"],
    relatedSkills: ["ic-investment-memo-sop"],
  },
  {
    id: "sop-07-slide-images",
    order: 8,
    title: "生成逐页 Slide 图片",
    shortTitle: "Slide 图片",
    description: "调用 CATL Codex PPT，基于三个 .md 文件逐页生成 CATL 风格高密度 Slide 图片。",
    inputs: ["三个 .md 文件", "参考视觉风格", "项目资料和证据表"],
    actions: ["逐页生成图片", "检查可见内容", "迭代页面密度和逻辑表达"],
    outputs: ["逐页 Slide PNG 图片"],
    humanReviewPoints: ["图片文字是否可读", "页面逻辑是否闭合", "是否存在无来源数字或过程性提示"],
    relatedSkills: ["catl-codex-ppt"],
  },
  {
    id: "sop-08-image2ppt",
    order: 9,
    title: "组装贴图版 PPT",
    shortTitle: "Image2PPT",
    description: "调用 Image2PPT，把排序后的 Slide 图片高清组装为 16:9 贴图版 PPT。",
    inputs: ["排序后的 Slide 图片", "PPT 模板参数"],
    actions: ["检查图片顺序", "批量贴图", "生成 PPTX"],
    outputs: ["贴图版 PPTX"],
    humanReviewPoints: ["页序是否正确", "图片是否高清", "PPT 是否能顺利打开"],
    relatedSkills: ["image2ppt"],
  },
  {
    id: "sop-09-editable-ppt",
    order: 10,
    title: "批量导入 Codia.AI 转可编辑 PPT",
    shortTitle: "可编辑 PPT",
    description: "把贴图版 PPT 或页面图片导入 Codia.AI，转换为可编辑 PPT，便于后续格式和内容细节调整。",
    inputs: ["贴图版 PPTX", "Slide 图片"],
    actions: ["批量导入 Codia.AI", "检查图层还原", "人工微调"],
    outputs: ["可编辑 PPTX"],
    humanReviewPoints: ["图层是否可编辑", "版式是否偏移", "关键表格和文字是否还原"],
    relatedSkills: [],
  },
];

const existingProjects = d.sampleData.caseProjects || [];
for (const c of existingProjects) {
  for (const s of c.caseSteps || []) {
    if (s.sopStepId === "sop-05-three-md") s.sopStepId = "sop-06-three-md";
    if (s.sopStepId === "sop-06-slide-images") s.sopStepId = "sop-07-slide-images";
  }
}

const xyCase = {
  id: "xy",
  name: "行云项目",
  shortName: "行云",
  industry: "AI 硬件 / 推理芯片与 AI Infra",
  summary: "围绕 AI 原生推理算力、低成本有效算力缺口和大容量推理硬件路径的立项报告生成案例。",
  caseSteps: [
    {
      id: "xy-three-md",
      sopStepId: "sop-06-three-md",
      title: "行云三个指导 PPT 图片生成的 .md 文件 v3",
      description: "基于行云核心投资逻辑、产品资料、现场访谈、客户访谈和财务尽调，形成投资逻辑框架、Slides 框架结构、逐页内容与证据表三份 Markdown。",
      skillUsed: ["ic-investment-memo-sop"],
      inputArtifacts: [],
      outputArtifacts: [],
      iterations: [{ id: "xy-v3", version: "v3", changeSummary: "自然高密度版本，强化需求侧、模型侧、芯片侧到公司承接能力的完整链条。", artifacts: [] }],
      finalResultSummary: "三份 .md 明确行云报告主线、页序和每页证据口径。",
    },
    {
      id: "xy-full-images",
      sopStepId: "sop-07-slide-images",
      title: "行云全套 Slide 图片生成",
      description: "围绕 37 张最终输出页面，展示核心逻辑页、行业章节、公司章节、财务估值与风险页。",
      skillUsed: ["catl-codex-ppt"],
      inputArtifacts: [],
      outputArtifacts: [],
      iterations: [{ id: "xy-images-v3", version: "v3", changeSummary: "生成全套自然高密度 Slide 图片。", artifacts: [] }],
      finalResultSummary: "核心逻辑页为“行云卡位 AI 原生推理算力，价值来自低成本有效算力缺口”。",
    },
  ],
};

d.sampleData.caseProjects = [
  existingProjects.find((c) => c.id === "zq"),
  xyCase,
  existingProjects.find((c) => c.id === "yhy"),
].filter(Boolean);

fs.writeFileSync(p, `${JSON.stringify(d, null, 2)}\n`, "utf8");
