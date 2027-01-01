// Saytdagi barcha shaxsiy ma'lumotlar shu yerda. Ism, havola yoki matnni
// o'zgartirish uchun faqat shu faylni tahrirlang.
const config = {
  title: "Raximbek Raximov | Fullstack dasturchi, AI engineer",
  description: {
    long: "Raximbek Raximov, Buxorodagi fullstack dasturchi va AI engineer. Onlayn do‘konlar, o‘quv platformalar va real vaqtdagi o‘yinlar.",
    short:
      "Buxorodagi fullstack dasturchi va AI engineer Raximbek Raximovning portfoliosi.",
  },
  keywords: [
    "Raximbek Raximov",
    "portfolio",
    "fullstack dasturchi",
    "AI engineer",
    "veb sayt yaratish",
    "Buxoro",
    "React",
    "Next.js",
    "Node.js",
  ],
  author: "Raximbek Raximov",
  // bosh sahifada ism ostida chiqadigan qator
  tagline: "Fullstack dasturchi va AI engineer",
  email: "uzbrm95@gmail.com",
  site: "https://www.rakhimdev.uz",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    telegram: "https://t.me/r_15_02",
    linkedin: "https://www.linkedin.com/in/raximbek-raximov-42b99633b/",
    github: "https://github.com/rakhim1502",
  },

  // Shablon muallifi (MIT litsenziya). Iltimos, o'chirmang.
  template: {
    author: "Naresh Khatri",
    url: "https://github.com/Naresh-Khatri/3d-portfolio",
  },
};
export { config };
