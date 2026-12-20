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
  figureCaption: T;
  figure: "platform" | "workbench" | "modules" | "clinical" | "spatial";
};

export const projects: Project[] = [
  {
    slug: "ai-platform",
    eyebrow: { en: "Systems Architecture · Multi-User Pipeline", zh: "系统架构 · 多用户无人工厂流水线" },
    title: { en: "AI-Native Multi-Tenant Bioinformatics Execution Platform", zh: "AI 无人工厂多用户科研分析流水线" },
    period: "2026",
    tags: ["Python", "Go", "TypeScript", "JSON Schema", "Multi-Agent", "systemd"],
    summary: {
      en: "Production multi-user pipeline platform compiling free-text study plans into contract-checked DAGs, isolating concurrent runs at the OS level, and driving 179 modules from raw data to final DOCX/HTML reports.",
      zh: "生产级多用户并发科研分析平台：将自然语言研究方案编译为受契约约束的任务图，在操作系统层面隔离多用户作业，自动调度 179 个模块完成从原始数据到 DOCX/HTML 终稿的端到端交付。",
    },
    challenge: {
      en: "Unconstrained LLM agents routinely break multi-omics runs via silent threshold drift, cross-user credential leakage, or destructive restarts of long-running R/Python jobs.",
      zh: "自由发挥式 AI 代理在长周期多组学流水线中极易产生阈值悄悄漂移、多账号凭据串号，或发版重启误杀在途计算作业等生产事故。",
    },
    design: [
      {
        en: "Go reverse-proxy ingress + per-account isolated worker processes (separate HOME, credentials, and failover proxy) supporting 5+ concurrent production researchers.",
        zh: "Go 统一反向代理网关 + 按系统账号隔离的独立后端工作进程（独立 HOME、凭据与容灾代理），稳定承载 5+ 生产账号并发运行。",
      },
      {
        en: "Plan compiler enforcing 4-phase milestones, Decision Gates, Adopted-Run side-by-side comparison, and an auditable Project Fact Sheet.",
        zh: "方案编译器强制引入 4 阶段里程碑、锚点闸口（Decision Gate）、采用版横向对照与可审计项目事实台账（Fact Sheet）。",
      },
      {
        en: "49 JSON Schema artifact contracts, Cython-compiled immutable releases, and 119/119 automated regression tests protecting active jobs during hot upgrades.",
        zh: "49 项 JSON Schema 产物契约、Cython 编译不可变发布链与 119/119 全绿回归测试，保障在途长耗时作业零中断热切换。",
      },
    ],
    outcome: {
      en: "Schedules 179 registered analysis modules across bulk, scRNA-seq, 43 spatial, MR, ML, and docking workflows with zero cross-account incidents across 5 consecutive production releases.",
      zh: "统一调度 179 个登记模块，连续 5 次线上发布保持零跨账号串扰与零中断，支撑多个多组学大项目并行推进。",
    },
    figureCaption: {
      en: "Multi-tenant control plane: plan compilation, OS-isolated execution, and schema-verified reporting.",
      zh: "多用户控制面架构：方案编译、账号级 OS 隔离执行与契约校验报告交付。",
    },
    figure: "platform",
  },
  {
    slug: "developer-workbenches",
    eyebrow: { en: "Developer Tooling · Engineering Suite", zh: "工程工具矩阵 · 模块工坊与个人工作台" },
    title: { en: "Module Studio & Personal Research Workbench", zh: "模块小工坊与个人科研工作台" },
    period: "2026",
    tags: ["FastAPI", "React", "TypeScript", "Vite", "Go", "systemd"],
    summary: {
      en: "Dedicated companion web applications built on top of the platform architecture: Module Studio for standardized bioinfo module QA/testing, Personal Workbench for daily planning & open-source radar, and Portable Suite for cross-server migration.",
      zh: "围绕生信研发与科研日常打造的配套工程工作台：模块小工坊（Module Studio）负责模块契约体检与沙盒试跑，个人工作台（Personal Workbench）负责任务规划与 GitHub 开源雷达，配合 Go 迁移套件实现跨服解耦。",
    },
    challenge: {
      en: "Developing and maintaining dozens of heterogeneous R/Python bioinformatics modules across multi-user Linux servers requires safe isolated sandboxes, live AI execution visibility, and reproducible deployment.",
      zh: "在多人共用 Linux 服务器上维护几十个异构 R/Python 生信模块，需要隔离的试跑沙盒、实时 AI 状态可视化，以及不绑定宿主机环境的可迁移部署能力。",
    },
    design: [
      {
        en: "Module Studio: per-user isolated backend & local failover proxy, live AI state tracking with pending-approval pinning, custom status palette, and direct deployment handoff.",
        zh: "模块小工坊：为不同开发者提供独立系统用户后端与本地容灾代理，支持 AI 实时状态追踪、待审批置顶与自定义模块状态配色。",
      },
      {
        en: "Personal Workbench: high-density Vite/React workspace integrating daily planning, notes, and an automated GitHub open-source intelligence radar.",
        zh: "个人工作台：高密度 Vite/React 极客工作台，集成日常科研规划、笔记沉淀与自动化的 GitHub 生信/AI 开源新项目日报。",
      },
      {
        en: "Portable Suite: standalone Go reverse-proxy gateway and systemd bootstrap kit decoupling all three web apps from host-specific ingress.",
        zh: "跨服迁移套件：独立 Go 反向代理网关与一键部署脚本，将三大 Web 应用从特定宿主机环境彻底解耦。",
      },
    ],
    outcome: {
      en: "Deployed stably on dual production hosts (iyun253 & iyun39) under user-level systemd lingering with strict per-user credential isolation.",
      zh: "在两台生产服务器（iyun253 与 iyun39）稳定运行于用户级 systemd，实现多用户完全隔离与可独立迁移。",
    },
    figureCaption: {
      en: "Three-app suite connected via a unified Go ingress gateway and per-user isolated workers.",
      zh: "三大工作台与统一 Go 入口网关、单账号隔离后端协同架构。",
    },
    figure: "workbench",
  },
  {
    slug: "module-and-project-portfolio",
    eyebrow: { en: "Multi-Omics Delivery · 27 Projects & 29 Modules", zh: "多组学交付矩阵 · 27 个项目与 29 个模块" },
    title: { en: "Industrialized Module Suite & Cross-Disease Project Scope", zh: "29 个标准化模块与在跑/已交付项目涵盖范围" },
    period: "2025 – 2026",
    tags: ["scRNA-seq", "Spatial", "MR", "SurvML", "conda-lock", "CI/CD"],
    summary: {
      en: "29 self-developed modules (plus 2 R packages) powering 27 real-world research projects (10 active + 17 delivered) spanning multi-omics oncology, autoimmune/inflammatory diseases, neuro-metabolic disorders, and drug-mechanism discovery.",
      zh: "29 个自研模块（及 2 个自研 R 包）支撑 27 个真实科研项目（10 个在跑 + 17 个已交付），覆盖肿瘤免疫、自免炎症、神经代谢、纤维化与药物机制等多类疾病。",
    },
    challenge: {
      en: "Scaling multi-omics delivery across diverse diseases while guaranteeing cross-server reproducibility, strict schema contracts, and zero client-data leakage.",
      zh: "在跨疾病、多组学高并发交付的同时，既要保证不同服务器间的环境可复现与契约一致性，又要严格隔离客户项目数据。",
    },
    design: [
      {
        en: "Project scope across 27 pipelines: Bulk & immune microenvironment (21 projects), scRNA/snRNA & virtual knockout (17), clinical/omics ML (17), network pharmacology & docking (12), and Mendelian Randomization / colocalization (4).",
        zh: "27 个项目实测涵盖谱系：Bulk 转录组与免疫微环境（21 项）、单细胞/单核与虚拟敲除（17 项）、临床与组学机器学习（17 项）、网络药理与分子对接（12 项）、孟德尔随机化与共定位（4 项）。",
      },
      {
        en: "Disease coverage (anonymized): GI tumors & IBD/biologic-treatment cohorts (ESCA, UC, Crohn's comorbidity), breast/gastric metastasis microenvironments, fibrosis, and cardio-metabolic conditions.",
        zh: "覆盖疾病方向（已脱敏）：消化道肿瘤与肠炎/生物制剂治疗队列（食管癌、溃疡性结肠炎、克罗恩病共病）、乳腺/胃癌转移微环境、器官纤维化与心脑血管代谢疾病。",
      },
      {
        en: "Four-layer module standard: zero hardcoded paths, conda explicit lock (455 base packages) + pinned overlays, JSON Schema contracts, and bundled public TCGA-BRCA demo verification (MOVICS v1.1.0, SurvML 117 combinations).",
        zh: "四层模块标准：零写死路径、455 个 conda 底座锁 + 固定版本清单、JSON Schema 契约与公开 TCGA-BRCA 示例端到端验收（MOVICS v1.1.0 6 分 50 秒跑通）。",
      },
    ],
    outcome: {
      en: "27 multi-omics projects orchestrated reproducibly; MOVICS pilot passed 9/9 static checks + full calculate/plot/report end-to-end acceptance on public TCGA-BRCA data.",
      zh: "稳定支撑 27 个多组学项目交付；试点模块 MOVICS 已通过 9/9 静态检查与公开 TCGA-BRCA 全流程端到端出图出报告验收。",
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
      { en: "Designed the multi-tenant AI execution platform, Module Studio, Personal Workbench, and 29-module suite", zh: "设计多租户 AI 无人工厂平台、模块小工坊、个人工作台与 29 模块体系" },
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
  { area: { en: "AI systems", zh: "AI 系统" }, items: "Multi-agent orchestration · JSON Schema contracts · isolated multi-user sandboxes" },
  { area: { en: "Languages", zh: "语言" }, items: "English (working proficiency; U.S. graduate training) · Mandarin (native)" },
];
