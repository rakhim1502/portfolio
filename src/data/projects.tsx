import { TypographyP } from "@/components/ui/typography";
import SlideShow from "@/components/slide-show";
import { ReactNode } from "react";

const SHOTS = "/assets/projects-screenshots";

// Logotipni matn rangida chizadi.
const MaskIcon = ({ src, title }: { src: string; title?: string }) => (
  <span
    role="img"
    aria-label={title}
    className="block bg-current"
    style={{
      width: "1em",
      height: "1em",
      WebkitMask: `url(${src}) center / contain no-repeat`,
      mask: `url(${src}) center / contain no-repeat`,
    }}
  />
);

export type Skill = { title: string; bg: string; fg: string; icon: ReactNode };

const brand = (title: string, file: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <MaskIcon src={`/assets/logos/${file}`} title={title} />,
});

const react = brand("React", "react-mono.svg");
const next = brand("Next.js", "nextdotjs-mono.svg");
const node = brand("Node.js", "nodedotjs-mono.svg");
const express = brand("Express", "express-mono.svg");
const mongo = brand("MongoDB", "mongodb-mono.svg");
const socketio = brand("Socket.io", "socketdotio-mono.svg");

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  skills: { frontend: Skill[]; backend: Skill[] };
  content: ReactNode;
  github?: string;
  live: string;
};

type ProjectInput = Omit<Project, "src" | "content"> & { lead: string; text: string };

// Yangi loyiha qo'shish: rasmni public/assets/projects-screenshots/<id>.webp
// qilib saqlang va quyidagi ro'yxatga bitta yozuv qo'shing.
const list: ProjectInput[] = [
  {
    id: "sherkhan",
    title: "Sherkhan Asalchi",
    category: "Onlayn do‘kon",
    live: "https://www.sherkhanasalchi.uz/",
    github: "https://github.com/rakhim1502/sherkhan_asalchi",
    skills: { frontend: [next, react], backend: [node, mongo] },
    lead: "Tabiiy asal sotadigan oilaviy brendning onlayn do‘koni.",
    text: "To‘liq savdo platformasi: mahsulot katalogi, savat, to‘lov tizimi va admin panel. Xaridor aksiyalarni ko‘radi, savolini esa saytdagi chatda yozadi.",
  },
  {
    id: "mafia",
    title: "Mafia Online",
    category: "Real vaqtdagi o‘yin",
    live: "https://mafia-game-roan-pi.vercel.app/",
    github: "https://github.com/rakhim1502/MafiaGame",
    skills: { frontend: [react], backend: [node, socketio, mongo] },
    lead: "Do‘stlar bilan brauzerda o‘ynaladigan mafiya.",
    text: "Bir o‘yinchi xona ochadi, qolganlar 6 xonali kod bilan qo‘shiladi. O‘yindagi har bir harakat Socket.io orqali hammaga darhol yetib boradi.",
  },
  {
    id: "jasmin",
    title: "Jasmin Travel",
    category: "Sayohat",
    live: "https://jasmin-travel.vercel.app/",
    github: "https://github.com/rakhim1502/jasmin_travel",
    skills: { frontend: [react], backend: [node, express, mongo] },
    lead: "Buxorodan O‘zbekiston bo‘ylab turlar.",
    text: "Sayohat agentligi uchun tur bron qilish tizimi. Mehmon yo‘nalishlarni ko‘radi, turni tanlaydi va shu yerning o‘zida buyurtma beradi.",
  },
  {
    id: "xuron",
    title: "Xuron Education",
    category: "Ta’lim",
    live: "https://xuron-education-full.vercel.app/",
    github: "https://github.com/rakhim1502/xuron-education-full",
    skills: { frontend: [react], backend: [node, express, mongo] },
    lead: "O‘quv markazi uchun to‘liq platforma.",
    text: "Kurslar, o‘qituvchilar, galereya va blog bitta saytda. O‘quvchi ro‘yxatdan o‘tadi va o‘ziga mos kursni topadi.",
  },
  {
    id: "eventora",
    title: "Eventora",
    category: "Tadbirlar",
    live: "https://booking-event-ecru.vercel.app/",
    github: "https://github.com/rakhim1502/booking-event",
    skills: { frontend: [react], backend: [node, express, mongo] },
    lead: "Tadbirni topish va joy band qilish.",
    text: "Konferensiya, konsert va seminarlarni nomi bo‘yicha qidirish, tashkil etish va ularga chipta olish platformasi.",
  },
  {
    id: "makon",
    title: "Makon Shop",
    category: "Ijara",
    live: "https://makon-shop.vercel.app/",
    github: "https://github.com/rakhim1502/makon_shop",
    skills: { frontend: [react], backend: [node, express, mongo] },
    lead: "Tog‘ sayohati uchun jihozlar ijarasi.",
    text: "Chodir va boshqa lager jihozlarini sotib olmasdan ijaraga olish mumkin. Yetkazib berish butun O‘zbekiston bo‘ylab.",
  },
  {
    id: "piknic",
    title: "Piknic_uz",
    category: "Onlayn do‘kon",
    live: "https://picnik-uz.vercel.app/",
    github: "https://github.com/rakhim1502/picnik_uz",
    skills: { frontend: [react], backend: [node, express, mongo] },
    lead: "Tabiatga chiqish anjomlari do‘koni.",
    text: "Mahsulot katalogi, savat va admin panel. Xaridor buyurtmasi qayerda ekanini saytning o‘zidan kuzatib boradi.",
  },
  {
    id: "hpacademy",
    title: "HP Academy",
    category: "Ta’lim",
    live: "https://harry-potter-academy.vercel.app/",
    github: "https://github.com/rakhim1502/harry-potter-academy",
    skills: { frontend: [react], backend: [node, express, mongo] },
    lead: "Ingliz tili va IELTS o‘quv markazi sayti.",
    text: "Kurslar, ustozlar, galereya va blog. Saytdan bepul darsga yozilish mumkin, kontentni esa administrator boshqaradi.",
  },
];

const projects: Project[] = list.map(({ lead, text, ...project }) => ({
  ...project,
  src: `${SHOTS}/${project.id}.webp`,
  content: (
    <div>
      <TypographyP className="text-2xl">{lead}</TypographyP>
      <TypographyP className="mb-8 max-w-[65ch] text-lg text-muted-foreground">{text}</TypographyP>
      <SlideShow images={[`${SHOTS}/${project.id}.webp`]} />
    </div>
  ),
}));

export default projects;
