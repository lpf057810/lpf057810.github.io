export type Lang = "en" | "zh";
export type T = { en: string; zh: string };

export const profile = {
  name: { en: "Pengfei Lou", zh: "楼鹏飞" } as T,
  altName: { en: "楼鹏飞", zh: "Pengfei Lou" } as T,
  role: {
    en: "Bioinformatics Engineer · Biostatistics M.S. (Emory)",
    zh: "生物信息工程师 · 埃默里大学生物统计硕士",
  } as T,
  location: { en: "Shanghai, China", zh: "中国 · 上海" } as T,
  email: "pengfei_lou@yeah.net",
  github: "https://github.com/lpf057810",
  photo: "/images/profile.jpg",
  bio: {
    en: [
      "I am a bioinformatics engineer in Shanghai working at the intersection of <strong>biostatistics, multi-omics analysis, and AI-driven research automation</strong>. I received my M.S. in Biostatistics (with a Certificate in Data Science) from <strong>Emory University</strong> in 2025, after a B.S. in Biopharmaceuticals.",
      "My work spans two threads. On the analysis side, I deliver end-to-end studies in single-cell and spatial transcriptomics, Mendelian randomization, multi-omics integration, and interpretable clinical machine learning. On the engineering side, I design <strong>reproducible analysis infrastructure</strong>: a multi-user AI execution platform that compiles analysis plans into contract-checked pipelines, a library of 29 industrialized analysis modules, and a hybrid-retrieval knowledge system that grounds AI assistance in verified code.",
      "During my graduate studies I led interpretable risk-prediction research on large clinical cohorts, published in <em>The Journal of Thoracic and Cardiovascular Surgery</em> and IEEE BIBM.",
    ],
    zh: [
      "我是一名在上海工作的生物信息工程师，关注<strong>生物统计、多组学分析与 AI 驱动的科研自动化</strong>的交叉方向。2025 年毕业于<strong>埃默里大学（Emory University）</strong>，获生物统计硕士学位及数据科学证书；本科专业为生物制药。",
      "我的工作分为两条主线。分析方面，独立完成单细胞与空间转录组、孟德尔随机化、多组学整合及可解释临床机器学习的端到端研究；工程方面，设计<strong>可复现的分析基础设施</strong>：将分析方案编译为契约校验流水线的多用户 AI 执行平台、29 个工业化分析模块组成的模块库，以及让 AI 辅助建立在已验证代码之上的混合检索知识系统。",
      "研究生期间，我主导了基于大样本临床队列的可解释风险预测研究，成果发表于《The Journal of Thoracic and Cardiovascular Surgery》和 IEEE BIBM。",
    ],
  },
  interests: {
    en: [
      "Single-cell & spatial transcriptomics",
      "Causal inference (Mendelian randomization)",
      "Interpretable clinical machine learning",
      "Reproducible, AI-assisted analysis platforms",
    ],
    zh: ["单细胞与空间转录组", "因果推断（孟德尔随机化）", "可解释临床机器学习", "可复现的 AI 辅助分析平台"],
  },
  education: [
    {
      degree: { en: "M.S. in Biostatistics, Certificate in Data Science", zh: "生物统计硕士 · 数据科学证书" } as T,
      school: { en: "Emory University, Atlanta, GA, USA", zh: "美国埃默里大学（亚特兰大）" } as T,
      period: "2023 – 2025",
    },
    {
      degree: { en: "B.S. in Biopharmaceuticals", zh: "生物制药 本科" } as T,
      school: { en: "Zhejiang Wanli University, Ningbo, China", zh: "浙江万里学院（宁波）" } as T,
      period: "2019 – 2023",
    },
  ],
};

export const news: { date: string; text: T }[] = [
  {
    date: "2026-12",
    text: {
      en: "Released v1.1 of my industrialized module standard: locked environments, end-to-end tests, and CI for every module.",
      zh: "发布模块工业化标准 v1.1：每个模块配备锁定环境、端到端测试与持续集成。",
    },
  },
  {
    date: "2026-05",
    text: {
      en: "Our CABG failure-to-rescue prediction paper is published in <em>The Journal of Thoracic and Cardiovascular Surgery</em>.",
      zh: "CABG 术后救援失败预测论文发表于《The Journal of Thoracic and Cardiovascular Surgery》。",
    },
  },
  {
    date: "2026-03",
    text: {
      en: "Paper on interpretable transfusion prediction after femoral shaft fracture surgery published in <em>Indian Journal of Anaesthesia</em>.",
      zh: "股骨干骨折术后输血可解释预测论文发表于《Indian Journal of Anaesthesia》。",
    },
  },
  {
    date: "2026-02",
    text: {
      en: "Joined Shanghai Yuanzi Biotechnology as a Bioinformatics Engineer, leading analysis delivery and platform engineering.",
      zh: "加入上海源兹生物，任生物信息工程师，负责分析交付与平台工程。",
    },
  },
  {
    date: "2025-12",
    text: {
      en: "Paper on suicidal ideation risk prediction presented at IEEE BIBM 2025.",
      zh: "自杀意念风险预测论文发表于 IEEE BIBM 2025。",
    },
  },
  {
    date: "2025-05",
    text: { en: "Graduated from Emory University with an M.S. in Biostatistics.", zh: "从埃默里大学生物统计专业硕士毕业。" },
  },
];
