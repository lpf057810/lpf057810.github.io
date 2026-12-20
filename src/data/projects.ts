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
  figure: "platform" | "modules" | "clinical" | "spatial";
};

export const projects: Project[] = [
  {
    slug: "ai-platform",
    eyebrow: { en: "Systems Architecture · Multi-Agent Workflow", zh: "系统架构 · 多智能体编排" },
    title: { en: "AI-Native Multi-Tenant Bioinformatics Execution Platform", zh: "AI 原生多租户生信分析执行平台" },
    period: "2026",
    tags: ["Python", "Go", "TypeScript", "JSON Schema", "Multi-Agent", "systemd"],
    summary: {
      en: "Production multi-user platform compiling free-text study plans into contract-checked DAG pipelines, isolating concurrent runs at the OS level and preventing LLM parameter drift.",
      zh: "面向多组学并发交付的生产级平台：将自然语言分析方案编译为受 JSON Schema 契约约束的任务图，在操作系统层面隔离多用户运行，从机制上阻断模型参数漂移。",
    },
    challenge: {
      en: "Unconstrained LLM coding agents frequently break multi-omics pipelines via silent parameter drift, cross-user credential leakage, or destructive restarts of long-running R/Python jobs.",
      zh: "传统自由发挥式 AI 代理在多组学长流程中极易出现阈值悄悄漂移、多用户凭据串号，或发版重启误杀在途长耗时作业等生产事故。",
    },
    design: [
      {
        en: "Go reverse-proxy ingress + per-account isolated worker processes (separate HOME, credentials, and failover proxy) for 5+ concurrent production users.",
        zh: "Go 统一反向代理网关 + 按系统账号隔离的独立后端进程（独立 HOME、凭据与容灾代理），稳定承载 5+ 生产账号并发。",
      },
      {
        en: "Plan compiler enforcing 4-phase milestones, Decision Gates, Adopted-Run side-by-side comparison, and an auditable Project Fact Sheet.",
        zh: "方案编译器强制引入 4 阶段里程碑、锚点闸口（Decision Gate）、采用版横向对照与可审计项目事实台账（Fact Sheet）。",
      },
      {
        en: "49 JSON Schema artifact contracts, Cython-compiled immutable releases, and 119/119 automated regression tests protecting active jobs during hot upgrades.",
        zh: "49 项 JSON Schema 产物契约、Cython 编译不可变发布链与 119/119 全绿回归测试，支持在途作业零中断热切换。",
      },
    ],
    outcome: {
      en: "Schedules 179 registered analysis modules across bulk, scRNA-seq, 43 spatial, MR, ML, and docking workflows with zero cross-account incidents across 5 consecutive production releases.",
      zh: "统一调度 179 个登记分析模块（Bulk / 单细胞 / 43 个空转 / MR / ML / 对接），连续 5 次线上发布保持零跨账号串扰与零中断。",
    },
    figureCaption: {
      en: "End-to-end control plane: plan compilation, OS-isolated execution, and schema-verified reporting.",
      zh: "控制面架构：方案编译、账号级 OS 隔离执行与契约校验报告交付。",
    },
    figure: "platform",
  },
  {
    slug: "module-library",
    eyebrow: { en: "Reproducible Engineering · Open-Source Standards", zh: "可复现工程 · 标准化模块体系" },
    title: { en: "Industrialized Multi-Omics Analysis Module Suite", zh: "工业化多组学分析模块体系（29 模块）" },
    period: "2025 – 2026",
    tags: ["R", "Python", "Snakemake", "conda-lock", "CI/CD", "SurvML"],
    summary: {
      en: "29 self-developed analysis modules (plus 2 R packages) refactored to a four-layer industrial standard: zero hardcoded paths, locked conda/R environments, bundled demo data, and automated CI.",
      zh: "将 29 个自研分析模块与 2 个自研 R 包按四层工业标准重构：零主机硬编码路径、锁定环境可一键重建、内置公开示例数据与自动化回归测试。",
    },
    challenge: {
      en: "Ad-hoc bioinformatics scripts routinely fail across servers due to hardcoded absolute paths, unpinned Bioconductor/CRAN drift, and missing contract checks.",
      zh: "传统生信脚本换台服务器即报错，根因在于写死主机路径、R/Python 依赖版本漂移以及缺少输入输出契约校验。",
    },
    design: [
      {
        en: "Unified CLI lifecycle (`init / calculate / plot / report / full`) with JSON Schema artifact contracts, input/env SHA-256 fingerprinting, and atomic output publishing.",
        zh: "统一入口生命周期（init / calculate / plot / report / full），结合产物 JSON Schema、输入/环境指纹与原子发布。",
      },
      {
        en: "Explicit conda-lock (455 base packages) + pinned R/PyPI overlay manifests (`build_<module>_env.sh`) enabling single-command environment reconstruction on clean Linux hosts.",
        zh: "基于 conda explicit lock（455 个底座包）+ 固定版本 overlay 清单，支持在任意干净 Linux 主机一条命令重建运行环境。",
      },
      {
        en: "Includes `SurvML` (117 survival ML combinations) and `MOVICS` (10-algorithm multi-omics consensus clustering, verified end-to-end on public TCGA-BRCA demo data).",
        zh: "涵盖自研生存 ML 框架 `SurvML`（117 种算法组合）及多组学共识聚类 `MOVICS`（已在公开 TCGA-BRCA 示例数据跑通端到端验收）。",
      },
    ],
    outcome: {
      en: "MOVICS pilot passed 9/9 static checks + full calculate/plot/report end-to-end acceptance in 6m50s on public TCGA-BRCA data (50 samples, 4 omics views).",
      zh: "试点模块 MOVICS 通过 9/9 静态检查与完整端到端验收（公开 TCGA-BRCA 50 样本 4 组学全流程 6 分 50 秒出图出报告）。",
    },
    figureCaption: {
      en: "Actual output from MOVICS v1.1.0 end-to-end run on public TCGA-BRCA demo data (consensus matrix & KM survival).",
      zh: "MOVICS v1.1.0 在公开 TCGA-BRCA 示例数据上的实测产出（共识聚类矩阵与生存曲线）。",
    },
    figure: "modules",
  },
  {
    slug: "clinical-ml-rwe",
    eyebrow: { en: "Biostatistics · Clinical ML & RWE", zh: "生物统计 · 临床机器学习与 RWE" },
    title: { en: "Interpretable Clinical Risk Modeling & Real-World Evidence", zh: "可解释临床风险建模与真实世界研究" },
    period: "2023 – 2026",
    tags: ["EHR", "RWS", "ICH-GCP", "XGBoost", "SHAP", "DCA"],
    summary: {
      en: "Large-scale clinical cohort risk stratification across surgical outcomes, national mental-health surveys, and cardiovascular lipid-lowering real-world cohorts.",
      zh: "面向外科术后并发症、国家级心理健康调查与心血管降脂队列的大样本临床风险预测与决策效用评估。",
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
      { en: "Designed the multi-tenant AI execution platform, 29-module suite, and hybrid-retrieval code knowledge engine", zh: "设计上述多租户 AI 执行平台、29 模块体系与混合检索代码知识引擎" },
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
  { area: { en: "Engineering", zh: "工程" }, items: "Python (FastAPI, PyTorch, scikit-learn) · R · Go · TypeScript/React · Snakemake · conda · Docker · Linux · Git/CI" },
  { area: { en: "AI systems", zh: "AI 系统" }, items: "Multi-agent orchestration · JSON Schema contracts · hybrid RAG (bge-m3, BM25)" },
  { area: { en: "Languages", zh: "语言" }, items: "English (working proficiency; U.S. graduate training) · Mandarin (native)" },
];
