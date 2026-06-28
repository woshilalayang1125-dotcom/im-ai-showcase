import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { upload } from "@vercel/blob/client";
import "./styles.css";

const labels = { pdf: "PDF", pptx: "PPTX", docx: "DOCX", xlsx: "XLSX", md: "MD", png: "PNG", jpg: "JPG" };
const interviewQuestionRows = [
  ["1", "软件Infra", "智驾端侧/车载 SoC 经验向云端 LLM 推理迁移时，哪些能力可以复用，哪些需要重做？", "区分感知/BEV/端到端规划与 autoregressive decode 在 batch、cache、动态 shape、SLO、多租户和开发者生态上的差异。", "判断车端优势能否迁移到云端推理。"],
  ["2", "软件Infra定义硬件", "对标 NVIDIA GB200/GB300/NVL72，公司追随哪些设计、放弃哪些设计？", "具体对比 HBM、NVLink、Grace CPU、虚拟化、TensorRT-LLM/Dynamo；说明开放互联、host-heavy/zero-host、scale-up/scale-out 的选择。", "判断其是否具备和 NVIDIA 正面对标的结构化认知。"],
  ["3", "软件Infra定义硬件", "从智驾 Transformer 切入云端大模型推理时，公司如何定义第一性工作负载？", "拆分 prefill、decode、KV Cache、MoE、MTP、PD 分离、长上下文、多租户并发等阶段及对应资源约束。", "判断团队是否真的从真实推理负载出发定义硬件。"],
  ["4", "软件Infra", "云端大模型推理的 CUDA、PyTorch、自定义 kernel 迁移门槛如何解决？", "明确源码级、API 级、binary 级、PTX/SASS 语义级、Triton IR 级或框架插件级兼容策略。", "判断软件生态策略是否足以支撑生产级客户导入。"],
  ["5", "软件Infra", "编译器如何承接动态 batch、动态 shape、分支控制流和多模型服务？", "说明前端来源、中间 IR、后端代码生成、自动调优、算子融合、memory planning、profile 反馈闭环。", "判断编译器是否能服务生产级推理。"],
  ["6", "软件Infra定义硬件", "KV Cache 容量、带宽与调度效率是否已成为核心瓶颈？公司如何设计内存层级？", "讨论 HBM、LPDDR、DDR、CXL、SSD/NAND-as-cache 在权重、热 KV、温 KV、长上下文中的角色。", "判断是否具备以存换算、容量优先和分层显存思维。"],
  ["7", "软件Infra", "PD 分离是核心架构还是可选调度策略？", "说明 prefill/decode 节点是否异构，KV Cache 如何跨节点传输、压缩、放置和失效。", "判断其对长上下文、高并发、低延迟服务的系统理解深度。"],
  ["8", "软件Infra", "MoE 推理中如何处理 EP/TP/PP/DP/CP、专家负载不均衡和跨节点通信？", "说明专家放置、token routing、remote expert prefetch、负载均衡、all-to-all 通信和故障降级。", "判断是否理解稀疏 MoE 负载对软硬件的重构影响。"],
  ["9", "软件Infra定义硬件", "低精度路线和混合精度控制如何影响下一代芯片设计？", "说明 FP8、INT4、FP4、KV Cache 量化、activation outlier、block scaling 和 accumulation precision。", "判断模型侧量化趋势是否转化为硬件数据类型和算子设计。"],
  ["10", "软件Infra定义硬件", "公司如何把大模型推理资源天花板转化为芯片资源配比？", "说明算力、SRAM、外部内存容量、带宽、PCIe/RDMA/NIC、chip-to-chip 互联和 host CPU 依赖之间的权衡。", "判断是否具备“软件 Infra 理解定义硬件”的闭环能力。"],
  ["11", "中长期路线", "未来 2-3 年大模型推理 Infra 如何变化，短中长期路线如何应对？", "按主流框架适配、PD/MoE/MTP/多租户、分层显存/near-memory/chiplet 等阶段说明 milestone。", "判断路线是否能随模型范式迭代。"],
  ["12", "团队搭配", "模型 Infra、编译器、kernel、运行时、芯片架构、验证、FAE 如何组织闭环？", "说明人数、负责人背景、跨团队决策机制、客户问题如何回流到编译器和架构团队。", "判断团队是否具备软硬桥接能力。"],
  ["13", "商业/解决方案", "面向大模型推理客户，产品边界是芯片、板卡、整机、SDK，还是推理软件栈与托管服务？", "说明 runtime、inference engine、调度器、算子库、兼容层、benchmark 工具和商业分工。", "判断软件 Infra 能否变现并降低客户导入阻力。"],
  ["14", "商业/解决方案", "客户 POC 如何证明生产可用，而不只是 demo 可用？", "说明模型、上下文长度、并发、SLO、功耗、软件版本、客户代码迁移、竞品对比和 TCO 口径。", "判断是否有可审计的 TCO 证明和客户导入方法论。"],
];
const tableData = {
  zq: {
    logic: {
      title: "投资逻辑框架：一页投资逻辑总纲",
      columns: ["主逻辑", "投资判断", "行业章节展开", "公司章节回应"],
      rows: [
        ["AI 重构制造业软件基础设施", "CAD 从手动建模工具升级为可被需求、规则库和模型调用的软件基础设施。", "说明 CAD 位于工业软件链条源头，是数据、建模和工程规则的入口。", "验证子虔是否站在入口位置，并具备服务高端制造场景的产品基础。"],
        ["云原生与意图数据形成新一代 CAD 路径", "传统国产替代难以复制海外巨头生态，云化架构与 AI 可调用数据结构提供弯道超车窗口。", "展示云化高敏捷 + AI 高智能如何改变 CAD 竞争维度。", "用产品数据、算法结构和 API/MCP 能力回应其是否具备 AI 化基础。"],
        ["产品能力和客户场景决定商业化兑现", "AI CAD 价值不能停留在概念，需要证明产品可用、试点闭环和复杂场景可扩展。", "拆解 Vibe CAD 从工具订阅转向设计生产力服务的市场逻辑。", "展示产品成熟度、BSD 试点、集团 AI 设计路线和共创路径。"],
        ["长期价值指向 Physical AI 数据底座", "若设计数据和工程规则持续沉淀，子虔有机会从 CAD 工具延展为制造业设计数据入口。", "用云原生数据闭环说明长期终局。", "用平台型共创和 CATL 场景闭环说明长期扩展路径。"]
      ]
    },
    structure: {
      title: "Slides 框架结构：建议页序总表",
      columns: ["页码", "章节", "标题/主题", "主图形式", "生成策略"],
      rows: [
        ["1", "封面", "子虔科技项目", "模板封面", "复制"],
        ["2", "项目背景", "项目背景", "背景页", "复制/按终稿"],
        ["3", "项目方案", "项目方案", "方案页", "复制/按终稿"],
        ["4", "核心逻辑", "技术路线升级窗口下，子虔契合中国制造与 CATL 需求", "四条投资逻辑", "按终稿"],
        ["5", "行业", "行业及市场分析", "章节页", "复制"],
        ["6", "行业", "CAD 位于工业软件链条源头，是智能化入口", "工业软件生态圈/数据主线", "按终稿"],
        ["7", "行业", "国产 CAD 破局需要新架构、场景闭环与可迁移路径", "痛点与破局条件", "按终稿"],
        ["8", "行业", "云化高敏捷叠加 AI 高智能，形成中国 CAD 弯道超车路径", "数据飞轮/架构路径", "按终稿"],
        ["9", "行业", "Vibe CAD 卖设计生产力而非单一工具", "传统 CAD vs Vibe CAD", "按终稿"],
        ["10", "行业", "Vibe CAD 自动化设计服务市场高于工具订阅市场", "测算表 + 柱线图", "按终稿"],
        ["11", "行业", "意图参数化是 AI CAD 从生成形状到工程可用的基础", "三层数据/任务矩阵", "按终稿"],
        ["12", "行业", "云原生架构是 Vibe CAD 的数据积累路径", "云 CAD 数据闭环", "按终稿"],
        ["13", "公司", "公司及业务分析", "章节页", "复制"],
        ["14", "公司", "子虔基本情况介绍", "沿革 + 产品矩阵 + 截图", "按终稿"],
        ["15", "公司", "产品数据、算法结构完善自主性强，是未来 AI 化基础", "数据结构/AI 闭环", "按终稿"],
        ["16", "公司", "云原生架构把设计数据沉淀为 AI 可学习的指令序列", "架构与数据回流", "按终稿"],
        ["17", "公司", "产品能力接近可用，但稳定性和复杂场景仍是硬门槛", "能力数据 + 成熟度路线", "按终稿"],
        ["18", "公司", "AI CAD 竞争胜负手转向云化和意图数据", "二维象限 + 海外动态", "按终稿"],
        ["24", "公司", "子虔科技在手订单及盈利预测", "pipeline + 财务预测", "按终稿"],
        ["30", "风险", "核心风险相对可控，关键在产品试点、AI 闭环和商业化补强", "风险项 + 可控机制", "按终稿"]
      ]
    },
    evidence: {
      title: "逐页内容与证据表：所选行业页与公司页",
      columns: ["页面", "可见内容模块", "证据表口径"],
      rows: [
        ["行业页 6：CAD 位于工业软件链条源头", "工业软件生态圈、设计数据入口、CAD 在制造流程中的源头位置。", "工业软件生态、CAD 工作流位置、CATL 设计链条需求。"],
        ["行业页 8：云化 + AI 路径", "云化高敏捷、AI 高智能、云端协同和意图数据沉淀。", "云端协同、意图/拓扑/几何数据、AI 生成能力。"],
        ["行业页 12：云原生架构路径", "云 CAD 数据闭环、设计过程数据沉淀、Vibe CAD 终局路径。", "云原生架构、数据回流、模型可调用指令序列。"],
        ["公司页 14：公司基础与业务定位", "沿革、产品矩阵、典型场景和客户切入位置。", "公司材料、产品截图、客户/场景说明。"],
        ["公司页 15：产品数据算法结构", "产品、数据、算法结构完善，形成未来 AI 化基础。", "产品截图、架构说明、API/MCP、客户试点。"],
        ["公司页 17：产品成熟度路线图", "产品可用性、稳定性、复杂场景门槛和后续演进。", "试点反馈、产品能力数据、成熟度路线、风险补强项。"]
      ]
    }
  },
  xy: {
    logic: {
      title: "投资逻辑框架：一页投资逻辑总纲",
      columns: ["主逻辑", "核心结论", "事实锚点", "报告展开位置"],
      rows: [
        ["行业与模型共振", "Agent、长上下文、多并发和模型稀疏化共同重构推理芯片第一性需求，低成本有效算力缺口明确。", "teaser、V4 和现场访谈均指向容量、带宽、算力、互联的综合约束。", "行业：需求侧、模型侧、推理评价体系"],
        ["AI 原生硬件架构", "行云从真实推理负载反推算力、容量、带宽、互联和供应链配置，以 LPDDR/标准封装/成熟制程形成 TCO 和供给弹性。", "PB100/PB200、PCIe Gen5、XYlink、256/512 卡集群和成熟制程口径。", "公司：芯片架构、产品矩阵、供应链"],
        ["CUDA 兼容与软件 Infra", "CUDA 深度兼容、编译器、算子库、工具链和推理调度共同构成硬件交付能力。", "XYCuda、PTX/SASS 语义兼容、Driver/Runtime/Compiler/Profiler 等工具链材料。", "公司：软件生态、客户导入、推理系统"],
        ["产品矩阵与商业化", "单卡、微节点、工作站、服务器、混合部署和集群形态覆盖从 POC 到规模化推理的客户路径。", "PB100/PB200 产品资料、褐蚁 POC、智谱/Kimi 和多类产业主体需求牵引。", "公司：产品层级、客户场景、收入路径"],
        ["团队稀缺与 CATL 卡位", "团队覆盖模型 Infra、CUDA 生态、GPU 微架构和量产工程；CATL 在 AIDC 能源、储能、智算中心和产业客户侧形成战略连接。", "团队 140 人、研发 130+，核心人员覆盖清华体系结构、昇腾编译器、芯片量产工程经验。", "公司：团队、组织能力、CATL 战略价值"]
      ]
    },
    structure: {
      title: "Slides 框架结构：建议页序总表",
      columns: ["页码", "章节", "结论式标题", "核心内容", "主图形式"],
      rows: [
        ["1", "总论", "行云卡位 AI 原生推理算力，价值来自低成本有效算力缺口", "五条主逻辑和一条因果链。", "五逻辑环形图"],
        ["2", "总论", "需求、模型、芯片三侧同向变化，推理硬件进入资源重配阶段", "应用负载、模型优化、供给约束共同驱动。", "三层因果链图"],
        ["3", "行业", "Agent 使推理从短会话进入常驻、多并发、长上下文负载", "Chat 与 Agent 的资源占用差异。", "Chat/Agent 对比图"],
        ["4", "行业", "KV Cache 常驻把容量变成推理基础设施的核心约束", "权重、KV、上下文、并发的容量关系。", "容量增长示意图"],
        ["8", "行业", "推理芯片评价体系从峰值算力转向系统有效吞吐", "TTF、TPS、并发、上下文、SLO、单位 token 成本。", "指标仪表盘"],
        ["9", "行业", "HBM/CoWoS/先进制程路线服务高端需求，成本敏感推理需要第二供给路径", "高端闭环路线与开放微节点路线。", "双路径对比图"],
        ["15", "公司", "行云从真实推理负载反推硬件资源配比", "prefill/decode/KV/MoE/MTP 到硬件资源。", "负载到资源映射图"],
        ["18", "公司", "PB100/PB200 以大显存、标准 PCIe 和 CUDA 兼容形成产品入口", "PB100/PB200 单卡规格。", "产品规格表"],
        ["21", "公司", "CUDA 深度兼容降低客户迁移门槛", "XYCuda、CUDA C/PTX、库、框架、工具。", "软件栈分层图"],
        ["23", "公司", "推理软件 Infra 组织 PD、KV、MoE、MTP 和多任务驻留", "调度闭环与 SLO。", "推理调度图"],
        ["33", "财务", "早期财务体现芯片研发投入属性，收入兑现取决于量产和客户导入", "收入、利润、资金、研发投入。", "财务阶段图"],
        ["36", "风险", "核心风险集中在流片量产、真实负载、CUDA/IP、供应链、客户商业化和融资现金流", "风险矩阵与关键变量。", "风险矩阵"]
      ]
    },
    evidence: {
      title: "逐页内容与证据表：所选行业页与公司页",
      columns: ["页面", "可见内容模块", "证据表口径"],
      rows: [
        ["行业页 3：Agent 推理负载变化", "Chat 负载 vs Agent 负载，比较会话结构、资源占用和采购指标。", "teaser 提出更长上下文和更多并发；综合材料描述多 Agent 并发和长上下文负载。"],
        ["行业页 4：KV Cache 容量约束", "权重、KV Cache、调度三个模块共同解释容量敏感性。", "技术 Q&A 与 V4 均将 KV Cache 和容量扩张作为推理算力缺口来源。"],
        ["行业页 8：有效吞吐评价体系", "TTF、TPS、并发、上下文、稳定性和单位 token 成本。", "V4 和现场访谈对客户采购指标、容量/带宽/互联综合约束的表述。"],
        ["公司页 15：真实负载反推硬件", "prefill、decode、KV Cache、MoE、MTP 资源画像映射到硬件配置。", "现场访谈、上会报告和 V4 对业务负载拆解与硬件定义方法的说明。"],
        ["公司页 18：PB100/PB200 产品入口", "大显存、标准 PCIe、XYlink、CUDA 兼容和单卡/集群产品路径。", "GPU 产品介绍列示 PB100/PB200 显存、互联和集群规格。"],
        ["公司页 21：CUDA 兼容", "XYCuda、CUDA C/PTX、库、框架和工具链降低迁移门槛。", "产品资料、竞品对比和上会报告列示 CUDA 兼容与 SDK 工具链。"]
      ]
    }
  },
  yhy: {
    logic: {
      title: "投资逻辑框架：一页投资逻辑总纲",
      columns: ["四大逻辑", "本项目投资判断", "行业章节如何展开", "公司章节如何回应"],
      rows: [
        ["AI 存储大周期推动成熟 2D NAND EOL，供给真空下国产厂商机会浮现", "机会来自大厂资源配置变化，不是普通库存周期。", "Slide 2-5 解释大厂为什么退、客户为什么必须提前二供、需求为什么仍刚性、3D 为什么短期替代不了。", "Slide 13-17 证明扬贺扬有 SLC 可交付产品、中兴客户验证、客户穿透和报表量价弹性。"],
        ["扬贺扬是国内稀缺的 SLC NAND 窗口型标的，可借缺货周期实现客户快速渗透", "SLC 不是最大赛道，但足以支撑少数细分国产龙头。", "Slide 6-8 补足市场规模、下游价值差异和竞争格局。", "Slide 14-17 用 16/19nm SLC、中兴链条、客户穿透和 ASP 跃升证明公司已进入窗口。"],
        ["MLC 是中期 alpha，若量产兑现，有望承接 2D NAND 高容量替代窗口", "MLC/eMMC 是估值上移关键，但当前应按期权而非既成事实处理。", "Slide 9-10 讲清 MLC/eMMC 为什么是更高弹性的中期窗口，以及技术门槛。", "Slide 18-19 把 MLC 放在流片、良率、可靠性、认证、订单和系统方案闭环中验证。"],
        ["跨区域存储产业经验有助于技术、产能和客户协同", "团队价值不在标签，而在量产、测试、供应链和客户迭代能力能否闭环。", "Slide 11-12 定义真正吃到窗口的企业画像和长期份额沉淀条件。", "Slide 20 核验韩国、台湾、大陆资源是否能转成供应链、CP 测试和稳定交付壁垒。"]
      ]
    },
    structure: {
      title: "Slides 框架结构：建议页序总表",
      columns: ["页码", "章节", "标题建议", "核心观点", "主视觉"],
      rows: [
        ["1", "投资逻辑", "四条主线共同指向：扬贺扬的机会在 EOL 窗口兑现，而非 AI 直接拉动", "用四大逻辑一页讲清 EOL 供给真空、SLC 窗口型标的、MLC 中期 alpha、跨区域工程化底座。", "中心判断 + 四模块逻辑图"],
        ["2", "行业分析", "AI 存储高回报正在把成熟 2D NAND 挤出大厂资源表", "大厂资源向 HBM、先进 DRAM、企业级 SSD 和高层数 3D NAND 迁移。", "资源迁移因果链"],
        ["3", "行业分析", "EOL 进入可排期窗口后，客户二供认证必须提前启动", "客户在 2026-2028 同步做锁货、涨价接受和国产二供导入。", "EOL 时间轴 + 客户动作链"],
        ["4", "行业分析", "需求收缩到小容量高可靠场景后，2D NAND 仍有不可替代性", "网通、工控、电力、医疗、车载、AIoT 仍需要小容量、高可靠、长生命周期存储。", "场景-容量-刚性矩阵"],
        ["6", "行业分析", "百亿美元级利基市场足够容纳少数国产细分龙头", "市场不大但足以支撑窗口型企业。", "市场规模拆分图"],
        ["7", "行业分析", "网通贡献 SLC 放量起点，工控车载决定利润质量", "不同下游的价值不同。", "场景价值矩阵"],
        ["10", "行业分析", "MLC 供给收缩越尖锐，越考验良率、ECC 和测试 Know-how", "MLC 供给下降与可靠性需求并存，技术门槛显著抬高。", "供给缺口 + 技术门槛双轴图"],
        ["13", "公司分析", "扬贺扬从 16nm SLC 切入，产品和客户基础正卡在本轮窗口上", "公司产品、客户和 MLC 规划与本轮 2D NAND 窗口直接相关。", "沿革 + 产品 + 场景 + 能力矩阵"],
        ["14", "公司分析", "16/19nm SLC 量产让公司具备窗口期前的可交付产品", "容量覆盖 1Gb-8Gb，直接对应最先发生的 SLC 二供需求。", "产品规格矩阵"],
        ["15", "公司分析", "中兴链条同时验证了需求刚性、涨价承受和替换周期", "中兴访谈验证真实应用、规格、需求体量、价格上涨和导入周期。", "中兴证据链图"],
        ["20", "公司分析", "跨区域团队价值只有落到供应链和 CP 测试才可转成壁垒", "跨区域资源必须形成稳定交付闭环。", "跨区域能力闭环"],
        ["22", "估值", "50 亿投前估值需要分层消化 SLC 利润与 MLC 期权", "估值拆成 SLC 周期利润、MLC/eMMC 期权和平台化溢价。", "分层估值桥"],
        ["23", "风险提示", "最大的下修风险来自周期利润和技术期权被提前资本化", "价格回落、客户穿透不足、MLC 延期、供应链不确定和上市路径是核心风险。", "风险触发表"]
      ]
    },
    evidence: {
      title: "逐页内容与证据表：所选行业页与公司页",
      columns: ["页面", "可见内容模块", "证据表口径"],
      rows: [
        ["行业页 2：AI 存储高回报挤出成熟 2D NAND", "AI 服务器/HBM/企业级 SSD 高回报 -> 大厂资源迁移 -> 成熟 2D NAND 机会成本上升 -> 国产替代窗口打开。", "优化版 PDF 逻辑一；成熟 2D NAND 机会成本被 AI 存储大周期显著抬高。"],
        ["行业页 4：小容量高可靠场景仍有不可替代性", "网通、工控、电力、医疗、车载、AIoT 等场景的容量、可靠性和供货周期要求。", "优化版 PDF 对网通、AIoT、工控、电力、汽车等刚性需求场景的拆分。"],
        ["行业页 10：MLC 供给收缩与技术门槛", "供给下降、需求仍在、四电平/电压窗口/读写干扰/ECC/CP 测试门槛。", "TrendForce 供给下降口径；优化版 PDF 对 MLC 技术难度的拆解。"],
        ["公司页 13：公司画像与产品定位", "历史沿革、主营业务、产品矩阵、场景客户、核心能力。", "项目 PPT 公司概述、主营产品和应用场景页。"],
        ["公司页 14：16/19nm SLC 量产", "制程、容量、电压/接口、应用场景与可交付产品证据。", "国联民生尽调、项目 PPT 产品页。"],
        ["公司页 15：中兴链条验证", "应用、规格、需求、份额、价格、质量、替换周期。", "中兴访谈会议纪要，0.8-1.0 亿颗/年、数倍涨价、半年到一年导入周期。"]
      ]
    }
  }
};
const relationData = {
  zq: [["行业：CAD 是工业软件入口", "公司：子虔业务定位与客户场景", "先证明入口足够关键，再证明子虔站在入口而不是外围工具。"], ["行业：云化 + AI 是弯道超车路径", "公司：产品/数据/算法结构", "行业页提出新路径，公司页证明自身底层结构与该路径匹配。"], ["行业：云原生架构通向 VibeCAD", "公司：产品成熟度路线图", "行业页定义终局，公司页证明从现有产品到 Copilot 的演进路线。"]],
  xy: [["行业：Agent 与长上下文重构推理负载", "公司：真实负载反推硬件资源配比", "先证明推理负载不再只看峰值算力，再证明行云的硬件定义从 prefill、decode、KV、MoE 等真实负载出发。"], ["行业：KV Cache 常驻带来容量约束", "公司：PB100/PB200 大显存产品入口", "行业页说明容量成为基础设施瓶颈，公司页回应为什么大显存、标准 PCIe 和微节点路径能承接该瓶颈。"], ["行业：有效吞吐取代单点参数", "公司：CUDA 兼容与推理软件 Infra", "行业页提出客户关注 SLO、并发、单位 token 成本，公司页说明 CUDA 迁移和调度软件如何把硬件规格转化为可用性能。"]],
  yhy: [["行业：AI 存储资源向端侧迁移", "公司：产品定位与公司画像", "先证明端侧新增需求，再证明扬贺扬产品正好卡在低功耗、可靠和成本位置。"], ["行业：不同下游需求刚性", "公司：SLC 量产与工程能力", "行业页讲清楚为什么客户必须要稳定供给，公司页证明公司有量产和交付基础。"], ["行业：MLC/eMMC 升级存在门槛", "公司：跨区域交付与客户支持", "行业页提出认证和客户导入门槛，公司页回应为什么扬贺扬能抓住窗口期。"]]
};

function Badge({ children, blue }) {
  return <span className={blue ? "badge blue" : "badge"}>{children}</span>;
}

function imageSrc(item) {
  return item?.dataUrl || item?.url || "";
}

function Header({ page, setPage }) {
  const nav = [["home", "流程总览"], ["skills", "Skill 库"], ["cases", "项目案例"], ["library", "资料库"], ["upload", "上传"]];
  return (
    <header className="topbar">
      <b>CATL 投资部 AI 化展示站</b>
      <nav>{nav.map(([id, label]) => <button key={id} className={page === id ? "active" : ""} onClick={() => setPage(id)}>{label}</button>)}</nav>
    </header>
  );
}

function Home({ data }) {
  const [step, setStep] = useState(null);
  const active = step || data.sop[0];
  const hero = data.visuals.find((v) => v.id === "sop-ui");
  return (
    <main className="page">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">AI Investment Memo Workflow</p>
          <h1>把项目资料池转成可展示、可复盘、可继续迭代的立项报告生产线</h1>
          <p>从原始资料、AI 处理步骤、结构化中间稿到最终 PPT 页面，完整呈现投资材料生产链路和项目复盘证据。</p>
          <div className="metrics">
            <span><b>{data.sop.length}</b>SOP 步骤</span>
            <span><b>{data.skills.length}</b>沉淀 Skill</span>
            <span><b>{data.cases.length}</b>项目案例</span>
            <span><b>{data.artifacts.length}</b>文件索引</span>
          </div>
        </div>
        <figure className="hero-visual">
          <img src={imageSrc(hero)} alt={hero?.title} />
          <figcaption>{hero?.title}</figcaption>
        </figure>
      </section>

      <section className="thesis panel">
        <p className="eyebrow">Exploration Logic</p>
        <h2>一级市场投资工作与 AI 协作的阶段化探索</h2>
        <p>这套展示站并不是把固定模板强加到所有项目，而是把具体工作阶段中的高频诉求沉淀为可复用能力：先把待验证问题和管访预期结构化，再补充行研、市场空间和竞争格局，随后由投资人收敛主逻辑，并把每一阶段的输入、判断、证据和输出串成可复盘 SOP。Skill 的价值在于匹配个人工作流和项目阶段，而不是替代投资判断；多个阶段的定制化 Skill 连接起来，形成一条能持续迭代的投资材料生产链路。</p>
        <div className="skill-pillars">
          <div><b>AI/AIDC Investment Screening</b><span>把初始材料转成问题清单、预期回复和追问，提前定义 DD 方向。</span></div>
          <div><b>Market Competitive</b><span>把市场空间和竞争判断落到可复算测算与 Benchmark 底稿。</span></div>
          <div><b>Ic Investment Memo Sop</b><span>把项目判断拆成投资逻辑框架、页序结构和逐页证据表。</span></div>
          <div><b>CATL Codex PPT</b><span>把结构化 Markdown 转成可检查、可迭代的高密度 Slide 图片。</span></div>
          <div><b>Image2PPT</b><span>把排序后的图片组装为可传阅的贴图版 PPTX。</span></div>
        </div>
        <div className="custom-skill-flow" aria-label="定制化 Skill 形成逻辑">
          <div><b>阶段性工作点</b><span>当前项目在这个阶段需要解决什么问题</span></div>
          <i>→</i>
          <div><b>具体工作诉求</b><span>要问什么、算什么、证明什么、输出什么</span></div>
          <i>→</i>
          <div><b>沉淀为 Skill</b><span>把可复用的规则、输入、约束和质量门槛固化</span></div>
          <i>→</i>
          <div><b>串成 SOP</b><span>多个阶段的 Skill 连接成可复盘生产链路</span></div>
        </div>
      </section>

      <section className="flow">
        {data.sop.map((s) => (
          <button className={active?.id === s.id ? "node active" : "node"} key={s.id} onClick={() => setStep(s)}>
            <Badge blue>步骤 {s.order}</Badge>
            <strong>{s.shortTitle}</strong>
            <small>{s.title}</small>
          </button>
        ))}
      </section>

      {active && (
        <section className="panel">
          <h2>{active.title}</h2>
          <p>{active.description}</p>
          <div className="cols">
            <Info title="输入材料" items={active.inputs} />
            <Info title="AI / 人工动作" items={active.actions} />
            <Info title="输出结果" items={active.outputs} />
          </div>
        </section>
      )}
    </main>
  );
}

function Info({ title, items = [] }) {
  return <div className="info"><h3>{title}</h3><ul>{items.map((i) => <li key={i}>{i}</li>)}</ul></div>;
}

function Skills({ skills, visuals }) {
  const [id, setId] = useState(skills[0]?.id);
  const skill = skills.find((x) => x.id === id) || skills[0];
  const visual = visuals.find((v) => v.id === "skill-ui");
  return (
    <main className="page">
      <section className="split-head">
        <div><h1>AI Skill 库</h1><p>把反复试错后的规则固化为可复用能力：先组织投资逻辑，再生成 PPT 图片，最后组装成可传阅版本。</p></div>
        <img src={imageSrc(visual)} alt={visual?.title} />
      </section>
      <div className="tabs" aria-label="Skill 切换">{skills.map((x) => <button className={x.id === id ? "active" : ""} onClick={() => setId(x.id)} key={x.id}>{x.name}</button>)}</div>
      {skill && (
        <section className="panel">
          <Badge blue>{skill.stage}</Badge>
          <h2>{skill.name}</h2>
          <p>{skill.definition}</p>
          <div className="cols">
            <Info title="输入" items={skill.inputs} />
            <Info title="输出" items={skill.outputs} />
            <Info title="质量门槛" items={skill.qualityGates} />
          </div>
          <div className="cols two">
            <Info title="内部约束" items={skill.constraints} />
            <Info title="如何创建和调整" items={skill.creationAndTuning} />
          </div>
          {skill.id === "ai-aidc-investment-screening" && <InterviewQuestionTable />}
        </section>
      )}
    </main>
  );
}

function InterviewQuestionTable() {
  return (
    <div className="data-table skill-example">
      <h3>访谈问题清单样例：我方自己使用的问题清单</h3>
      <div className="table-scroll">
        <table>
          <thead><tr>{["优先级", "模块", "核心问题", "具体追问", "判断意义"].map((c) => <th key={c}>{c}</th>)}</tr></thead>
          <tbody>{interviewQuestionRows.map((row) => <tr key={row[0]}>{row.map((cell, i) => <td key={i}>{cell}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </div>
  );
}

function visualById(visuals, id) {
  return visuals.find((v) => v.id === id);
}

function Cases({ cases, artifacts, visuals }) {
  const [id, setId] = useState(cases[0]?.id);
  const project = cases.find((x) => x.id === id) || cases[0];
  const projectVisuals = visuals.filter((v) => v.group === id);
  const projectArtifacts = artifacts.filter((a) => a.projectId === project?.id);
  return (
    <main className="page">
      <section className="split-head">
        <div>
          <h1>项目案例复盘</h1>
          <p>每个案例按 SOP 对号入座：输入了什么、调用了什么 Skill、迭代了什么、最终输出了哪些页面和文件。</p>
        </div>
        <img src={imageSrc(visuals.find((v) => v.id === "case-ui"))} alt="案例视觉稿" />
      </section>
      <div className="tabs project-tabs" aria-label="项目切换">{cases.map((x) => <button className={x.id === id ? "active" : ""} onClick={() => setId(x.id)} key={x.id}>{x.name}</button>)}</div>
      <section className="case">
        <aside>{project?.caseSteps?.map((s) => <a key={s.id}>{s.title}</a>)}</aside>
        <article className="panel">
          <h2>{project?.name}</h2>
          <p>{project?.summary}</p>
          <Badge>{project?.industry}</Badge>
          {project?.caseSteps?.map((s) => <div className="step" key={s.id}><h3>{s.title}</h3><p>{s.description}</p>{s.skillUsed?.map((k) => <Badge blue key={k}>{k}</Badge>)}</div>)}
        </article>
      </section>
      <CaseTables projectId={project?.id} />
      <SectionedVisualGallery title={`${project?.shortName || ""}最终输出页面截图`} items={projectVisuals} />
      <ProjectEvidenceMap projectId={project?.id} />
      <ArtifactGallery artifacts={projectArtifacts} visuals={visuals} />
    </main>
  );
}

function CaseTables({ projectId }) {
  const rows = tableData[projectId];
  if (!rows) return null;
  const tables = [rows.logic, rows.structure, rows.evidence];
  return (
    <section className="panel">
      <h2>三个 .md 文件的核心内容</h2>
      <p>三个结构化文件分别承担投资逻辑总纲、页面顺序规划、逐页内容与证据索引功能，并共同指导后续 PPT 图片生成。</p>
      <div className="table-stack">{tables.map((table) => <DataTable table={table} key={table.title} />)}</div>
    </section>
  );
}

function ProjectEvidenceMap({ projectId }) {
  const rows = relationData[projectId];
  if (!rows) return null;
  return <section className="panel"><h2>行业章节与公司章节的前后呼应关系</h2><p>行业页提出“为什么现在有窗口、窗口由什么变量驱动”；公司页必须逐条回应“为什么这个公司能承接这个窗口”，否则行业分析无法转化为投资判断。</p><div className="relation-grid">{rows.map(([industry, company, logic]) => <article className="relation-card" key={industry}><b>{industry}</b><span>对应</span><b>{company}</b><p>{logic}</p></article>)}</div></section>;
}

function DataTable({ table }) {
  return (
    <div className="data-table">
      <h3>{table.title}</h3>
      <div className="table-scroll">
        <table>
          <thead><tr>{table.columns.map((c) => <th key={c}>{c}</th>)}</tr></thead>
          <tbody>{table.rows.map((row, index) => <tr key={index}>{row.map((cell, i) => <td key={i}>{cell}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </div>
  );
}

function VisualGallery({ title, items }) {
  if (!items?.length) return null;
  return <section><h2>{title}</h2><div className="visual-grid">{items.map((item) => <article className="visual-card" key={item.id}><img src={imageSrc(item)} alt={item.title} /><b>{item.title}</b><p>{item.description}</p></article>)}</div></section>;
}

function SectionedVisualGallery({ title, items }) {
  if (!items?.length) return null;
  const sections = [["核心逻辑页", "core"], ["行业章节", "industry"], ["公司章节", "company"], ["财务与风险", "finance-risk"]];
  return <section><h2>{title}</h2>{sections.map(([label, key]) => {
    const seen = new Set();
    const group = items.filter((i) => {
      if (i.section !== key) return false;
      const dedupeKey = i.url || i.dataUrl || i.id;
      if (seen.has(dedupeKey)) return false;
      seen.add(dedupeKey);
      return true;
    });
    if (!group.length) return null;
    return <div key={key} className="visual-section"><h3>{label}</h3><div className="visual-grid">{group.map((item) => <article className="visual-card" key={item.id}><img src={imageSrc(item)} alt={item.title} /><b>{item.title}</b><p>{item.description}</p></article>)}</div></div>;
  })}</section>;
}

function ArtifactGallery({ artifacts, visuals }) {
  if (!artifacts.length) return null;
  return <section><h2>相关产出文件</h2><div className="grid">{artifacts.map((a) => <ArtifactCard artifact={a} visuals={visuals} key={a.id} />)}</div></section>;
}

function ArtifactCard({ artifact, visuals }) {
  const visual = artifact.visualId ? visualById(visuals, artifact.visualId) : null;
  const href = artifact.url || (visual ? imageSrc(visual) : "");
  const thumb = visual ? imageSrc(visual) : artifact.thumbnailUrl;
  const pending = !href || href === "#blob-pending";
  const content = <>
    {thumb ? <img className="thumb" src={thumb} alt={artifact.title} /> : <div className="file">{labels[artifact.displayFileType || artifact.fileType] || artifact.fileType}</div>}
    <b>{artifact.title}</b>
    <small>{artifact.description}</small>
    <Badge blue>{pending ? "暂未公开" : artifact.version || "可预览"}</Badge>
  </>;
  if (pending) return <article className="card pending">{content}</article>;
  return <a className="card" href={href} target="_blank" rel="noreferrer">{content}</a>;
}

function Library({ data }) {
  const [f, setF] = useState({ projectId: "all", fileType: "all" });
  const rows = useMemo(() => data.artifacts.filter((a) => (f.projectId === "all" || a.projectId === f.projectId) && (f.fileType === "all" || a.fileType === f.fileType)), [data.artifacts, f]);
  const types = [...new Set(data.artifacts.map((a) => a.fileType).filter(Boolean))];
  return (
    <main className="page">
      <h1>公开资料库</h1>
      <p>当前版本已把公开资料、PDF 展示版 .md、项目输出图和贴图版 PPT 放入静态资料库，可直接预览或下载。</p>
      <div className="filters">
        <select onChange={(e) => setF({ ...f, projectId: e.target.value })}><option value="all">全部项目</option>{data.cases.map((c) => <option value={c.id} key={c.id}>{c.name}</option>)}</select>
        <select onChange={(e) => setF({ ...f, fileType: e.target.value })}><option value="all">全部类型</option>{types.map((t) => <option key={t}>{t}</option>)}</select>
      </div>
      <div className="grid">{rows.map((a) => <ArtifactCard artifact={a} visuals={data.visuals} key={a.id} />)}</div>
    </main>
  );
}

function UploadPage() {
  const [status, setStatus] = useState("");
  async function submit(e) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const files = [...form.getAll("files")].filter((x) => x?.name);
    try {
      for (const file of files) await upload(file.name, file, { access: "public", handleUploadUrl: "/api/upload-token" });
      setStatus(`已上传到 Vercel Blob：${files.length} 个文件`);
    } catch {
      setStatus("请先在 Vercel 配置 BLOB_READ_WRITE_TOKEN。");
    }
  }
  return <main className="page"><h1>公开上传</h1><form className="panel form" onSubmit={submit}><input name="files" type="file" multiple /><input name="projectId" placeholder="projectId" /><input name="sopStepId" placeholder="sopStepId" /><input name="title" placeholder="标题" /><button>上传到 Vercel Blob</button></form><p>{status}</p></main>;
}

function App() {
  const [page, setPage] = useState("home");
  const [data, setData] = useState({ sop: [], skills: [], cases: [], artifacts: [], visuals: [] });
  useEffect(() => {
    Promise.all([
      fetch("/data/frontend_data_contract.json").then((r) => r.json()),
      fetch("/data/asset_manifest.json").then((r) => r.json()),
      fetch("/data/visual_manifest.json").then((r) => r.json())
    ]).then(([contract, manifest, visualManifest]) => setData({
      sop: contract.sampleData.sopSteps,
      skills: contract.sampleData.skills,
      cases: contract.sampleData.caseProjects,
      artifacts: manifest.artifacts,
      visuals: visualManifest.visuals
    }));
  }, []);
  return <><Header page={page} setPage={setPage} />{page === "home" && <Home data={data} />}{page === "skills" && <Skills skills={data.skills} visuals={data.visuals} />}{page === "cases" && <Cases cases={data.cases} artifacts={data.artifacts} visuals={data.visuals} />}{page === "library" && <Library data={data} />}{page === "upload" && <UploadPage />}</>;
}

createRoot(document.getElementById("root")).render(<App />);
