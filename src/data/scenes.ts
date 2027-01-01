// Har bir bo'limning osmoni. Ranglarni shu yerda almashtiring:
// sky: tepadan ufqqacha bo'lgan ranglar
// orb: quyosh yoki oy rangi, orbX / orbY: ekrandagi joyi (%), orbSize: kattaligi (vmin)
// far / near: uzoq va yaqin shahar soyasining rangi
export type Scene = {
  id: "hero" | "skills" | "experience" | "projects" | "contact";
  sky: [string, string, string, string];
  orb: string;
  orbX: number;
  orbY: number;
  orbSize: number;
  far: string;
  near: string;
};

export const SCENES: Scene[] = [
  {
    // Shom: Buxoro ustida quyosh botmoqda
    id: "hero",
    sky: ["#0a0f33", "#2b1a63", "#a32c6b", "#ff8a3d"],
    orb: "#ffd27a",
    orbX: 74,
    orbY: 66,
    orbSize: 34,
    far: "#5b2160",
    near: "#120a2a",
  },
  {
    // Tun: firuza osmon, oy
    id: "skills",
    sky: ["#03101c", "#05283a", "#0a5560", "#16908c"],
    orb: "#eafcf5",
    orbX: 84,
    orbY: 20,
    orbSize: 11,
    far: "#0b4450",
    near: "#021019",
  },
  {
    // Yarim tun: ko'k-binafsha
    id: "experience",
    sky: ["#070722", "#171552", "#33269a", "#5d4be0"],
    orb: "#f1ecff",
    orbX: 18,
    orbY: 18,
    orbSize: 9,
    far: "#241c78",
    near: "#060619",
  },
  {
    // Qizil shafaq
    id: "projects",
    sky: ["#1b0618", "#560c38", "#bd2440", "#ff6b3a"],
    orb: "#ffb25e",
    orbX: 50,
    orbY: 76,
    orbSize: 44,
    far: "#741533",
    near: "#1b0515",
  },
  {
    // Tong
    id: "contact",
    sky: ["#06203c", "#0e4a73", "#2f93a8", "#ffd083"],
    orb: "#fff0c2",
    orbX: 28,
    orbY: 72,
    orbSize: 22,
    far: "#1c6480",
    near: "#04182c",
  },
];
