import emoji from "react-easy-emoji";
import {
  EducationType,
  ExperienceType,
  FeedbackType,
  ProjectType,
  SkillsSectionType,
  SkillBarsType,
  SEODataType,
  SocialLinksType,
  GreetingsType,
} from "./types/sections";

export const greetings: GreetingsType = {
  name: "Bioinformatics & Cheminformatics Engineer",
  title: "Hi all, I'm a Bioinformatics & Cheminformatics Engineer",
  description:
    "M.S. in Biostatistics (Emory University) with a B.S. in Biopharmacy. I build standardized, reusable analysis modules and deliver end-to-end bioinformatics + cheminformatics pipelines for AI-driven drug target discovery. My toolkit spans multi-omics data integration (GEO/TCGA/DepMap), causal target prioritization (eQTL/pQTL/mQTL MR + colocalization), network pharmacology & molecular docking (SMILES → target → docking), immune deconvolution, survival/nomogram modeling, and single-cell/spatial transcriptomics — all engineered as modular, config-driven Snakemake workflows for reproducible, scalable analysis.",
  resumeLink: "#",
};

export const openSource = {
  githubUserName: "lpf057810",
};

export const contact = {};

export const socialLinks: SocialLinksType = {
  email: "mailto:lpf057810@gmail.com",
  github: "https://github.com/lpf057810",
  // linkedin: "https://www.linkedin.com/in/",
  // twitter: "https://twitter.com/",
};

export const skillsSection: SkillsSectionType = {
  title: "What I do",
  subTitle: "STANDARDIZED MODULE DEVELOPMENT + END-TO-END PROJECT ANALYSIS FOR DRUG DISCOVERY",
  data: [
    {
      title: "Standardized Analysis Module Engineering",
      lottieAnimationFile: "/lottie/skills/fullstack.json",
      skills: [
        emoji("⚡ iklSurvML: 117-algorithm survival ML framework (RSF, Lasso, CoxBoost, survivalsvm, GBM ...)"),
        emoji("⚡ GraphBAN: AI compound-target prediction with SMILES, Lipinski/PAINS filtering, BindingDB models"),
        emoji("⚡ Config-driven Snakemake + Docker pipelines; reusable modules for DEG, Venn, enrichment, QC"),
        emoji("⚡ Automated report generation (python-docx) with standardized figures & metadata tracking"),
      ],
      softwareSkills: [
        { skillName: "R/Bioconductor", iconifyTag: "logos:r" },
        { skillName: "Python", iconifyTag: "logos:python" },
        { skillName: "Snakemake", iconifyTag: "vscode-icons:file-type-python" },
        { skillName: "Docker", iconifyTag: "logos:docker-icon" },
        { skillName: "Linux/Bash", iconifyTag: "logos:linux-tux" },
        { skillName: "Git", iconifyTag: "akar-icons:github-fill" },
      ],
    },
    {
      title: "Multi-omics Integration & Causal Target Discovery",
      lottieAnimationFile: "/lottie/skills/cloudinfra.json",
      skills: [
        emoji("⚡ Tri-omics MR (eQTL/pQTL/mQTL) with TwoSampleMR + colocalization (coloc) for target prioritization"),
        emoji("⚡ Public database mining: GEO, TCGA, DepMap, ENCODE, OMIM, gnomAD, ClinVar"),
        emoji("⚡ DEG pipeline: limma / DESeq2 + clusterProfiler GO/KEGG/GSEA enrichment"),
        emoji("⚡ TCGA survival: KM curves, Cox regression, nomogram construction & validation"),
      ],
      softwareSkills: [
        { skillName: "TwoSampleMR", iconifyTag: "vscode-icons:file-type-r" },
        { skillName: "coloc", iconifyTag: "vscode-icons:file-type-r" },
        { skillName: "limma", iconifyTag: "vscode-icons:file-type-r" },
        { skillName: "DESeq2", iconifyTag: "vscode-icons:file-type-r" },
        { skillName: "clusterProfiler", iconifyTag: "vscode-icons:file-type-r" },
        { skillName: "survival", iconifyTag: "vscode-icons:file-type-r" },
      ],
    },
    {
      title: "Cheminformatics, Network Pharmacology & Single-Cell",
      lottieAnimationFile: "/lottie/build.json",
      skills: [
        emoji("⚡ Network pharmacology: TCMSP compound mining → drug-target network → AutoDock Vina docking"),
        emoji("⚡ Compound processing: SMILES parsing, molecular fingerprints, ADME/toxicity screening"),
        emoji("⚡ Single-cell: Seurat v5 + Harmony integration, SCENIC, CellChat, InferCNV, virtual knockout"),
        emoji("⚡ Immune infiltration: CIBERSORT / ssGSEA / MCPcounter / TIDE; spatial RCTD deconvolution"),
      ],
      softwareSkills: [
        { skillName: "AutoDock", iconifyTag: "mdi:molecule" },
        { skillName: "RDKit", iconifyTag: "logos:python" },
        { skillName: "Seurat", iconifyTag: "vscode-icons:file-type-r" },
        { skillName: "STRING", iconifyTag: "mdi:graph" },
        { skillName: "scikit-learn", iconifyTag: "logos:scikit-learn" },
        { skillName: "Cytoscape", iconifyTag: "mdi:graph-outline" },
      ],
    },
  ],
};

export const SkillBars: SkillBarsType[] = [
  {
    Stack: "Standardized Module Development (R/Python/Snakemake)",
    progressPercentage: "93",
  },
  {
    Stack: "Multi-omics Integration & Public Database Mining",
    progressPercentage: "92",
  },
  {
    Stack: "Mendelian Randomization & Drug Target Prioritization",
    progressPercentage: "90",
  },
  {
    Stack: "Cheminformatics & Molecular Docking",
    progressPercentage: "85",
  },
  {
    Stack: "Single-Cell & Spatial Transcriptomics",
    progressPercentage: "92",
  },
  {
    Stack: "Survival ML & Clinical Biomarker Modeling",
    progressPercentage: "88",
  },
];

export const educationInfo: EducationType[] = [
  {
    schoolName: "Emory University",
    subHeader: "M.S. in Biostatistics",
    duration: "",
    desc: "Statistical foundations for biomedical data analysis, clinical trial design, and survival analysis. Applied training in R, SAS, and statistical modeling for high-dimensional omics data.",
    grade: "",
    descBullets: [],
  },
  {
    schoolName: "Undergraduate University",
    subHeader: "B.S. in Biopharmacy (生物制药)",
    duration: "",
    desc: "Foundational training in pharmaceutical sciences with hands-on experience in compound mechanism research, drug-target interactions, and pharmacological evaluation.",
    grade: "",
    descBullets: [],
  },
];

export const experience: ExperienceType[] = [
  {
    role: "Bioinformatics & Cheminformatics Analyst",
    company: "Freelance / Project-based",
    companyLogo: "",
    date: "2024 - Present",
    desc: "Delivered 13 end-to-end analysis projects and developed a library of standardized, reusable analysis modules. Projects span the full drug-discovery data pipeline — from multi-omics data integration (GEO/TCGA/DepMap) and causal target prioritization (tri-omics MR + coloc), to network pharmacology, molecular docking, immune deconvolution, and clinical ML biomarker modeling. All workflows engineered as modular, config-driven pipelines with automated reporting.",
    descBullets: [
      "Built reusable module library: iklSurvML (117 ML combos), GraphBAN (AI compound-target), CellOmicsFramework (Snakemake sc/spatial pipeline), plus standardized enrichment / immune / prognosis / Venn modules",
      "6 MR + colocalization projects (eQTL/pQTL/mQTL) for causal drug target prioritization",
      "5 cheminformatics projects: SMILES processing, network pharmacology, AutoDock molecular docking, ADME/toxicity filtering",
    ],
  },
];

export const projects: ProjectType[] = [
  {
    name: "Projects Repository (13 End-to-End Analysis Projects)",
    desc: "13 delivered bioinformatics + cheminformatics projects: 6× MR/coloc (eQTL/pQTL/mQTL tri-omics), 5× network pharmacology & molecular docking (TCMSP, SMILES → target, AutoDock), 5× immune infiltration + prognosis/nomogram, 4× single-cell (Seurat/SCENIC/CellChat), 2× spatial transcriptomics (RCTD). Each project follows standardized, config-driven module design.",
    github: "https://github.com/lpf057810/Projects",
    link: "https://github.com/lpf057810/Projects",
  },
  {
    name: "iklSurvML — 117-Algorithm Survival ML Framework",
    desc: "R package integrating 10 survival ML algorithms (RSF, Lasso, Ridge, Enet, StepCox, CoxBoost, plsRcox, SuperPC, GBM, survivalsvm) into 117 combinations for robust prognostic biomarker screening. Includes risk score calculation, time-dependent AUC, C-index, and model comparison visualization.",
    github: "https://github.com/sher-l/iklSurvML",
    link: "https://github.com/sher-l/iklSurvML",
  },
  {
    name: "CellOmicsFramework — Snakemake sc/spatial Pipeline",
    desc: "Modular Snakemake framework for standardized single-cell & spatial transcriptomics: QC → Harmony integration → clustering → annotation → SCENIC/CellChat/InferCNV → spatial RCTD deconvolution. Config-driven, Dockerized, with automated report generation.",
    github: "https://github.com/iyun-sh/CellOmicsFramework",
    link: "https://github.com/iyun-sh/CellOmicsFramework",
  },
  {
    name: "Knowledge Base — Reusable Module Library",
    desc: "Curated module library including iklSurvML, CellOmicsFramework, GraphBAN (AI compound-target prediction), DrugReflector, and 8 standardized secure_zjx modules (BayesPrism, CytoTRACE, InferCNV, Cox, TIDE, etc.) — all with consistent run.sh + config + README architecture.",
    github: "https://github.com/lpf057810/knowledgebase",
    link: "https://github.com/lpf057810/knowledgebase",
  },
];

export const feedbacks: FeedbackType[] = [];

// See object prototype on /types/section.ts page
export const seoData: SEODataType = {
  title: "Bioinformatics & Cheminformatics Engineer | AI Drug Discovery Portfolio",
  description: greetings.description,
  author: "Bioinformatics & Cheminformatics Engineer",
  image: "https://avatars.githubusercontent.com/u/your-github-id?v=4",
  url: "https://lpf057810.github.io",
  keywords: [
    "Bioinformatics",
    "Cheminformatics",
    "AI Drug Discovery",
    "Standardized Module Development",
    "Multi-omics Integration",
    "Mendelian Randomization",
    "Network Pharmacology",
    "Molecular Docking",
    "Snakemake",
    "Survival Machine Learning",
    "Single-cell RNA-seq",
    "Spatial Transcriptomics",
    "Biostatistics",
    "Emory University",
    "GraphBAN",
    "iklSurvML",
    "Portfolio",
  ],
};
