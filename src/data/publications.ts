import type { T } from "./profile";

export type Publication = {
  title: string;
  authors: string[]; // exactly as published; "Pengfei Lou" is highlighted automatically
  venue: string;
  venueShort: string;
  year: number;
  details: string;
  doi: string;
  type: "journal" | "conference";
  equalContribution?: boolean;
  summary: T;
  highlights: T[];
};

export const SELF = "Pengfei Lou";

export const publications: Publication[] = [
  {
    title:
      "Interpretable artificial intelligence to predict preoperative risk factors for failure to rescue after coronary artery bypass grafting",
    authors: ["Rameshbabu Manyam", "Pengfei Lou", "Hong-Jui Shen", "Zhanxu Liu", "Yanqing Zhang", "Xiao Hu", "William Brent Keeling"],
    venue: "The Journal of Thoracic and Cardiovascular Surgery",
    venueShort: "JTCVS",
    year: 2026,
    details: "171(5): 1079–1089",
    doi: "10.1016/j.jtcvs.2025.09.039",
    type: "journal",
    equalContribution: true,
    summary: {
      en: "Retrospective cohort of 9,974 isolated CABG patients; RFECV feature selection and interpretable machine learning identify preoperative drivers of failure to rescue.",
      zh: "基于 9,974 例孤立性 CABG 回顾性队列，结合 RFECV 特征选择与可解释机器学习，识别术后救援失败的术前风险因素。",
    },
    highlights: [
      { en: "Co-first author", zh: "共同第一作者" },
      { en: "Random forest AUPRC 0.78 on a highly imbalanced outcome", zh: "在高度不平衡结局上随机森林 AUPRC 0.78" },
      { en: "SHAP ranks top-12 preoperative risk factors (age, albumin, bilirubin …)", zh: "SHAP 给出前 12 位术前风险因素（年龄、白蛋白、胆红素等）" },
    ],
  },
  {
    title: "Predicting Risk Factors for Suicidal Ideation Using Interpretable Artificial Intelligence Methods",
    authors: ["Rameshbabu Manyam", "June Yun", "Pengfei Lou", "Lori N Scott", "Robert T Krafty"],
    venue: "2025 IEEE International Conference on Bioinformatics and Biomedicine (BIBM)",
    venueShort: "IEEE BIBM",
    year: 2025,
    details: "pp. 7028–7035",
    doi: "10.1109/BIBM66473.2025.11357209",
    type: "conference",
    summary: {
      en: "National survey cohort (NSDUH, n = 87,507) with 50 sociodemographic and psychological variables; six ML algorithms compared with SHAP-based interpretation.",
      zh: "基于美国全国调查 NSDUH（n = 87,507）的 50 项社会人口与心理变量，比较 6 种机器学习算法并用 SHAP 解释。",
    },
    highlights: [{ en: "XGBoost test PR-AUC 0.874", zh: "XGBoost 测试集 PR-AUC 0.874" }],
  },
  {
    title:
      "Interpretable artificial intelligence for predicting blood transfusion after surgery for femoral shaft fractures: A retrospective analysis",
    authors: ["Rameshbabu Manyam", "Puneet Gupta", "Pengfei Lou", "Rui Guo", "Andrew Carro", "Eric R. Heinz"],
    venue: "Indian Journal of Anaesthesia",
    venueShort: "Indian J Anaesth",
    year: 2026,
    details: "70(3): 467–476",
    doi: "10.4103/ija.ija_810_25",
    type: "journal",
    summary: {
      en: "Interpretable preoperative model for transfusion risk after femoral shaft fracture surgery.",
      zh: "股骨干骨折术后输血风险的可解释术前预测模型。",
    },
    highlights: [],
  },
  {
    title: "AI-driven Models with Effective Feature Selection Accurately Predict ICU Admission after Laparoscopic Cholecystectomy",
    authors: ["Pengfei Lou", "Rameshbabu Manyam"],
    venue: "2024 IEEE International Conference on Bioinformatics and Biomedicine (BIBM)",
    venueShort: "IEEE BIBM",
    year: 2024,
    details: "pp. 6482–6489",
    doi: "10.1109/BIBM62325.2024.10821955",
    type: "conference",
    summary: {
      en: "EHR-based retrospective cohort; feature selection plus interpretable models support ICU resource planning after laparoscopic cholecystectomy.",
      zh: "基于电子病历的回顾性队列，通过特征选择与可解释模型预测腹腔镜胆囊切除术后 ICU 入院，辅助 ICU 资源规划。",
    },
    highlights: [{ en: "First author", zh: "第一作者" }],
  },
  {
    title: "Long short-term memory model for COVID-19 forecasting",
    authors: ["Pengfei Lou"],
    venue: "Theoretical and Natural Science (Proceedings of ICEGEE 2024)",
    venueShort: "ICEGEE",
    year: 2024,
    details: "37(1): 184–191",
    doi: "10.54254/2753-8818/37/20240154",
    type: "conference",
    summary: {
      en: "LSTM time-series model capturing short- and long-term dependencies in COVID-19 case trajectories.",
      zh: "LSTM 时间序列模型，刻画 COVID-19 病例曲线的短期与长期依赖。",
    },
    highlights: [{ en: "Sole author", zh: "独立作者" }],
  },
];
