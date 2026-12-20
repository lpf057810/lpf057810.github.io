import type { Lang, T } from "../data/profile";

export const ui = {
  nav: {
    about: { en: "About", zh: "关于" },
    publications: { en: "Publications", zh: "论文" },
    projects: { en: "Projects", zh: "项目" },
    writing: { en: "Notes", zh: "笔记" },
    cv: { en: "CV", zh: "简历" },
  },
  sections: {
    interests: { en: "Research Interests", zh: "研究兴趣" },
    education: { en: "Education", zh: "教育背景" },
    news: { en: "News", zh: "动态" },
    selectedPubs: { en: "Selected Publications", zh: "代表论文" },
    allPubs: { en: "All publications →", zh: "全部论文 →" },
    featured: { en: "Featured Projects", zh: "代表项目" },
    allProjects: { en: "All projects →", zh: "全部项目 →" },
    experience: { en: "Experience", zh: "工作与研究经历" },
    skills: { en: "Skills", zh: "技能" },
    contact: { en: "Contact", zh: "联系方式" },
  },
  labels: {
    journal: { en: "Journal", zh: "期刊" },
    conference: { en: "Conference", zh: "会议" },
    bibtex: { en: "BibTeX", zh: "BibTeX" },
    copied: { en: "Copied", zh: "已复制" },
    pubNote: {
      en: "Author lists are shown exactly as published; my name is in bold (* indicates equal contribution / co-first author).",
      zh: "作者顺序与正式发表版本一致，本人姓名加粗（* 表示同等贡献 / 共同第一作者）。",
    },
    projectNote: {
      en: "Project pages describe architecture, methods and aggregate metrics only. Source code and client data are private.",
      zh: "项目页仅介绍架构、方法与汇总指标；源码与客户数据不公开。",
    },
    cvDownload: { en: "Full CV available on request by email.", zh: "完整简历可通过邮件索取。" },
    langSwitch: { en: "中文", zh: "English" },
  },
} satisfies Record<string, Record<string, T>>;

export function t(value: T, lang: Lang): string {
  return value[lang];
}

export function path(lang: Lang, page = ""): string {
  const clean = page.replace(/^\/+|\/+$/g, "");
  if (lang === "zh") return clean ? `/zh/${clean}/` : "/zh/";
  return clean ? `/${clean}/` : "/";
}

export function altPath(lang: Lang, page = ""): string {
  return path(lang === "en" ? "zh" : "en", page);
}
