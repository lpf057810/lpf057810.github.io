import type { T } from "./profile";

export type Project = {
  slug: string;
  title: T;
  period: string;
  tags: string[];
  summary: T;
  points: T[];
  figure: "platform" | "modules" | "rag" | "spatial";
};

export const projects: Project[] = [
  {
    slug: "ai-platform",
    title: { en: "AI-Native Bioinformatics Execution Platform", zh: "AI 原生生信分析执行平台" },
    period: "2026",
    tags: ["Multi-agent", "Python", "Go", "TypeScript", "JSON Schema", "Systems design"],
    summary: {
      en: "A multi-user platform that turns a free-text analysis plan into a contract-checked pipeline, schedules standardized modules, and keeps AI agents inside verifiable boundaries from raw data to final report.",
      zh: "多用户分析平台：把自然语言分析方案编译为带契约校验的流水线，调度标准化模块，并让 AI 代理在可验证的边界内完成从原始数据到终稿报告的全流程。",
    },
    points: [
      { en: "Plan compiler → task graph with phase milestones and decision gates; adopted-run comparison and a project fact sheet keep parameters auditable", zh: "方案编译 → 任务图，含阶段里程碑与锚点闸口；采用版横向对照与项目事实台账保证参数可追溯" },
      { en: "Orchestrates 179 registered analysis modules (bulk, single-cell, 43 spatial, MR, ML, docking)", zh: "调度 179 个登记分析模块（Bulk、单细胞、43 个空转、MR、机器学习、分子对接）" },
      { en: "Go reverse-proxy gateway with per-account OS-level isolation for 5+ concurrent production users", zh: "Go 统一入口网关，为 5+ 并发生产账号提供操作系统级隔离" },
      { en: "49 JSON Schema contracts, 119 automated regression tests, immutable releases with zero-downtime hot switching", zh: "49 项 JSON Schema 契约、119 项自动化回归测试、不可变版本发布与零中断热切换" },
    ],
    figure: "platform",
  },
  {
    slug: "module-library",
    title: { en: "Industrialized Analysis Module Library", zh: "工业化分析模块库" },
    period: "2025 – 2026",
    tags: ["R", "Python", "Snakemake", "conda", "CI", "Reproducibility"],
    summary: {
      en: "29 self-developed analysis modules covering single-cell/spatial transcriptomics, Mendelian randomization, multi-omics clustering, survival and diagnostic ML, and immune profiling — each delivered to a four-layer industrial standard.",
      zh: "29 个自研分析模块，覆盖单细胞/空间转录组、孟德尔随机化、多组学聚类、生存与诊断机器学习、免疫分析，全部按四层工业化标准交付。",
    },
    points: [
      { en: "Uniform entry point (calculate / plot / report / full) with JSON-Schema artifact contracts and atomic publishing", zh: "统一入口（calculate / plot / report / full），产物 JSON Schema 契约与原子发布" },
      { en: "Locked environments (conda explicit lock + pinned overlays) rebuildable on any Linux host with one command", zh: "锁定环境（conda explicit lock + 固定版本 overlay），任意 Linux 一条命令重建" },
      { en: "Static and end-to-end demo tests with CI on every commit", zh: "静态测试与示例数据端到端测试，每次提交自动运行 CI" },
      { en: "Includes SurvML, an R framework benchmarking 117 survival-model combinations", zh: "包含 SurvML：评估 117 种生存模型组合的 R 框架" },
    ],
    figure: "modules",
  },
  {
    slug: "kb-rag",
    title: { en: "Hybrid-Retrieval Code Knowledge System", zh: "混合检索代码知识系统" },
    period: "2026",
    tags: ["RAG", "bge-m3", "BM25", "LLM", "Python"],
    summary: {
      en: "Retrieval system that answers \"what script, parameters and example do I need for this analysis?\" with citations to verified source, designed to suppress hallucinated code.",
      zh: "回答“这个分析该用哪个脚本、什么参数、示例怎么写”的检索系统，结果附带已验证源码的引用，专门抑制 AI 编造代码。",
    },
    points: [
      { en: "bge-m3 dense vectors + BM25 sparse retrieval with rank fusion", zh: "bge-m3 稠密向量 + BM25 稀疏检索，融合排序" },
      { en: "LLM structured extraction into 1,938 module cards (100% extraction rate)", zh: "LLM 结构化抽取 1,938 张模块卡片（出卡率 100%）" },
      { en: "Citation grounding and source-existence checks as anti-hallucination guards", zh: "引用溯源与源码存在性核验作为反幻觉约束" },
    ],
    figure: "rag",
  },
  {
    slug: "brca-spatial",
    title: { en: "Multimodal Evidence Chain for Breast Cancer Lymph-Node Metastasis", zh: "乳腺癌淋巴结转移多模态证据链" },
    period: "2025 – 2026",
    tags: ["scRNA-seq", "Spatial", "TCGA", "cell2location", "CellChat", "LASSO"],
    summary: {
      en: "Integrated TCGA-BRCA bulk RNA-seq, single-cell and spatial transcriptomics into a cross-scale chain from gene screening to cell-type localization to in-situ spatial validation.",
      zh: "整合 TCGA-BRCA Bulk RNA-seq、单细胞与空间转录组，构建从基因筛选、细胞定位到空间原位验证的跨尺度证据链。",
    },
    points: [
      { en: "28 neuro-immune–ECM interface genes from differential expression × gene-set intersection", zh: "差异表达 × 基因集交集锁定 28 个神经免疫–ECM 接口基因" },
      { en: "inferCNV, Ro/e enrichment and trajectory analysis pinpoint a VEGFA+ malignant epithelial subtype (Ro/e = 6.92)", zh: "inferCNV、Ro/e 富集与拟时序锁定 VEGFA+ 恶性上皮亚群（Ro/e = 6.92）" },
      { en: "19-gene LASSO metastasis index separates N0 vs N1+ (p = 1.6 × 10⁻¹⁷); cell2location confirms spatial co-localization with CILP+ CAFs", zh: "19 基因 LASSO 转移指数区分 N0 与 N1+（p = 1.6 × 10⁻¹⁷）；cell2location 证实与 CILP+ CAF 的空间共定位" },
    ],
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
      { en: "Designed the AI execution platform, module library and code knowledge system above", zh: "设计上述 AI 执行平台、模块库与代码知识系统" },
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
  { area: { en: "AI systems", zh: "AI 系统" }, items: "Multi-agent orchestration · RAG (bge-m3, BM25) · JSON Schema contracts · LLM structured extraction" },
  { area: { en: "Languages", zh: "语言" }, items: "English (working proficiency; U.S. graduate training) · Mandarin (native)" },
];
