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
  name: "Bioinformatics Analyst",
  title: "Hi all, I'm a Bioinformatics Analyst",
  description:
    "I'm a bioinformatics analyst specializing in single-cell/spatial transcriptomics, Mendelian randomization, multi-omics integration, and clinical machine-learning modeling. I have delivered 13+ end-to-end analysis projects covering scRNA-seq (Seurat/Harmony), spatial transcriptomics (RCTD), causal inference (TwoSampleMR/coloc), TCGA survival analysis, network pharmacology, immune infiltration, and molecular docking. I also build reusable analysis frameworks with Snakemake to standardize and scale bioinformatics pipelines.",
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
  subTitle: "BIOINFORMATICS ANALYST PASSIONATE ABOUT MULTI-OMICS DATA & CLINICAL INSIGHTS",
  data: [
    {
      title: "Single-Cell & Spatial Transcriptomics",
      lottieAnimationFile: "/lottie/skills/fullstack.json",
      skills: [
        emoji("⚡ Seurat v5 pipeline: QC → normalization → Harmony integration → clustering → annotation"),
        emoji("⚡ Cell type annotation with CellMarker + SingleR"),
        emoji("⚡ Spatial transcriptomics: Space Ranger output parsing + RCTD deconvolution"),
        emoji("⚡ Custom UMAP/tSNE visualization with scCustomize"),
      ],
      softwareSkills: [
        { skillName: "R", iconifyTag: "logos:r" },
        { skillName: "Seurat", iconifyTag: "vscode-icons:file-type-r" },
        { skillName: "Python", iconifyTag: "logos:python" },
        { skillName: "Scanpy", iconifyTag: "logos:python" },
        { skillName: "Linux", iconifyTag: "logos:linux-tux" },
        { skillName: "Docker", iconifyTag: "logos:docker-icon" },
        { skillName: "Git", iconifyTag: "akar-icons:github-fill" },
      ],
    },
    {
      title: "Statistical Genomics & Causal Inference",
      lottieAnimationFile: "/lottie/skills/cloudinfra.json",
      skills: [
        emoji("⚡ Mendelian Randomization: eQTL / pQTL / mQTL three-omics MR with TwoSampleMR"),
        emoji("⚡ Colocalization analysis (coloc) + comprehensive sensitivity tests"),
        emoji("⚡ DEG analysis: limma / DESeq2 + clusterProfiler GO/KEGG/GSEA enrichment"),
        emoji("⚡ TCGA survival: KM curves, Cox regression, nomogram construction"),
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
      title: "Clinical ML & Pipeline Engineering",
      lottieAnimationFile: "/lottie/build.json",
      skills: [
        emoji("⚡ Feature selection: LASSO + SVM-RFE; RCS restricted cubic splines"),
        emoji("⚡ Multi-model comparison + ROC calibration + nomogram"),
        emoji("⚡ Immune infiltration: CIBERSORT / ssGSEA"),
        emoji("⚡ Snakemake workflow engineering with modular config-driven design"),
      ],
      softwareSkills: [
        { skillName: "Snakemake", iconifyTag: "vscode-icons:file-type-python" },
        { skillName: "scikit-learn", iconifyTag: "logos:scikit-learn" },
        { skillName: "glmnet", iconifyTag: "vscode-icons:file-type-r" },
        { skillName: "AutoDock", iconifyTag: "mdi:molecule" },
        { skillName: "STRING", iconifyTag: "mdi:graph" },
        { skillName: "Bash", iconifyTag: "vscode-icons:file-type-shell" },
      ],
    },
  ],
};

export const SkillBars: SkillBarsType[] = [
  {
    Stack: "R / Bioconductor",
    progressPercentage: "95",
  },
  {
    Stack: "Single-Cell Analysis (Seurat/Scanpy)",
    progressPercentage: "92",
  },
  {
    Stack: "Mendelian Randomization & Causal Inference",
    progressPercentage: "90",
  },
  {
    Stack: "Python / Machine Learning",
    progressPercentage: "85",
  },
  {
    Stack: "Snakemake / Pipeline Engineering",
    progressPercentage: "80",
  },
];

export const educationInfo: EducationType[] = [
  {
    schoolName: "Your University",
    subHeader: "Degree in Bioinformatics / Computational Biology",
    duration: "",
    desc: "",
    grade: "",
    descBullets: [],
  },
];

export const experience: ExperienceType[] = [
  {
    role: "Bioinformatics Analyst",
    company: "Freelance / Project-based",
    companyLogo: "",
    date: "2024 - Present",
    desc: "Delivered 13+ end-to-end bioinformatics analysis projects spanning single-cell transcriptomics, spatial transcriptomics, Mendelian randomization, TCGA survival analysis, network pharmacology, immune infiltration, molecular docking, and clinical machine-learning modeling. Developed a reusable Snakemake-based analysis framework (CellOmicsFramework) for standardized single-cell and spatial transcriptomics pipelines.",
  },
];

export const projects: ProjectType[] = [
  {
    name: "Projects Repository (13 Bioinformatics Projects)",
    desc: "Complete code & documentation for 13 delivered analysis projects: Parkinson's scRNA (PIEZO1), Gastric Cancer multi-omics, NSCLC Network Pharmacology, High Myopia MR, Ovarian Cancer ceRNA, Ischemic Stroke biomarkers, Sepsis MR, Systemic Sclerosis MR, and more.",
    github: "https://github.com/lpf057810/Projects",
    link: "https://github.com/lpf057810/Projects",
  },
  {
    name: "Knowledge Base",
    desc: "Comprehensive bioinformatics knowledge base including the CellOmicsFramework (Snakemake-based single-cell/spatial analysis pipeline) and iklSurvML (R package for survival machine learning).",
    github: "https://github.com/lpf057810/knowledgebase",
    link: "https://github.com/lpf057810/knowledgebase",
  },
  {
    name: "CellOmicsFramework",
    desc: "Self-developed Snakemake framework for standardized single-cell and spatial transcriptomics analysis. Modular config-driven design covering QC, integration, clustering, annotation, and spatial deconvolution.",
    github: "https://github.com/iyun-sh/CellOmicsFramework",
    link: "https://github.com/iyun-sh/CellOmicsFramework",
  },
  {
    name: "iklSurvML",
    desc: "R package for integrative survival machine learning — combining multiple ML algorithms for robust prognostic modeling.",
    github: "https://github.com/sher-l/iklSurvML",
    link: "https://github.com/sher-l/iklSurvML",
  },
];

export const feedbacks: FeedbackType[] = [];

// See object prototype on /types/section.ts page
export const seoData: SEODataType = {
  title: "Bioinformatics Analyst Portfolio",
  description: greetings.description,
  author: "Bioinformatics Analyst",
  image: "https://avatars.githubusercontent.com/u/your-github-id?v=4",
  url: "https://lpf057810.github.io",
  keywords: [
    "Bioinformatics",
    "Single-cell",
    "Spatial Transcriptomics",
    "Mendelian Randomization",
    "Multi-omics",
    "Seurat",
    "Snakemake",
    "TCGA",
    "Portfolio",
  ],
};
