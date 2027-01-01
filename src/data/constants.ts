// Tartib = klaviaturadagi joylashuv, har qatorda 6 ta tugma
export enum SkillNames {
  JS = "js",
  TS = "ts",
  REACT = "react",
  NEXTJS = "nextjs",
  TAILWIND = "tailwind",
  GSAP = "gsap",
  NODEJS = "nodejs",
  EXPRESS = "express",
  SOCKETIO = "socketio",
  PYTHON = "python",
  FASTAPI = "fastapi",
  CLAUDE = "claude",
  POSTGRES = "postgres",
  MONGODB = "mongodb",
  REDIS = "redis",
  PRISMA = "prisma",
  DOCKER = "docker",
  GIT = "git",
}

export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
  /** 3D tugma ustidagi logotip; berilmasa icon ishlatiladi. */
  keyboardIcon?: string;
  /** 3D tugmaning plastik rangi. */
  keyboardColor?: string;
  /** Klaviatura tugmasi kodi, masalan KeyJ. Odatda tartib bo'yicha Q, W, E... */
  shortcut?: string;
};

const skill = (
  id: number,
  name: SkillNames,
  label: string,
  color: string,
  shortDescription: string
): Skill => ({
  id,
  name,
  label,
  shortDescription,
  color,
  icon: `/assets/keyboard/logos/${name}.svg`,
  keyboardIcon: `/assets/keyboard/logos/${name}.svg`,
  keyboardColor: color,
});

export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.JS]: skill(1, SkillNames.JS, "JavaScript", "#ff9408", "Saytni jonlantiradigan til"),
  [SkillNames.TS]: skill(2, SkillNames.TS, "TypeScript", "#1d7fe0", "Xatoni mijozdan oldin topadi"),
  [SkillNames.REACT]: skill(3, SkillNames.REACT, "React", "#00b4d8", "Loyihalarimning deyarli hammasi shunda"),
  [SkillNames.NEXTJS]: skill(4, SkillNames.NEXTJS, "Next.js", "#3a3550", "Shu sayt ham, Sherkhan Asalchi ham"),
  [SkillNames.TAILWIND]: skill(5, SkillNames.TAILWIND, "Tailwind CSS", "#14b8a6", "Dizayndan kodgacha eng qisqa yo‘l"),
  [SkillNames.GSAP]: skill(6, SkillNames.GSAP, "GSAP", "#2fa84f", "Klaviatura shu bilan aylanyapti"),
  [SkillNames.NODEJS]: skill(7, SkillNames.NODEJS, "Node.js", "#2e8b3d", "Server tomoni ham JavaScript"),
  [SkillNames.EXPRESS]: skill(8, SkillNames.EXPRESS, "Express", "#4a4363", "API uchun yengil va tez"),
  [SkillNames.SOCKETIO]: skill(9, SkillNames.SOCKETIO, "Socket.io", "#7a3ff2", "Mafiyada hamma bir vaqtda o‘ynaydi"),
  [SkillNames.PYTHON]: skill(10, SkillNames.PYTHON, "Python", "#3572b0", "AI bilan gaplashadigan til"),
  [SkillNames.FASTAPI]: skill(11, SkillNames.FASTAPI, "FastAPI", "#009485", "AI modelni API’ga aylantiraman"),
  [SkillNames.CLAUDE]: skill(12, SkillNames.CLAUDE, "Claude", "#d97757", "LLM ilovalar va RAG tizimlari"),
  [SkillNames.POSTGRES]: skill(13, SkillNames.POSTGRES, "PostgreSQL", "#2f6fa8", "Tartibni sevadigan baza"),
  [SkillNames.MONGODB]: skill(14, SkillNames.MONGODB, "MongoDB", "#12a150", "Tez o‘zgaradigan loyihalar uchun"),
  [SkillNames.REDIS]: skill(15, SkillNames.REDIS, "Redis", "#e5352b", "Javob bir zumda tayyor"),
  [SkillNames.PRISMA]: skill(16, SkillNames.PRISMA, "Prisma", "#d6409f", "Baza bilan TypeScript’da gaplashaman"),
  [SkillNames.DOCKER]: skill(17, SkillNames.DOCKER, "Docker", "#1a8fe3", "Hamma kompyuterda bir xil ishlaydi"),
  [SkillNames.GIT]: skill(18, SkillNames.GIT, "Git", "#f4511e", "Har bir o‘zgarish tarixda qoladi"),
};

// Davom etayotgan ishning oxirgi sanasi. Yonida yashil nuqta chiqadi.
export const NOW = "hozir";

export type Experience = {
  id: number;
  periods: { start: string; end: string }[];
  title: string;
  company: string;
  description: string[];
  skills: SkillNames[];
};

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    periods: [{ start: "2025", end: NOW }],
    title: "Junior dasturchi",
    company: "Frilans",
    description: [
      "Kichik va o‘rta biznes uchun veb saytlar va ilovalar ishlab chiqaman.",
      "Onlayn do‘kon, sayohat agentligi va o‘quv markazi saytlarini interfeysidan serverigacha o‘zim quraman.",
    ],
    skills: [
      SkillNames.REACT,
      SkillNames.NEXTJS,
      SkillNames.NODEJS,
      SkillNames.EXPRESS,
      SkillNames.MONGODB,
    ],
  },
  {
    id: 2,
    periods: [{ start: "4-kurs", end: NOW }],
    title: "Talaba",
    company: "Buxoro davlat universiteti",
    description: [
      "Aniq fanlar va intellektual muhandislik texnologiyalari yo‘nalishi.",
      "AI engineering bilan shug‘ullanaman, asosiy qiziqishim LLM va RAG tizimlari.",
    ],
    skills: [SkillNames.PYTHON, SkillNames.FASTAPI, SkillNames.CLAUDE],
  },
];
