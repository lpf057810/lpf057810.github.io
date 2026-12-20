import type { T } from "./profile";

export type Project = {
  slug: string;
  eyebrow: T;
  title: T;
  period: string;
  tags: string[];
  summary: T;
  challenge: T;
  design: T[];
  outcome: T;
  link?: { label: T; href: T };
  figureCaption: T;
  figure: "platform" | "workbench" | "modules" | "clinical" | "spatial";
};

export const projects: Project[] = [
  {
    slug: "ai-platform",
    eyebrow: { en: "Systems Architecture · Agentic Workflow", zh: "系统架构 · 契约驱动执行引擎" },
    title: { en: "Contract-Driven Agentic Workflow Engine for Multi-Omics", zh: "契约驱动的多组学智能体执行引擎" },
    period: "2026",
    tags: ["Python", "Go", "TypeScript", "JSON Schema", "Multi-Agent", "systemd"],
    summary: {
      en: "Production multi-user execution engine compiling study plans into schema-constrained DAGs, isolating concurrent runs at the OS level, and driving 179 analysis modules from raw data to auditable DOCX/HTML reports.",
      zh: "面向严肃科研计算的多用户执行引擎：将研究方案编译为受契约约束的任务图，在操作系统层面隔离并发作业，驱动 179 个分析模块完成从原始数据到可审计 DOCX/HTML 报告的全流程。",
    },
    challenge: {
      en: "Unconstrained ReAct-style LLM agents fail silently in multi-omics pipelines through threshold drift, cross-stage lineage breakage, cross-user credential bleed, and destructive restarts of long-running R/Python jobs.",
      zh: "自由发挥式 ReAct 代理在多组学长流程中极易出现阈值静默漂移、上下游血缘断裂、多账号凭据串号，以及发版重启误杀在途计算作业等隐性故障。",
    },
    design: [
      {
        en: "Trade-off — Compiled DAGs vs. free-form chat loops: a Plan Compiler locks 4-phase milestones, Decision Gates, Adopted-Run side-by-side comparison, and a Project Fact Sheet before downstream stages expand.",
        zh: "架构取舍（编译式 DAG vs 自由对话循环）：方案编译器先锁定 4 阶段里程碑、锚点闸口（Decision Gate）、采用版横向对照与项目事实台账（Fact Sheet），再放行下游批量展开。",
      },
      {
        en: "Trade-off — Go ingress + Linux user-level systemd vs. Kubernetes: delivers true OS-level HOME/credential/process isolation for 5+ concurrent researchers on shared HPC servers without cluster ops overhead.",
        zh: "架构取舍（Go 网关 + 用户级 systemd vs K8s）：在共享算力服务器上以极低运维成本实现 5+ 研究人员的原生 OS 级 HOME、凭据与进程隔离。",
      },
      {
        en: "Reliability guardrails: 49 JSON Schema artifact contracts, Cython-compiled immutable releases, and 119/119 automated regression tests protecting active compute jobs during zero-downtime hot upgrades.",
        zh: "可靠性护栏：49 项 JSON Schema 产物契约、Cython 编译不可变发布链与 119/119 回归测试，发版自动保护在途长耗时作业零中断。",
      },
    ],
    outcome: {
      en: "Orchestrates 179 registered modules across bulk, scRNA-seq, 43 spatial, MR, ML, and docking workflows with zero cross-account incidents across 5 consecutive production releases.",
      zh: "统一调度 179 个登记模块，连续 5 次线上发布保持零跨账号串扰与零中断，支撑多组学复杂项目稳定并行推进。",
    },
    link: {
      label: { en: "Read architecture note →", zh: "阅读架构手记 →" },
      href: { en: "/writing/", zh: "/zh/writing/" },
    },
    figureCaption: {
      en: "Multi-tenant control plane: plan compilation, OS-isolated execution, and schema-verified reporting.",
      zh: "多用户控制面架构：方案编译、账号级 OS 隔离执行与契约校验报告交付。",
    },
    figure: "platform",
  },
  {
    slug: "developer-workbenches",
    eyebrow: { en: "Infrastructure · Observability & Isolation", zh: "基础设施 · 隔离沙盒与可观测网关" },
    title: { en: "Isolated Developer QA Sandbox & Host-Decoupled Go Gateway", zh: "多用户生信模块质检沙盒与可迁移 Go 网关" },
    period: "2026",
    tags: ["Go", "FastAPI", "React", "TypeScript", "WebSockets", "systemd"],
    summary: {
      en: "Infrastructure suite separating multi-user module QA, live agent observability, and reverse-proxy routing from host-specific environments for portable cross-server deployment.",
      zh: "将多用户模块质检沙盒、智能体实时可观测性与反向代理路由从宿主机环境中解耦出来的基础设施套件，支持跨服务器一键部署。",
    },
    challenge: {
      en: "Maintaining dozens of heterogeneous R/Python bioinformatics modules on shared Linux servers causes environment collisions, blind spots in async AI execution, and brittle port/proxy coupling.",
      zh: "多人共用 Linux 服务器维护异构 R/Python 模块时，极易产生环境冲突、异步 AI 执行状态黑盒以及端口/代理与宿主机强耦合问题。",
    },
    design: [
      {
        en: "Isolated QA Sandbox: per-developer isolated worker, Python venv, and local failover proxy with live AI runtime state tracking, pending-approval pinning, and background-tab WebSocket throttling.",
        zh: "隔离质检沙盒：为每位开发者提供独立系统后端、独立虚拟环境与本地容灾代理，支持实时 AI 运行态追踪、待审批置顶与后台标签页 WS 限流。",
      },
      {
        en: "Standalone Go Reverse-Proxy Gateway: unified subpath routing, token auth, and clean decoupling from host-specific ingress for single-command server migration.",
        zh: "独立 Go 反向代理网关：提供统一子路径路由与鉴权，彻底解耦特定宿主机入口，支持跨服务器单命令拉起。",
      },
      {
        en: "Observability & telemetry: structured stage timelines, schema contract validation hooks, and zero-shared-secret boundary enforcement across accounts.",
        zh: "可观测性与权限边界：内置阶段时间线、契约校验钩子，并严格执行跨账号零共享密钥隔离。",
      },
    ],
    outcome: {
      en: "Running stably across dual Linux hosts (iyun253 & iyun39) under user-level systemd lingering with strict per-user credential and process isolation.",
      zh: "在两台生产服务器（iyun253 与 iyun39）稳定运行于用户级 systemd，实现多用户完全隔离与可独立迁移。",
    },
    figureCaption: {
      en: "Host-decoupled Go ingress gateway routing to per-user isolated sandboxes and workers.",
      zh: "独立 Go 入口网关与按用户隔离的质检沙盒、运行后端拓扑。",
    },
    figure: "workbench",
  },
  {
    slug: "module-and-project-portfolio",
    eyebrow: { en: "Reproducible Engineering · Multi-Omics Suite", zh: "可复现工程 · 多组学模块与跨疾病验证" },
    title: { en: "Industrialized Multi-Omics Module Suite (29 Modules)", zh: "工业化多组学分析模块体系（29 模块）" },
    period: "2025 – 2026",
    tags: ["scRNA-seq", "Spatial", "MR", "SurvML", "conda-lock", "CI/CD"],
    summary: {
      en: "29 self-developed modules (plus 2 R packages) engineered to a four-layer reproducibility standard and validated across 27 multi-omics disease studies spanning oncology, autoimmunity, and cardio-metabolic cohorts.",
      zh: "按四层可复现标准重构的 29 个自研模块（含 2 个自研 R 包），已在涵盖肿瘤、自免炎症与心脑血管代谢等 27 个多组学研究队列中完成工程化验证。",
    },
    challenge: {
      en: "Ad-hoc bioinformatics scripts break across servers due to hardcoded host paths, unpinned Bioconductor/CRAN drift, and missing output contracts across multi-modal pipelines.",
      zh: "传统分析脚本换台服务器即失效，根因在于写死主机路径、R/Python 依赖版本漂移以及多模态流程缺少输入输出契约校验。",
    },
    design: [
      {
        en: "Four-layer standard: zero host paths, explicit conda-lock (455 base packages) + pinned R/PyPI manifests, bundled public TCGA-BRCA demo data, and automated CI checks.",
        zh: "四层工业标准：零主机硬编码路径、455 个 conda 底座精确锁定 + 固定版本清单、内置公开 TCGA-BRCA 示例数据与自动化 CI 检查。",
      },
      {
        en: "Broad modal coverage validated across 27 studies: bulk/immune microenvironment (21), scRNA/snRNA & virtual knockout (17), clinical/omics ML (17), network pharmacology/docking (12), and MR/colocalization (4).",
        zh: "多模态覆盖经 27 个多组学研究验证：Bulk/免疫微环境（21）、单细胞/虚拟敲除（17）、临床/组学 ML（17）、网络药理/对接（12）、MR/共定位（4）。",
      },
      {
        en: "Includes SurvML (117 survival ML combinations) and MOVICS (10-algorithm consensus clustering) with atomic publishing and SHA-256 input/environment fingerprinting.",
        zh: "包含自研 SurvML（117 种生存模型组合）与 MOVICS（10 算法共识聚类），支持原子发布与输入/环境 SHA-256 指纹追溯。",
      },
    ],
    outcome: {
      en: "MOVICS v1.1.0 pilot passed 9/9 static checks and full calculate/plot/report end-to-end acceptance in 6m50s on public TCGA-BRCA data (50 samples, 4 omics views).",
      zh: "试点模块 MOVICS v1.1.0 通过 9/9 静态检查，并在公开 TCGA-BRCA 数据（50 样本、4 组学）上 6 分 50 秒跑通端到端出图出报告验收。",
    },
    figureCaption: {
      en: "Actual output from MOVICS v1.1.0 end-to-end run on public TCGA-BRCA demo data (consensus matrix & KM survival).",
      zh: "MOVICS v1.1.0 在公开 TCGA-BRCA 示例数据上的实测产出（共识聚类矩阵与生存曲线）。",
    },
    figure: "modules",
  },
  {
    slug: "clinical-ml-rwe",
    eyebrow: { en: "Biostatistics · Clinical ML & RWE", zh: "生物统计 · 真实世界研究与临床机器学习" },
    title: { en: "Interpretable Clinical Risk Modeling & Real-World Evidence", zh: "真实世界临床风险建模与可解释评估（Emory & Viatris）" },
    period: "2023 – 2026",
    tags: ["EHR", "RWS", "ICH-GCP", "XGBoost", "SHAP", "DCA"],
    summary: {
      en: "Large-scale clinical cohort risk stratification across surgical outcomes, national mental-health surveys, and cardiovascular lipid-lowering real-world cohorts.",
      zh: "面向外科术后并发症、国家级心理健康调查与心血管降脂真实世界队列的大样本临床风险预测与决策效用评估。",
    },
    challenge: {
      en: "Clinical outcomes such as postoperative failure-to-rescue are severely class-imbalanced, where standard AUROC masks false-positive burden and black-box models lack clinician trust.",
      zh: "外科术后救援失败等临床终点存在严重类别不平衡，传统 AUROC 易虚高且黑箱模型难以落地临床决策。",
    },
    design: [
      {
        en: "Strict train-only preprocessing and RFECV feature selection to prevent data leakage; prioritized precision-recall (AUPRC / PR-AUC) on imbalanced endpoints.",
        zh: "严格限制训练集内拟合预处理与 RFECV 特征筛选防止泄露；针对不平衡终点以 AUPRC / PR-AUC 为核心评估。",
      },
      {
        en: "Combined SHAP global/patient-level attribution with Decision Curve Analysis (DCA) to quantify net clinical benefit across risk thresholds.",
        zh: "结合 SHAP 个体与全局归因及临床决策曲线（DCA），量化不同风险阈值下的临床净获益。",
      },
      {
        en: "Applied ICH-GCP / China GCP & PICO-PICOTS standards to Phase III antihypertensive RCT annotation and a 732-patient statin RWS cohort (Viatris).",
        zh: "遵循 ICH-GCP 与 PICO/PICOTS 规范完成 III 期降压 RCT 要素标注及 732 例他汀 RWS 队列建模（晖致医药）。",
      },
    ],
    outcome: {
      en: "Published in JTCVS (n = 9,974, AUPRC 0.78, Co-First Author) and IEEE BIBM 2024/2025 (NSDUH n = 87,507, PR-AUC 0.874); Viatris statin RF/GBM reached AUC 0.78/0.80.",
      zh: "成果发表于 JTCVS（n=9,974，AUPRC 0.78，共同一作）与 IEEE BIBM 2024/2025（n=87,507，PR-AUC 0.874）；他汀队列 AUC 达 0.78/0.80。",
    },
    figureCaption: {
      en: "Leakage-free modeling workflow from EHR/RWS governance to AUPRC, SHAP, and DCA evaluation.",
      zh: "临床队列防泄露建模链路：数据治理 → 特征筛选 → 不平衡评估与 SHAP/DCA 临床解释。",
    },
    figure: "clinical",
  },
  {
    slug: "brca-spatial",
    eyebrow: { en: "Translational Bioinformatics · Multimodal Omics", zh: "转化生信 · 多模态空间组学" },
    title: { en: "Cross-Scale Mechanism of Breast Cancer Lymph-Node Metastasis", zh: "乳腺癌淋巴结转移跨尺度多模态机制" },
    period: "2025 – 2026",
    tags: ["scRNA-seq", "Spatial", "TCGA-BRCA", "cell2location", "CellChat", "LASSO"],
    summary: {
      en: "Integrated bulk RNA-seq, single-cell, and spatial transcriptomics to resolve a pro-metastatic neuro-immune–ECM spatial niche in breast cancer.",
      zh: "整合 Bulk 转录组、单细胞与空间转录组，定位乳腺癌淋巴结转移中的神经免疫–ECM 促转移空间生态位。",
    },
    challenge: {
      en: "Bulk differential expression hides tumor-stroma heterogeneity, while dissociated scRNA-seq loses the spatial architecture of tumor-microenvironment crosstalk.",
      zh: "单一 Bulk 无法解析细胞亚群异质性，而解离单细胞测序会丢失肿瘤与基质相互作用的空间拓扑。",
    },
    design: [
      {
        en: "Intersected DESeq2 DEGs with neuro-immune and NABA Matrisome sets (28 interface genes), then built an 8-gene LASSO Cox prognostic score linked to 16 clinical phenotypes.",
        zh: "DESeq2 联合神经免疫与 NABA Matrisome 锁定 28 个接口基因，LASSO Cox 构建 8 基因预后评分并关联 16 项临床表型。",
      },
      {
        en: "SCTransform + Harmony + inferCNV + Ro/e + Monocle3/CellChat pinpointed malignant VEGFA+ epithelial cells (LM Ro/e = 6.92, 91.6% malignancy) and a 4× upregulated VEGF autocrine loop.",
        zh: "SCTransform + Harmony + inferCNV + Ro/e + Monocle3/CellChat 锁定 VEGFA+ 恶性上皮亚群（转移灶 Ro/e=6.92）及 4 倍上调 VEGF 环路。",
      },
      {
        en: "cell2location spatial deconvolution confirmed reorganization from stroma-dependent to homotypic VEGFA+ epithelial / CILP+ CAF co-localization in metastases.",
        zh: "cell2location 空间解卷积证实转移灶中 VEGFA+ 上皮与 CILP+ CAF 由基质依赖转向同型聚集共定位。",
      },
    ],
    outcome: {
      en: "Derived a 19-gene LASSO lymph-node metastasis index separating N0 vs N1+ tumors at p = 1.6 × 10⁻¹⁷ (training OR = 16.88).",
      zh: "构建 19 基因淋巴结转移指数（LM index），N0 vs N1+ 区分达 p = 1.6 × 10⁻¹⁷（训练集 OR = 16.88）。",
    },
    figureCaption: {
      en: "Three-tier evidence chain: bulk candidate screening → single-cell lineage & signaling → spatial co-localization.",
      zh: "三层跨尺度证据链：Bulk 筛选 → 单细胞克隆与通讯解析 → 空间原位共定位验证。",
    },
    figure: "spatial",
  },
];

export const experience: { role: T; org: T; period: string; points: T[] }[] = [
  {
    role: { en: "Bioinformatics Engineer", zh: "生物信息工程师" },
    org: { en: "Shanghai Yuanzi Biotechnology", zh: "上海源兹生物" },
    period: "2026.02 – Present",
    points: [
      { en: "Delivered 25+ research projects across MR, single-cell/spatial, multi-omics ML and network pharmacology", zh: "交付 25+ 个科研项目，覆盖 MR、单细胞/空转、多组学机器学习与网络药理学" },
      { en: "Architected the contract-driven multi-tenant AI execution engine, isolated QA sandbox, and 29-module suite", zh: "主导契约驱动的多租户 AI 执行引擎、隔离质检沙盒与 29 模块标准化体系" },
    ],
  },
  {
    role: { en: "Bioinformatics Engineer", zh: "生物信息工程师" },
    org: { en: "Shanghai SenEnAiSi Biotechnology", zh: "上海森恩艾斯生物科技" },
    period: "2025.10 – 2026.02",
    points: [{ en: "Single-cell and spatial transcriptomics delivery, including the breast cancer metastasis study", zh: "单细胞与空间转录组分析交付，包括乳腺癌转移研究" }],
  },
  {
    role: { en: "Data Analytics Intern", zh: "数据分析实习生" },
    org: { en: "Viatris", zh: "晖致医药（Viatris）" },
    period: "2025.06 – 2025.08",
    points: [
      { en: "ICH-GCP / China GCP benchmarking and Phase III RCT protocol annotation", zh: "ICH-GCP 与中国 GCP 对标，III 期 RCT 方案要素标注" },
      { en: "732-patient statin cohort: RF/GBM risk models (AUC 0.78/0.80), SHAP and decision curve analysis", zh: "732 例他汀队列：RF/GBM 风险模型（AUC 0.78/0.80）、SHAP 与决策曲线分析" },
    ],
  },
  {
    role: { en: "Graduate Research Assistant", zh: "研究助理" },
    org: { en: "Emory University", zh: "埃默里大学" },
    period: "2023.08 – 2025.05",
    points: [{ en: "Interpretable clinical risk prediction on EHR and national survey cohorts (5 publications)", zh: "基于电子病历与全国调查队列的可解释临床风险预测（5 篇论文）" }],
  },
];

export const skills: { area: T; items: string }[] = [
  { area: { en: "Statistics & clinical data", zh: "统计与临床数据" }, items: "Survival analysis · causal inference (MR, colocalization) · interpretable ML (XGBoost, RF, SHAP, DCA) · EHR / RWS · ICH-GCP" },
  { area: { en: "Omics", zh: "组学" }, items: "Seurat · Harmony · Scanpy · inferCNV · Monocle3 · CellChat · SCENIC · cell2location · DESeq2 · limma · TwoSampleMR" },
  { area: { en: "Engineering", zh: "工程" }, items: "Python (FastAPI, PyTorch, scikit-learn) · R · Go · TypeScript/React/Vite · Snakemake · conda · Docker · Linux · Git/CI" },
  { area: { en: "AI systems", zh: "AI 系统" }, items: "Contract-driven DAG compilation · JSON Schema verification · isolated multi-user sandboxes" },
  { area: { en: "Languages", zh: "语言" }, items: "English (working proficiency; U.S. graduate training) · Mandarin (native)" },
];
