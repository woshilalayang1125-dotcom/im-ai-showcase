# 行云项目立项报告逐页内容与证据表 v3 自然高密度版

## 0. v3 编制口径

除最终核心风险页外，每页只呈现已有客观事实、事实推演、核心观点和阶段性结论。公司访谈、teaser、产品资料、综合材料与客户访谈中的口径在证据表中标注来源；可见页不写过程性不确定表述。证据表保留内部追溯字段，但不进入画面。
## Slide 1

**标题**：行云卡位 AI 原生推理算力，价值来自低成本有效算力缺口

**灰底判断框**：Agent、多并发、长上下文和企业私有化部署推动推理负载进入容量敏感阶段。行云用大模型原生 GPGPU、LPDDR/未来 NAND 分层显存、成熟制程、标准封装、开放互联、CUDA 深度兼容和推理软件 Infra 形成组合方案，切入国产计算芯片和软件 Infra 交叉位置。

**可见模块**：

| 模块 | 内容 |
|---|---|
| 五条主逻辑 | 行业与模型共振、AI 原生硬件、CUDA 与软件 Infra、产品矩阵商业化、团队与 CATL 卡位 |
| 一条因果链 | Agent 负载 → 模型稀疏化 → 芯片资源重配 → 行云系统方案 → CATL AIDC 卡位 |
| 关键变量 | 流片量产、真实负载、CUDA 迁移、客户订单、融资节奏 |

**主图**：五逻辑环形图，中心为“低成本有效算力缺口”。

**证据表**：

| claim_id | claim | source_type | source_detail | confidence | usage |
|---|---|---|---|---|---|
| S1-C1 | V4 将投资逻辑定义为五条主逻辑。 | local_docx | 行云核心投资逻辑阐述_V4_20260608 | strong | visible |
| S1-C2 | teaser 将公司定位为 Agent Native 的普惠云端推理芯片。 | screenshot_ocr | teaser page 1 | medium | visible |

## Slide 2

**标题**：需求、模型、芯片三侧同向变化，推理硬件进入资源重配阶段

**灰底判断框**：应用侧需要更长上下文和更多并发，模型侧通过 MoE、KV 压缩、MTP、PD 分离重构资源需求，芯片侧受到先进制程、HBM 和先进封装约束。三侧变化共同指向低成本、大容量、可规模交付的推理硬件。

**可见模块**：

| 层级 | 变化 | 推导 |
|---|---|---|
| 需求侧 | Agent、多并发、长上下文、企业私有化 | KV Cache 常驻和 SLO 要求提升 |
| 模型侧 | MoE、KV 压缩、MTP、PD 分离 | 容量扩容和带宽稀疏化 |
| 芯片侧 | HBM/CoWoS/先进制程供给约束 | 成熟制程和低成本显存路径价值上升 |

**主图**：三层因果链图。

**证据表**：

| claim_id | claim | source_type | source_detail | confidence | usage |
|---|---|---|---|---|---|
| S2-C1 | V4 核心判断明确需求侧、模型侧、芯片侧变化。 | local_docx | V4 核心判断 | strong | visible |
| S2-C2 | 综合材料按需求侧、模型侧、芯片侧、行云优势、投资机会展开。 | local_html | 行云综合材料_26.1 | medium | visible |

## Slide 3

**标题**：Agent 使推理从短会话进入常驻、多并发、长上下文负载

**灰底判断框**：Agent 工作负载包含长期在线、多任务处理、长期记忆、工具调用和多用户并发。每个 Agent 对应独立上下文和 KV Cache，容量占用、稳定延迟和持续供给成为推理系统核心约束。

**可见模块**：

| 维度 | Chat 负载 | Agent 负载 |
|---|---|---|
| 会话结构 | 单轮或短上下文 | 多任务、长上下文、持续在线 |
| 资源占用 | 临时 KV | 常驻 KV、长期记忆 |
| 采购指标 | 单次响应成本 | 有效 tokens、SLO、并发、持续供给 |

**主图**：Chat 与 Agent 资源占用对比图。

**证据表**：

| claim_id | claim | source_type | source_detail | confidence | usage |
|---|---|---|---|---|---|
| S3-C1 | teaser 提出 Agent 需求趋势为更长上下文和更多并发数。 | screenshot_ocr | teaser page 1 | medium | visible |
| S3-C2 | 综合材料描述多组 Agent 同时并发、每组上下文更长。 | local_html | 行云综合材料_26.1 | medium | visible |

## Slide 4

**标题**：KV Cache 常驻把容量变成推理基础设施的核心约束

**灰底判断框**：模型权重占用与参数规模相关，KV Cache 占用与模型、上下文长度和并发请求数共同相关。长上下文和多并发放大 KV 容量需求，推理硬件需要大容量、低成本和稳定调度。

**可见模块**：

| 资源 | 影响变量 | 推理含义 |
|---|---|---|
| 权重 | 模型参数量、精度 | 决定基础显存门槛 |
| KV Cache | 上下文长度、并发数、模型结构 | 决定容量扩张和常驻成本 |
| 调度 | 多任务、冷热数据、SLO | 决定实际利用率 |

**主图**：权重 + KV Cache 容量堆叠图。

**证据表**：

| claim_id | claim | source_type | source_detail | confidence | usage |
|---|---|---|---|---|---|
| S4-C1 | 技术 Q&A 说明 KV Cache 与模型、上下文长度、并发请求数相关。 | local_docx | 04 行云相关产品技术Q&A | strong | visible |
| S4-C2 | V4 将 KV Cache 常驻和容量扩张作为推理算力缺口来源。 | local_docx | V4 | strong | visible |

## Slide 5

**标题**：模型企业共同优化 KV 和稀疏化，芯片需求转向容量扩容和带宽稀疏化

**灰底判断框**：DeepSeek、智谱、Kimi、MiniMax、千问围绕 KV Cache 压缩、稀疏化、混合压缩和 V4 方向持续优化。模型侧动作使推理芯片需求从峰值算力扩展到容量、带宽、调度和系统吞吐。

**可见模块**：

| 模型企业 | 动作 | 资源影响 |
|---|---|---|
| DeepSeek | 分层混合压缩，压缩 KV Cache 容量 | 长上下文常驻成本下降 |
| 智谱 | 稀疏化方案 | 降低 KV Cache 成本 |
| Kimi | 线性/弹性混合压缩探索 | 与 V4 优化方向一致 |
| MiniMax | 下一代大概率选择 V4 方向 | 推理资源重配 |
| 千问 | 混合压缩方案 | 降低 KV 资源占用 |

**主图**：模型企业动作矩阵。

**证据表**：

| claim_id | claim | source_type | source_detail | confidence | usage |
|---|---|---|---|---|---|
| S5-C1 | teaser 列示 DeepSeek、智谱、Kimi、MiniMax、千问在 KV 和压缩方向的动作。 | screenshot_ocr | teaser page 1 | medium | visible |
| S5-C2 | V4 逻辑1.2 使用同一组模型企业动作支撑容量扩容与带宽稀疏化。 | local_docx | V4 | medium | visible |

## Slide 6

**标题**：MoE 改变权重与带宽关系，大容量低成本介质进入甜点区

**灰底判断框**：MoE 模型提高总参数规模，激活参数占比下降。推理阶段需要承载更大权重和更长上下文，单 token 实际带宽压力被稀疏化摊薄，大容量、低成本显存介质的价值上升。

**可见模块**：

| 变化 | 资源结果 | 芯片含义 |
|---|---|---|
| 总参数上升 | 权重容量需求上升 | 单卡/少卡大容量重要 |
| 激活比例下降 | 单 token 带宽压力下降 | LPDDR 可进入部分推理场景 |
| 模型稀疏化 | 调度复杂度上升 | 软件 Infra 重要 |

**主图**：MoE 总参数与激活参数示意图。

**证据表**：

| claim_id | claim | source_type | source_detail | confidence | usage |
|---|---|---|---|---|---|
| S6-C1 | 综合材料提出 MoE 使容量需求上升、带宽需求下降。 | local_html | 行云综合材料_26.1 | medium | visible |
| S6-C2 | 现场访谈称算法持续降低单 token 计算强度，有利于 LPDDR/容量优先路线。 | local_docx | 现场访谈 V2 | medium | visible |

## Slide 7

**标题**：PD 分离和 MTP 使推理集群走向异构资源组织

**灰底判断框**：Prefill 偏算力密集，Decode 偏访存密集，KV Cache 偏容量和调度。PD 分离和 MTP 使高算力卡、容量卡、调度软件形成组合，推理集群从全能单节点走向异构资源池。

**可见模块**：

| 阶段 | 资源画像 | 行云承接 |
|---|---|---|
| Prefill | 算力密集 | 高算力卡或混合部署 |
| Decode | 访存/容量密集 | PB100/PB200 容量卡 |
| KV Cache | 常驻容量和调度 | LPDDR/NAND 分层 + 软件 Infra |

**主图**：Prefill/Decode/KV 三段资源分层图。

**证据表**：

| claim_id | claim | source_type | source_detail | confidence | usage |
|---|---|---|---|---|---|
| S7-C1 | 上会报告明确 Prefill 偏算力密集、Decode 偏访存密集。 | local_pptx | 行云集成电路-上会报告 | medium | visible |
| S7-C2 | 现场访谈称混合架构可让高算力卡处理 Prefill、容量卡承接 Decode 和 KV Cache。 | local_docx | 现场访谈 V2 | medium | visible |

## Slide 8

**标题**：推理芯片评价体系从峰值算力转向系统有效吞吐

**灰底判断框**：客户最终感知的是首 token 延迟、TPS、并发、上下文长度、稳定性和单位 token 成本。有效吞吐由芯片、显存、互联、调度和软件版本共同决定。

**可见模块**：

| 指标 | 作用 |
|---|---|
| TTF | 决定首响应体验 |
| TPS | 决定单位时间产出 |
| 并发 | 决定服务能力 |
| 上下文 | 决定容量占用 |
| SLO | 决定企业可用性 |
| 单位 token 成本 | 决定商业化 |

**主图**：系统有效吞吐指标仪表盘。

**证据表**：

| claim_id | claim | source_type | source_detail | confidence | usage |
|---|---|---|---|---|---|
| S8-C1 | 现场访谈强调以 TTF 和 TPS 作为推理系统主要衡量指标。 | local_docx | 现场访谈 V2 | strong | visible |
| S8-C2 | V4 逻辑1.3 指出评价体系从单卡峰值走向系统有效算力。 | local_docx | V4 | strong | visible |

## Slide 9

**标题**：HBM/CoWoS/先进制程路线服务高端需求，成本敏感推理需要第二供给路径

**灰底判断框**：高端训练和高预算推理持续采用 HBM、NVLink、先进封装和先进制程。企业私有云、中小规模模型服务、国产 AIDC 和成本敏感推理需要成熟制程、低成本显存、标准封装和开放互联的供给路径。

**可见模块**：

| 路线 | 资源组织 | 场景 |
|---|---|---|
| 高端闭环 | HBM + CoWoS + NVLink + 先进制程 | 训练、头部推理 |
| 开放微节点 | LPDDR/NAND + 标准封装 + PCIe/以太网 + 成熟制程 | 企业私有云、AIDC、成本敏感推理 |

**主图**：双路径对比图。

**证据表**：

| claim_id | claim | source_type | source_detail | confidence | usage |
|---|---|---|---|---|---|
| S9-C1 | NVIDIA 官方 H200 规格为 141GB HBM3e、4.8TB/s。 | web | NVIDIA H200 official | strong | visible |
| S9-C2 | 综合材料强调 HBM、CoWoS、先进制程供给约束。 | local_html | 行云综合材料_26.1 | medium | visible |

## Slide 10

**标题**：大容量低成本微节点具备重构 AI 推理硬件形态的机会

**灰底判断框**：当显存容量成本下降，推理硬件可通过更多低成本容量节点承接多并发和长上下文。微节点路线用开放硬件、标准互联和软件调度重构 AI 推理基础设施。

**可见模块**：

| 维度 | 微节点路线 |
|---|---|
| 硬件 | 低成本大容量卡、标准 PCIe、标准服务器 |
| 软件 | CUDA 兼容、推理调度、KV 分层 |
| 场景 | 本地 Agent、企业私有云、AIDC 推理集群 |

**主图**：微节点到 AIDC 集群扩展图。

**证据表**：

| claim_id | claim | source_type | source_detail | confidence | usage |
|---|---|---|---|---|---|
| S10-C1 | 尽调版本公司介绍强调微节点路线和低成本显存。 | local_pptx | 尽调版本公司介绍 | medium | visible |
| S10-C2 | 综合材料将行云架构描述为大模型原生架构。 | local_html | 行云综合材料_26.1 | medium | visible |

## Slide 11.1

**标题**：上一轮 AI 芯片玩家的动态揭示同质化、PPAC 与商业化困境

**灰底判断框**：上一轮 AI 芯片公司普遍围绕“比 NVIDIA 或华为更强”“国产替代”“先进制程 PPAC”展开竞争。LLM 推理需求转向容量、带宽、互联和软件栈后，上一代路径在业务场景理解、体系结构匹配和商业化落地上暴露约束。

**可见模块**：

| 维度 | 事实/现象 | 对本报告的承接 |
|---|---|---|
| 同质化竞争 | 宣称比 NVIDIA 或华为更强，团队大厂背景和芯片量产经验趋同 | 回到真实负载定义产品 |
| PPAC 矛盾 | 先进制程带来性能优势，同时受制程和产能约束影响 | 成熟制程与标准封装具备战略价值 |
| 替代式追赶 | 以国产替代和训练卡降维作为主线 | LLM 推理需要重新定义资源配比 |
| 商业化困境 | 云厂商、运营商、地方智算中心的采购逻辑差异较大 | 产品需要明确客户场景和部署形态 |

**主图**：六模块复盘图，对应新增图片 `11.1.png`。

**证据表**：

| claim_id | claim | source_type | source_detail | confidence | usage |
|---|---|---|---|---|---|
| S11A-C1 | 新增图片总结上一轮 AI 芯片玩家存在同质化竞争、PPAC 矛盾、替代式追赶、商业化困境等共性问题。 | local_image | xy_slide_images_v2/11.1.png | medium | visible |
| S11A-C2 | 综合材料将行云路线放在芯片侧供给约束和行云优势之间展开。 | local_html | 行云综合材料_26.1 | medium | notes |

## Slide 11.2

**标题**：上一代推理卡多由训练卡降维而来，存量架构牵引限制 LLM 适配

**灰底判断框**：上一轮 AI 芯片公司多以训练芯片或存量架构为起点，再降维切入推理卡。该路径适配 CNN、视频、云游戏等原有负载时成本较低；进入 LLM 推理后，Transformer、KV Cache、长上下文和多并发改变硬件资源画像。

**可见模块**：

| 观察 | 内容 | 推导 |
|---|---|---|
| 产业链抄作业 | 服务器上下游围绕英伟达份额替代展开 | 竞争容易收敛到同一评价体系 |
| 推理卡降维 | 把原训练卡降维做推理卡 | 边际成本低，但产品定义受存量架构约束 |
| 存量路径牵引 | 云游戏、视频、CNN 等历史负载影响架构和 IO 设计 | LLM 需要重新组织容量、带宽和调度 |
| 代表路径 | Ascend 310 偏高能效，Ascend 910 偏高算力密度 | 推理卡和训练卡的资源重心不同 |

**主图**：上一代产品路径示意，对应新增图片 `11.2.png`。

**证据表**：

| claim_id | claim | source_type | source_detail | confidence | usage |
|---|---|---|---|---|---|
| S11B-C1 | 新增图片说明上一代 AI 芯片玩家多从训练卡或存量架构降维切推理卡。 | local_image | xy_slide_images_v2/11.2.png | medium | visible |
| S11B-C2 | 公开 Ascend 310/910 产品定位体现高能效与高算力密度两类资源重心。 | public_spec | Huawei Ascend product specs | medium | notes |

## Slide 11.3

**标题**：内存-计算芯片进入新战场，Token 成本由容量和带宽共同决定

**灰底判断框**：大模型推理的 Token 成本由内存容量成本与内存带宽成本共同决定。权重是固定占用，所有 token 共享；KV Cache 是动态占用，与上下文长度、并发请求数和模型结构相关。容量与带宽的权衡成为推理芯片产品定义的主线。

**可见模块**：

| 资源 | 占用方式 | 关键变量 |
|---|---|---|
| 权重 Weights | 固定占用、所有 token 共享 | 模型参数量、精度、MoE 总权重 |
| KV Cache | 动态占用、随请求增长 | 上下文长度、并发数、模型结构 |
| 计算 | 激活张量 × 权重张量 | 单 token 算子效率和数据搬运 |
| 存储介质 | 承载权重和 KV | 容量成本、带宽成本、访问延迟 |

**主图**：权重/KV Cache 容量结构图，对应新增图片 `11.3.png`。

**证据表**：

| claim_id | claim | source_type | source_detail | confidence | usage |
|---|---|---|---|---|---|
| S11C-C1 | 新增图片将 Token 成本拆为内存容量成本和内存带宽成本，区分权重固定占用与 KV Cache 动态占用。 | local_image | xy_slide_images_v2/11.3.png | medium | visible |
| S11C-C2 | 技术 Q&A 说明 KV Cache 与模型、上下文长度和并发请求数相关。 | local_docx | 04 行云相关产品技术 Q&A | strong | visible |

## Slide 11.4

**标题**：LLM 推理芯片需要在容量、带宽、互联与算力之间做系统级 Tradeoff

**灰底判断框**：LLM 推理芯片的核心不是单点最优，而是在内存容量、内存带宽、互联带宽和算力之间形成系统级 Tradeoff。容量大通常对应带宽低，带宽高通常对应容量小；合理产品定义需要同时覆盖 100GB-1TB 级容量、Token 质量、TBps/$ 带宽成本和节点间互联效率。

**可见模块**：

| 维度 | 内容 | 产品含义 |
|---|---|---|
| 内存容量尺度 | 权重固定占用，KV 随上下文和并发增长 | 100GB-1TB 是高质量推理的关键区间 |
| Token 质量 | 不能只看 token/$ | TBps/$ 更能反映同质量 token 的带宽成本 |
| 带宽/容量权衡 | HBM、GDDR、LPDDR、DDR5 位于不同容量-带宽区间 | 介质选择决定成本和可扩展性 |
| 互联带宽 | 节点过多会造成计算拥塞 | 微节点需要互联和调度配套 |

**主图**：容量-带宽坐标图，对应新增图片 `11.4.png`。

**证据表**：

| claim_id | claim | source_type | source_detail | confidence | usage |
|---|---|---|---|---|---|
| S11D-C1 | 新增图片提出 LLM 推理芯片需要在内存容量、内存带宽、互联带宽和算力之间做系统级 Tradeoff。 | local_image | xy_slide_images_v2/11.4.png | medium | visible |
| S11D-C2 | 现场访谈将推理约束归纳为容量、带宽、算力、互联的综合约束。 | local_docx | 现场访谈 V2 | strong | visible |
## Slide 11

**标题**：行云从真实推理负载反推硬件资源配比

**灰底判断框**：行云先拆解 prefill、decode、KV Cache、MoE 调度、MTP 和多任务驻留的资源天花板，再定义算力、容量、带宽、互联和软件栈配置。该方法与 Agent Native 推理负载匹配。

**可见模块**：

| 负载模块 | 资源需求 | 产品映射 |
|---|---|---|
| Prefill | 算力、带宽 | 混合部署/高算力资源 |
| Decode | 容量、访存 | PB100/PB200 |
| KV Cache | 容量、调度 | LPDDR/NAND 分层 |
| MoE/MTP | 调度、算子 | 推理软件 Infra |

**主图**：负载到资源映射图。

**证据表**：

| claim_id | claim | source_type | source_detail | confidence | usage |
|---|---|---|---|---|---|
| S11-C1 | 现场访谈称公司先计算业务负载资源天花板，再反推硬件与软件资源比例。 | local_docx | 现场访谈 V2 | strong | visible |
| S11-C2 | V4 逻辑2.1 支持从真实推理负载反推硬件资源配比。 | local_docx | V4 | strong | visible |

## Slide 12

**标题**：LPDDR/未来 NAND 分层显存形成容量成本优势

**灰底判断框**：推理负载中的权重、KV Cache 和长上下文对容量高度敏感。行云第一代用 LPDDR 提供大容量显存，未来 NAND-as-VRAM 承接温冷数据和长上下文缓存，形成分层显存池。

**可见模块**：

| 介质 | 角色 | 价值 |
|---|---|---|
| HBM | 高带宽显存 | 高端训练/头部推理 |
| LPDDR | 大容量低成本显存 | 行云第一代容量底座 |
| NAND | 极低成本温冷数据介质 | 后续降本空间 |

**主图**：HBM-LPDDR-NAND 分层显存阶梯图。

**证据表**：

| claim_id | claim | source_type | source_detail | confidence | usage |
|---|---|---|---|---|---|
| S12-C1 | teaser 称行云通过高速接口互联多颗 LPDDR、无需先进封装、无需 HBM。 | screenshot_ocr | teaser page 1 | medium | visible |
| S12-C2 | 综合材料提出 HBM 到 LPDDR 再到 NAND 的降本路径。 | local_html | 行云综合材料_26.1 | medium | visible |

## Slide 13

**标题**：成熟制程和标准封装提升供给弹性，8nm 量产口径支撑供给弹性

**灰底判断框**：行云路线依赖成熟制程、标准封装、LPDDR 颗粒、标准互联和服务器生态。teaser 披露 2027 年量产采用三星 8nm 制程，当前芯片晶体管数量贴合 300 亿合规上限设计，该路线用成熟制程和标准封装换取供给弹性，并与低成本大容量推理硬件定位一致。

**可见模块**：

| 环节 | 行云口径 |
|---|---|
| 制程 | 公司访谈口径为对外 12nm、实际三星 8nm；teaser 口径为 2027 年量产采用三星 8nm |
| 封装 | 标准 2D/FCBGA 方向 |
| 显存 | LPDDR5x，多通道互联 |
| 量产 | teaser 口径为 2027 年量产 |

**主图**：供应链路径图。

**证据表**：

| claim_id | claim | source_type | source_detail | confidence | usage |
|---|---|---|---|---|---|
| S13-C1 | teaser 称 2027 年量产，采用三星 8nm 制程。 | screenshot_ocr | teaser page 1 | medium | visible |
| S13-C2 | 技术 Q&A 提出 12nm、LPDDR、FCBGA/标准 2D 封装等方向。 | local_docx | 04 技术 Q&A | medium | visible |
| S13-C3 | 现场访谈称对外 12nm、实际三星 8nm 口径。 | local_docx | 现场访谈 V2 | medium | notes |

## Slide 14

**标题**：PB100/PB200 以大显存、标准 PCIe 和 CUDA 兼容形成产品入口

**灰底判断框**：PB100/PB200 通过大显存、XYlink、PCIe 5.0 P2P、标准卡形态和 CUDA 兼容进入开发者、企业私有云和模型公司推理场景。其产品定义直接对应长上下文、多并发、KV Cache 常驻和低成本部署需求。

**可见模块**：

| 产品 | 显存容量口径 | 互联/接口 | 场景 |
|---|---|---|---|
| PB100 | 112GB/672GB | XYlink 512GB/s、PCIe 5.0 P2P | 消费级/专业级推理 |
| PB200 | 288GB/864GB | XYlink 512GB/s、PCIe P2P | 专业级推理 |

**主图**：PB100/PB200 产品卡片。

**证据表**：

| claim_id | claim | source_type | source_detail | confidence | usage |
|---|---|---|---|---|---|
| S14-C1 | GPU 产品介绍列示 PB100 显存容量 112GB/672GB、XYlink 512GB/s、PCIe 5.0 P2P。 | local_pptx | 03 GPU产品介绍 | strong | visible |
| S14-C2 | GPU 产品介绍列示 PB200 显存容量 288GB/864GB、XYlink 512GB/s。 | local_pptx | 03 GPU产品介绍 | strong | visible |

## Slide 15

**标题**：分布式高性能访存架构把容量、带宽和互联扩展做成硬件端壁垒

**灰底判断框**：行云 xPU 架构以 Substrate 作为互联层，将逻辑单元做多做小并以分布式方式封装；每颗内存颗粒独立连接逻辑单元，以数量扩展容量、以独立通道提升带宽、以统一互联降低层级复杂度。该硬件架构与 PB100/PB200 从单卡到集群的产品矩阵相互支撑。

**可见模块**：

| 架构环节 | 行云设计 | 价值 |
|---|---|---|
| Substrate 互联 | 作为统一互联层 | 降低多层封装互联复杂度 |
| 分布式封装 | 逻辑单元做多做小 | 提升组合弹性和扩展能力 |
| 独立内存通道 | 每颗内存颗粒独立连接逻辑单元 | 容量按颗粒数量扩展、带宽按通道数量提升 |
| 标准形态 | PCIe 卡、4/8 卡服务器、256/512 卡集群 | 承接 POC、私有云和 AIDC 推理底座 |

**主图**：从单卡到集群的阶梯矩阵。

**证据表**：

| claim_id | claim | source_type | source_detail | confidence | usage |
|---|---|---|---|---|---|
| S15-C1 | GPU 产品介绍列示 PB100 4卡、8卡服务器和 NV 混合部署形态。 | local_pptx | 03 GPU产品介绍 | strong | visible |
| S15-C2 | GPU 产品介绍列示 PB100 256/512 卡集群配置。 | local_pptx | 03 GPU产品介绍 | strong | visible |

## Slide 16

**标题**：单卡/双卡本地满血与微节点集群共同打开独特市场入口

**灰底判断框**：行云产品覆盖两类入口：本地侧单卡/双卡运行高质量大模型，集群侧通过 PB100 微节点形成更大容量池和更多节点。公司口径显示，在相近预算下，64/128×PB100 微节点相对 8×H200 具备更高总显存容量和系统吞吐，体现容量路线的经济性。

**可见模块**：

| 指标 | 8×H200 基线 | 64×PB100 微节点 | 128×PB100 |
|---|---:|---:|---:|
| 总显存容量 | 1,128GB | 14,336GB | 28,672GB |
| 总显存带宽 | 38.4TB/s | 91.7TB/s | 183.4TB/s |
| 管理层吞吐口径 | 约 3K tokens/s | 约 46.9K tokens/s | 约 179K tokens/s |
| 价格口径 | 约 200 万元 | 约 200 万元 | 约 400 万元 |

**主图**：H200 与 PB100 微节点对比表。

**证据表**：

| claim_id | claim | source_type | source_detail | confidence | usage |
|---|---|---|---|---|---|
| S16-C1 | 现场访谈表给出 8×H200、64×PB100、128×PB100 对比。 | local_docx | 现场访谈 V2 Table 3 | medium | visible |
| S16-C2 | NVIDIA 官方 H200 规格用于校验单卡显存和带宽。 | web | NVIDIA H200 official | strong | notes |

## Slide 17

**标题**：CUDA 深度兼容降低客户迁移门槛

**灰底判断框**：存量模型、算子、框架、脚本和工程工具大量沉淀在 CUDA 生态。行云围绕 CUDA C/PTX、API/Binary、主流库、框架、调试和性能分析工具构建 XYCuda，降低客户试用和迁移成本。

**可见模块**：

| 层级 | 交付内容 |
|---|---|
| 编程模型 | CUDA C、PTX |
| 库 | cuDNN、cuBLAS、NCCL 等价能力 |
| 框架 | PyTorch、TensorFlow |
| 工具 | Debugger、Profiler、Sanitizer |
| Runtime | Driver、Runtime、调度 |

**主图**：CUDA 兼容栈分层图。

**证据表**：

| claim_id | claim | source_type | source_detail | confidence | usage |
|---|---|---|---|---|---|
| S17-C1 | GPU 产品介绍列示 XYCuda、CUDA_HOME、PyTorch/TensorFlow、PTX/SASS 语义兼容。 | local_pptx | 03 GPU产品介绍 | medium | visible |
| S17-C2 | 竞品对比材料称源代码级 CUDA 兼容和 PyTorch/TF 跑通是 PB100 核心优势。 | local_pdf | 02 竞品对比 | medium | visible |
| S17-C3 | 上会报告列示 CUDA SDK 全套工具。 | local_pptx | 行云集成电路-上会报告 | medium | visible |

## Slide 18

**标题**：编译器、算子和 profiling 工具链把硬件规格转化为可用性能

**灰底判断框**：推理性能瓶颈大量存在于 Kernel、编译器优化、调试、profiling、运行时调度和模型特定算子。行云团队围绕 CUDA kernel、SASS ISA、GPU 微架构和工具链形成性能释放能力。

**可见模块**：

| 工具链环节 | 作用 |
|---|---|
| Compiler | 源码到硬件执行映射 |
| Kernel | 模型算子性能 |
| Runtime | 任务调度和资源管理 |
| Profiler | 性能瓶颈定位 |
| Simulator/Test | 流片前验证 |

**主图**：工具链闭环图。

**证据表**：

| claim_id | claim | source_type | source_detail | confidence | usage |
|---|---|---|---|---|---|
| S18-C1 | 编译器 leader 简历显示其负责 CUDA kernel 性能优化、GPU 微架构研究和 SASS ISA toolchain。 | local_pdf | CV-软件-编译器及工具链 | strong | visible |
| S18-C2 | 现场访谈提到仿真、调试、profile、性能建模和测试工具链。 | local_docx | 现场访谈 V2 | medium | visible |

## Slide 19

**标题**：推理软件 Infra 组织 PD、KV、MoE、MTP 和多任务驻留

**灰底判断框**：推理软件 Infra 把硬件容量、带宽、算力和互联组织成稳定 SLO。行云软件栈覆盖 PD 分离、KV Cache 分层、MoE 调度、MTP、多任务驻留、冷热实例切换和性能建模。

**可见模块**：

| 模块 | 输出 |
|---|---|
| PD 分离 | 资源异构 |
| KV 分层 | 容量成本优化 |
| MoE 调度 | 专家路由效率 |
| MTP | Decode 吞吐提升 |
| 多任务驻留 | 并发稳定性 |

**主图**：推理调度闭环图。

**证据表**：

| claim_id | claim | source_type | source_detail | confidence | usage |
|---|---|---|---|---|---|
| S19-C1 | 现场访谈将软件 Infra 定义为硬件交付配套能力。 | local_docx | 现场访谈 V2 | strong | visible |
| S19-C2 | V4 逻辑3.3 支持推理软件 Infra 覆盖核心优化环节。 | local_docx | V4 | strong | visible |

## Slide 20.1

**标题**：产品硬件端壁垒来自分布式封装、独立内存通道和 Substrate 统一互联

**灰底判断框**：传统芯片架构受 Chip-Wafer-Substrate 三层同构封装约束，容量和带宽扩展受面积与封装限制。行云分布式高性能访存架构以 Substrate 作为互联介质，将多颗内存颗粒独立连接逻辑单元，通过数量扩展容量、通过独立通道提升带宽，并降低互联层级和延迟。

**可见模块**：

| 对比维度 | 传统架构 | 行云分布式架构 |
|---|---|---|
| 容量扩展 | 受芯片面积与封装限制 | 按需增加内存颗粒，线性扩展容量 |
| 带宽扩展 | 受封装引脚与通道数量限制 | 多通道独立并行，带宽按需提升 |
| 互联方式 | 多层封装互联，层级多、延迟高 | Substrate 统一互联，层级少、延迟低 |
| 架构弹性 | 单芯片架构，扩展性较弱 | 分布式封装，组合弹性强 |

**主图**：硬件架构对比图，对应新增图片 `20.1.png`。

**证据表**：

| claim_id | claim | source_type | source_detail | confidence | usage |
|---|---|---|---|---|---|
| S20A-C1 | 新增图片说明行云 xPU 以 Substrate 作为互联层，逻辑单元分布式封装，内存颗粒独立连接逻辑单元。 | local_image | xy_slide_images_v2/20.1.png | medium | visible |
| S20A-C2 | 综合材料强调大模型原生架构通过资源池化、非对称弹性和标准 infra 提升扩展能力。 | local_html | 行云综合材料_26.1 | medium | visible |

## Slide 20.2

**标题**：产品软件端壁垒来自 CUDA 层 SDK 全套工具链与框架接入

**灰底判断框**：客户迁移的直接挑战是让上层 TensorFlow、PyTorch、算子库、模型和应用接入新硬件。行云软件端目标是提供适配底层硬件与上层算法的 CUDA 层 SDK 全套工具链，使开发者可把既有生态连接到行云平台。

**可见模块**：

| 软件层级 | 现状 | 行云方案 |
|---|---|---|
| 应用/模型 | Copilot 等应用与开源/闭源模型依赖主流框架 | 保持模型和应用侧接入路径 |
| 框架 | TensorFlow/PyTorch 是开发者入口 | 对接主流框架与算子库 |
| CUDA 层 | 存量生态围绕 NVIDIA CUDA 构建 | 行云 CUDA 兼容层承接驱动、API、工具链 |
| 芯片 | 华为偏全栈自研，NVIDIA 开放体系成熟 | 行云通过 CUDA 兼容降低迁移与开发成本 |

**主图**：软件栈分层图，对应新增图片 `20.2.png`。

**证据表**：

| claim_id | claim | source_type | source_detail | confidence | usage |
|---|---|---|---|---|---|
| S20B-C1 | 新增图片说明软件端挑战是提供适配底层硬件与上层算法的 CUDA 层 SDK 全套工具链。 | local_image | xy_slide_images_v2/20.2.png | medium | visible |
| S20B-C2 | 产品资料列示 XYCuda、PyTorch/TensorFlow、PTX/SASS 语义兼容等能力。 | local_pptx | 03 行云GPU产品介绍_外发 | strong | visible |

## Slide 20.3

**标题**：CUDA 兼容需要顶层设计牵引驱动、运行时、编译器和加速库协同

**灰底判断框**：软件兼容效果取决于芯片架构、顶层设计、GPU 团队和软件团队的全链条协同。行云 CUDA 兼容方案覆盖基础软件、编译工具和加速计算库，对标 NVIDIA CUDA Driver、Runtime、NVCC、CUDA-GDB、NVPROF、compute-sanitizer、cuBLAS、cuDNN、cuRAND、cuFFT 和 NCCL。

**可见模块**：

| 模块 | 对标对象 | 作用 |
|---|---|---|
| 基础软件 | CUDA Driver、Runtime、NVIDIA ML | 设备管理与运行时承接 |
| 编译工具 | NVCC、CUDA-GDB、NVPROF、compute-sanitizer | 编译、调试、性能分析和错误检测 |
| 加速计算库 | cuBLAS、cuDNN、cuRAND、cuFFT、NCCL | 线代、深度学习、随机数、傅里叶变换和集合通信 |
| 组织能力 | 懂 NVIDIA、懂 CUDA、懂 GPU 的团队 | 保证全链条围绕兼容目标协同 |

**主图**：CUDA 兼容模块图，对应新增图片 `20.3.png`。

**证据表**：

| claim_id | claim | source_type | source_detail | confidence | usage |
|---|---|---|---|---|---|
| S20C-C1 | 新增图片列示行云 CUDA 兼容方案覆盖 Driver、Runtime、编译器、调试器、性能分析工具和加速计算库。 | local_image | xy_slide_images_v2/20.3.png | medium | visible |
| S20C-C2 | 上会报告列示 Driver、Runtime、Compiler、Debugger、Profiler、Sanitizer 等 CUDA SDK 工具。 | local_pptx | 行云集成电路-上会报告 | medium | visible |

## Slide 20.4

**标题**：两代产品分别服务成本优先与质量优先场景，形成商业分层

**灰底判断框**：大模型商业探索将在成本与 Token 质量之间持续分化。行云规划中第一代产品偏成本优先，面向垂域小模型和低成本设备 Scale up；第二代产品偏质量优先，面向通用大模型和高端系统 Cost down。两代产品共同覆盖低成本普及与高质量推理两类需求。

**可见模块**：

| 维度 | 第一代产品 | 第二代产品 |
|---|---:|---:|
| 上市时间 | 2026 年初 | 2026 年底 |
| 架构/形态 | GPGPU + 封装内分布式，标准 PCIe 计算卡 | GPGPU + 封装内分布式，标准 PCIe 计算卡 |
| 显存容量 | 300-400GB | 600-800GB |
| 显存带宽 | 1-2TB/s | 20-40TB/s |
| 目标市场 | 垂域小模型、成本优先 | 通用大模型、质量优先 |
| BOM 成本 | 约 1 万元出头 | 约 12 万元左右 |

**主图**：两代产品规划表，对应新增图片 `20.4.png`。

**证据表**：

| claim_id | claim | source_type | source_detail | confidence | usage |
|---|---|---|---|---|---|
| S20D-C1 | 新增图片给出第一代和第二代产品在上市时间、显存容量、带宽、市场对标、工艺、内存类型和 BOM 成本上的规划口径。 | local_image | xy_slide_images_v2/20.4.png | medium | visible |
| S20D-C2 | 综合材料将行云产品路线放在成本优先与质量优先两类大模型需求分化中讨论。 | local_html | 行云综合材料_26.1 | medium | visible |
## Slide 20

**标题**：竞品差异集中在大显存、CUDA 迁移和软硬件共定义

**灰底判断框**：行云面对 NVIDIA、华为、国产 GPU、纯软件 Infra、CPU/一体机和其他新架构路线。其差异点集中在大显存低成本、CUDA 迁移入口、推理负载反推硬件和软件调度配套。

**可见模块**：

| 路线 | 主要优势 | 行云差异 |
|---|---|---|
| NVIDIA | 高端闭环生态 | 成本敏感推理和开放微节点 |
| 华为 | 垂直交付体系 | 开放卡和底层资源供应 |
| 国产 GPU | 国产化和数据中心交付 | 大显存 + CUDA 迁移 |
| 纯软件 Infra | 提升存量硬件利用率 | 自有硬件资源配比 + 软件栈 |

**主图**：路线竞争矩阵。

**证据表**：

| claim_id | claim | source_type | source_detail | confidence | usage |
|---|---|---|---|---|---|
| S20-C1 | 竞品对比材料逐项比较华为、寒武纪、壁仞、海光、摩尔线程、沐曦、昆仑芯等。 | local_pdf | 02 竞品对比 | medium | visible |
| S20-C2 | 现场访谈表对 NVIDIA、华为、国产 GPU、纯软件 Infra 等路线做判断。 | local_docx | 现场访谈 V2 | medium | visible |

## Slide 21

**标题**：褐蚁 POC 验证本地高质量模型路径

**灰底判断框**：褐蚁工作站通过 CPU+GPU/DDR 方案验证本地运行高质量大模型体验，展示 DDR/组装机路径在长上下文和高质量模型推理上的工程可行性，为自研芯片产品提供需求和工程反馈。

**可见模块**：

| 指标 | 公司材料口径 |
|---|---|
| 价格 | 约 10 万元价位 |
| 模型 | DeepSeek R1/V3 671B FP8、Kimi K2 约 1000B FP8、Qwen 235B、Qwen-Coder 480B |
| 体验 | 对话速度 20TPS 以上 |
| Prefill | 20K 上下文 prefill 18 秒以内 |

**主图**：POC 证据链。

**证据表**：

| claim_id | claim | source_type | source_detail | confidence | usage |
|---|---|---|---|---|---|
| S21-C1 | 尽调版本公司介绍给出褐蚁 POC 模型和性能口径。 | local_pptx | 尽调版本公司介绍 slide 28 | medium | visible |
| S21-C2 | HEYI/褐蚁材料介绍本地大模型工作站定位。 | local_pptx | 褐蚁AI工作站产品手册 | medium | notes |

## Slide 22

**标题**：智谱、Kimi 与多类产业主体提供早期需求牵引

**灰底判断框**：行云材料显示公司深度绑定智谱、Kimi，并获得智谱投资；客户访谈覆盖 KIMI、深言、百川、字节 infra、爱诗等；现场访谈出现模型公司、云服务商、数据中心、能源集团、产业资本和模组/服务器伙伴线索。

**可见模块**：

| 类型 | 主体/材料线索 | 作用 |
|---|---|---|
| 模型公司 | 智谱、Kimi、百川、深言、爱诗 | 需求定义、POC、生态牵引 |
| 大厂 infra | 字节 infra | 真实负载与工程反馈 |
| 产业方 | CATL、能源/数据中心、倚维等 | AIDC 与交付资源 |

**主图**：客户资源分层图，使用类别和阶段，不堆 logo。

**证据表**：

| claim_id | claim | source_type | source_detail | confidence | usage |
|---|---|---|---|---|---|
| S22-C1 | teaser 称公司深度绑定智谱、Kimi，并获得智谱投资。 | screenshot_ocr | teaser page 1 | medium | visible |
| S22-C2 | 客户访谈材料包含 KIMI、深言、百川、字节 infra、爱诗。 | local_docx/pdf | 客户访谈纪要 | strong | notes |
| S22-C3 | 现场访谈出现智谱、Kimi、B站、米哈游、CATL、倚维等主体。 | local_docx | 现场访谈 V2 | medium | notes |

## Slide 23

**标题**：团队稀缺性来自模型 Infra、CUDA、GPU 微架构和量产工程组合

**灰底判断框**：行云团队覆盖清华体系结构、华为昇腾编译器、CUDA 兼容、海思/展锐/地平线量产经验、封装后端验证和推理 Infra。跨域能力与 AI 原生推理硬件的系统工程属性匹配。

**可见模块**：

| 能力 | 事实 |
|---|---|
| 创始人 | 季宇，清华物理本科、计算机体系结构博士，华为海思昇腾编译器/CUDA 兼容相关工作 |
| 联合创始人 | 余洪敏，10 余款芯片量产经验，曾任地平线征程产品线负责人 |
| 首席科学家 | 张悠慧，清华体系结构方向 |
| 组织 | teaser 口径团队 140 人、研发 130+ |

**主图**：团队能力拼图。

**证据表**：

| claim_id | claim | source_type | source_detail | confidence | usage |
|---|---|---|---|---|---|
| S23-C1 | teaser 给出团队 140 人、研发 130+、创始人与联合创始人履历。 | screenshot_ocr | teaser page 1 | medium | visible |
| S23-C2 | 研发 leader 简历覆盖 CUDA、编译器、封装、架构、后端、设计和验证。 | local_pdf | 研发 leader 简历 | strong | notes |
| S23-C3 | 现场访谈称研发组织约 170 人、十余个软硬件部门。 | local_docx | 现场访谈 V2 | medium | notes |

## Slide 24

**标题**：CATL 可在 AIDC 中补齐算力芯片与推理软件 Infra 环节

**灰底判断框**：CATL 在能源、电力、绿电、储能、智算中心和产业客户侧具备资源基础。行云产品若完成交付，可补齐国产算力芯片和推理软件 Infra，使能源侧、算力侧和需求侧形成连接。

**可见模块**：

| AIDC 环节 | CATL 资源 | 行云补位 |
|---|---|---|
| 能源侧 | 电力、绿电、储能 | 推理算力消纳场景 |
| 算力侧 | 智算中心 | 国产推理芯片和软件 Infra |
| 需求侧 | 产业客户、模型企业 | 低成本推理供给 |

**主图**：AIDC 产业链卡位图。

**证据表**：

| claim_id | claim | source_type | source_detail | confidence | usage |
|---|---|---|---|---|---|
| S24-C1 | V4 认为 CATL 战略价值体现在 AIDC 产业链补链。 | local_docx | V4 最终投资结论 | strong | visible |
| S24-C2 | 现场访谈指出产业方合作重点为智算中心、电厂、绿电、储能和终端需求。 | local_docx | 现场访谈 V2 | medium | visible |
| S24-C3 | teaser 称 CATL 可领投 1.5 亿元。 | screenshot_ocr | teaser page 1 | medium | notes |

## Slide 25

**标题**：早期财务体现芯片研发投入属性，收入兑现取决于量产和客户导入

**灰底判断框**：公司处于早期研发和产品化阶段，当前收入规模较小、净利润为负。后续财务表现取决于流片、工程样片、小批量验证、量产备货、客户订单和销售回款。

**可见模块**：

| 指标 | teaser 口径 |
|---|---:|
| 2025 年收入 | 201 万元 |
| 2025 年净利润 | -6429 万元 |
| 当前阶段 | 早期阶段，暂无规模收入和利润 |

**主图**：研发投入到收入兑现阶段图。

**证据表**：

| claim_id | claim | source_type | source_detail | confidence | usage |
|---|---|---|---|---|---|
| S25-C1 | teaser 称 2025 年收入 201 万元、净利润 -6429 万元。 | screenshot_ocr | teaser page 1 | medium | visible |
| S25-C2 | 财务尽调涵盖 2024 年、2025 年和 2026 年 1 月财务数据。 | local_pdf | 财务尽调报告 | strong | notes |

## Slide 26

**标题**：融资节奏与流片、工程样片、量产备货直接相关

**灰底判断框**：行云已累计融资约 7 亿元，当前账面资金 4.51 亿元，上一轮投后估值 13.5 亿元。后续融资服务于芯片开发、流片、工程样片、客户 POC 和量产备货。

**可见模块**：

| 融资/资金 | teaser 口径 |
|---|---|
| 累计融资 | 约 7 亿元 |
| 账面资金 | 4.51 亿元 |
| 上一轮 | Pre-A 轮，2025 年 9 月确定，近期交割 |
| 投后估值 | 13.5 亿元 |
| 当前融资 | 20 亿战略轮、40 亿财务轮；战略轮单方不超过 2 亿；CATL 可领投 1.5 亿 |

**主图**：融资时间轴 + 产品里程碑。

**证据表**：

| claim_id | claim | source_type | source_detail | confidence | usage |
|---|---|---|---|---|---|
| S26-C1 | teaser 给出累计融资、账面现金、上一轮估值和当前融资口径。 | screenshot_ocr | teaser page 1 | medium | visible |
| S26-C2 | 财务尽调列示多笔投资款和增资款。 | local_pdf | 财务尽调报告 | strong | notes |

## Slide 27

**标题**：估值空间由当前轮定价、国产芯片参照和全球 AI 原生算力上限共同构成

**灰底判断框**：行云当前投后估值为 13.5 亿元。估值空间来自国产 AI 芯片公司资本市场参照、xAI/Tesla AI5 对低成本推理路线的方向印证，以及行云在 CUDA 兼容、大容量显存和推理 Infra 交叉位置的稀缺性。

**可见模块**：

| 层级 | 含义 | 样本 |
|---|---|---|
| 当前轮定价 | 早期芯片项目价格 | 行云 13.5 亿元投后 |
| 国内参照 | 国产 AI 芯片资本市场空间 | 寒武纪等 |
| 全球上限 | AI 原生算力平台空间 | xAI/Tesla AI5 路线 |

**主图**：估值分层图。

**证据表**：

| claim_id | claim | source_type | source_detail | confidence | usage |
|---|---|---|---|---|---|
| S27-C1 | teaser 称行云投后估值 13.5 亿元。 | screenshot_ocr | teaser page 1 | medium | visible |
| S27-C2 | 综合材料使用 xAI、寒武纪、行云估值进行空间对标。 | local_html | 行云综合材料_26.1 | weak | notes |

## Slide 28

**标题**：核心风险集中在流片量产、真实负载、CUDA/IP、供应链、客户商业化和融资现金流

**灰底判断框**：行云价值建立在技术路线、产品交付、生态迁移、客户导入和资金节奏共同兑现的基础上。核心风险对应工程验证、性能复现、合规边界、供应链锁定、订单转化和资金消耗。

**可见模块**：

| 风险 | 影响 |
|---|---|
| 流片与量产 | 决定收入阶段到来时间 |
| 真实负载性能 | 决定客户 POC 和订单转化 |
| CUDA/IP | 决定迁移成本和合规部署 |
| 供应链 | 决定成本、交付和规模化 |
| 客户商业化 | 决定收入质量 |
| 融资现金流 | 决定研发和备货安全边际 |

**主图**：风险矩阵。

**证据表**：

| claim_id | claim | source_type | source_detail | confidence | usage |
|---|---|---|---|---|---|
| S28-C1 | V4 风险表覆盖流片量产、真实负载、CUDA/IP、供应链、客户商业化、竞争价格、融资现金流。 | local_docx | V4 风险表 | strong | visible |
| S28-C2 | 现场访谈强调性能、功耗、回本周期、单卡成本、系统价格均需明确模型、batch、上下文、并发、精度、软件版本、供货条件。 | local_docx | 现场访谈 V2 | strong | notes |

## Appendix A. Teaser OCR 摘要

| 模块 | OCR 摘要 |
|---|---|
| 公司定位 | 公司成立于 2023 年 8 月，创始人季宇，位于北京；定位“大模型通用云端推理芯片”，专注大模型场景 Agent Native 推理芯片。 |
| 产品 | PB100 消费级/专业级、PB200 专业级推理芯片，以及多卡服务器集群解决方案。 |
| 客户/生态 | 公司深度绑定智谱、Kimi，并获得智谱投资。 |
| 团队 | 员工 140 人、研发 130+；季宇为清华物理本科、计算机体系结构博士，曾在华为海思图灵架构部负责昇腾处理器编译器和 CUDA 兼容；余洪敏具备 10 余款芯片量产经验，曾任地平线征程产品线负责人。 |
| 技术路线 | 针对超长上下文和多并发，通过高速接口互联多颗 LPDDR，无需先进封装和 HBM，形成低成本、供给风险低、稳定交付优势。DeepSeek V4 发布后所揭示芯片设计方向与行云架构高度吻合。 |
| 性能与成本 | teaser 称单路 GLM-5.1 满血版推理并发下，行业主流硬件方案单并发折算成本 3-5 万元；采用行云方案单路并发折算硬件成本约 3700 元，DeepSeek V4 模型规格适配后单并发成本可进一步下探。 |
| 产品进度 | 预计 2026Q3 完成全部开发工作；2027 年量产，采用三星 8nm 制程；当前芯片晶体管数量严格贴合 300 亿合规上限设计。 |
| 财务 | 2025 年收入 201 万元，净利润 -6429 万元。 |
| 融资 | 累计融资约 7 亿元，当前账面资金 4.51 亿元；上一轮 Pre-A 轮融资于 2025 年 9 月确定，近期交割，投后估值 13.5 亿元；当前推进 20 亿战略轮和 40 亿财务轮融资，CATL 可领投 1.5 亿元。 |

## Appendix B. 重点口径证据边界

| 口径 | v2 处理 |
|---|---|
| 8nm/12nm | 可见页展示 teaser 8nm 量产口径和技术 Q&A/现场访谈中的 12nm/8nm 差异，证据表标注来源。 |
| H200 vs PB100 15 倍吞吐 | 可见页使用现场访谈表格数字，标注为管理层/公司口径。 |
| 0.5-1 年回本 | 不作为独立结论页，纳入 TCO/风险和敏感性口径。 |
| 季度 10 万片产能 | v2 未作为可见 Fact，当前抽取材料和 teaser 截图未定位到对应强证据。 |
| 客户 | 可见页使用客户类型和来源，不堆未经授权或未分层 logo。 |


