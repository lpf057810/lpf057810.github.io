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
    "I'm a bioinformatics & cheminformatics engineer focused on AI-driven drug target discovery. I design and maintain data-analysis pipelines that span the full target-discovery loop — from multi-omics data integration (NGS, scRNA-seq, methylation, TCGA/GEO/DepMap databases) and causal target prioritization (eQTL/pQTL MR + colocalization), to drug-target network construction, molecular docking, and compound-target interaction analysis. I build reproducible Snakemake/Docker workflows and have a strong interest in aging, neurodegenerative, and metabolic disease research.",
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
  subTitle: "BIOINFORMATICS + CHEMOINFORMATICS DATA PIPELINES FOR AI-DRIVEN DRUG DISCOVERY",
  data: [
    {
      title: "Multi-omics Data Integration & Analysis Scripts",
      lottieAnimationFile: "/lottie/skills/fullstack.json",
      skills: [
        emoji("⚡ NGS data pipelines: Bulk-RNA, DNA, scRNA-seq, methylation & CNV data acquisition, QC, fusion"),
        emoji("⚡ Public database mining: GEO, ENCODE, TCGA, DepMap, OMIM, gnomAD, ClinVar"),
        emoji("⚡ Drug-target & PPI network construction with STRING, pathway enrichment (GO/KEGG/GSEA)"),
        emoji("⚡ Reproducible workflows with Snakemake + Docker; data visualization & reporting"),
      ],
      softwareSkills: [
        { skillName: "R", iconifyTag: "logos:r" },
        { skillName: "Python", iconifyTag: "logos:python" },
        { skillName: "Seurat", iconifyTag: "vscode-icons:file-type-r" },
        { skillName: "Snakemake", iconifyTag: "vscode-icons:file-type-python" },
        { skillName: "Docker", iconifyTag: "logos:docker-icon" },
        { skillName: "Linux/Bash", iconifyTag: "logos:linux-tux" },
      ],
    },
    {
      title: "Causal Inference & Drug Target Prioritization",
      lottieAnimationFile: "/lottie/skills/cloudinfra.json",
      skills: [
        emoji("⚡ Mendelian Randomization: eQTL / pQTL / mQTL three-omics MR with TwoSampleMR"),
        emoji("⚡ Colocalization (coloc) + comprehensive sensitivity tests for causal target validation"),
        emoji("⚡ Target prioritization: integrating GWAS + QTL + survival + pathway evidence"),
        emoji("⚡ TCGA survival: KM curves, Cox regression, nomogram for clinical target validation"),
      ],
      softwareSkills: [
        { skillName: "TwoSampleMR", iconifyTag: "vscode-icons:file-type-r" },
        { skillName: "coloc", iconifyTag: "vscode-icons:file-type-r" },
        { skillName: "limma", iconifyTag: "vscode-icons:file-type-r" },
        { skillName: "DESeq2", iconifyTag: "vscode-icons:file-type-r" },
        { skillName: "survival", iconifyTag: "vscode-icons:file-type-r" },
        { skillName: "GWAS", iconifyTag: "mdi:dna" },
      ],
    },
    {
      title: "Cheminformatics, Molecular Docking & AI/ML",
      lottieAnimationFile: "/lottie/build.json",
      skills: [
        emoji("⚡ Network pharmacology: compound-target mapping, active-ingredient screening, hub-gene ID"),
        emoji("⚡ Molecular docking: AutoDock Vina compound-protein binding affinity prediction"),
        emoji("⚡ Compound data processing: SMILES, molecular fingerprints, drug-likeness (Lipinski) evaluation"),
        emoji("⚡ Clinical ML: LASSO + SVM-RFE feature selection, immune deconvolution (CIBERSORT/ssGSEA)"),
      ],
      softwareSkills: [
        { skillName: "AutoDock", iconifyTag: "mdi:molecule" },
        { skillName: "RDKit", iconifyTag: "logos:python" },
        { skillName: "STRING", iconifyTag: "mdi:graph" },
        { skillName: "scikit-learn", iconifyTag: "logos:scikit-learn" },
        { skillName: "clusterProfiler", iconifyTag: "vscode-icons:file-type-r" },
        { skillName: "Cytoscape", iconifyTag: "mdi:graph-outline" },
      ],
    },
  ],
};

export const SkillBars: SkillBarsType[] = [
  {
    Stack: "Multi-omics Data Integration & Pipeline Development",
    progressPercentage: "92",
  },
  {
    Stack: "Cheminformatics & Molecular Docking",
    progressPercentage: "85",
  },
  {
    Stack: "Mendelian Randomization & Drug Target Prioritization",
    progressPercentage: "90",
  },
  {
    Stack: "R / Python / Bioconductor",
    progressPercentage: "95",
  },
  {
    Stack: "Single-Cell & Spatial Transcriptomics (Seurat/Scanpy)",
    progressPercentage: "92",
  },
  {
    Stack: "Snakemake / Docker Workflow Engineering",
    progressPercentage: "82",
  },
];

export const educationInfo: EducationType[] = [
  {
    schoolName: "Your University",
    subHeader: "Master's in Bioinformatics / Computational Biology",
    duration: "",
    desc: "",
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
    desc: "Delivered 13+ end-to-end analysis projects covering the full AI drug-discovery data pipeline — from multi-omics data integration (GEO/TCGA/DepMap) and causal target prioritization (eQTL/pQTL MR + colocalization), to drug-target network construction, molecular docking, and clinical ML biomarker modeling. Developed reusable Snakemake/Docker pipelines for reproducible, scalable analysis.",
    descBullets: [
      "Built compound-target & PPI networks via network pharmacology + molecular docking (AutoDock)",
      "Prioritized therapeutic targets integrating GWAS + QTL + survival + pathway evidence",
      "Engineered modular, config-driven Snakemake pipelines (CellOmicsFramework) with Docker support",
    ],
  },
];

export const projects: ProjectType[] = [
  {
    name: "Projects Repository (13 Drug Discovery Pipelines)",
    desc: "End-to-end code & docs for 13 analysis projects spanning bio + cheminformatics: NSCLC Network Pharmacology (compound-target networks + molecular docking), Parkinson's scRNA (PIEZO1), Gastric Cancer multi-omics, High Myopia MR (causal target prioritization), Ovarian Cancer ceRNA, Ischemic Stroke biomarkers, Sepsis MR, Systemic Sclerosis MR, and more.",
    github: "https://github.com/lpf057810/Projects",
    link: "https://github.com/lpf057810/Projects",
  },
  {
    name: "CellOmicsFramework (Snakemake Pipeline)",
    desc: "Self-developed Snakemake framework for standardized single-cell and spatial transcriptomics analysis — modular, config-driven design covering QC, batch-effect integration (Harmony), clustering, cell-type annotation, and spatial deconvolution (RCTD). Dockerized for reproducible, scalable deployment.",
    github: "https://github.com/iyun-sh/CellOmicsFramework",
    link: "https://github.com/iyun-sh/CellOmicsFramework",
  },
  {
    name: "iklSurvML (Integrative Survival ML)",
    desc: "R package for integrative survival machine learning — combining LASSO, SVM-RFE, and RSF for robust prognostic biomarker modeling and clinical target validation.",
    github: "https://github.com/sher-l/iklSurvML",
    link: "https://github.com/sher-l/iklSurvML",
  },
  {
    name: "Knowledge Base",
    desc: "Comprehensive bioinformatics & cheminformatics knowledge base including CellOmicsFramework, iklSurvML, and curated reference materials for multi-omics integration, network pharmacology, and causal inference workflows.",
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
    "Drug Target Discovery",
    "Multi-omics Integration",
    "Network Pharmacology",
    "Molecular Docking",
    "Mendelian Randomization",
    "Chemo. ML",
    "Snakemake",
    "Single-cell",
    "Spatial Transcriptomics",
    "RDKit",
    "AutoDock",
    "TCGA",
    "Portfolio",
  ],
};
