/* ================================================
   RAKHIM.DEV — PREMIUM PORTFOLIO SCRIPT
   i18n: UZ / RU / EN  +  Three.js 3D
================================================ */

/* ===========================
   TRANSLATIONS
=========================== */
const i18n = {
  uz: {
    'nav.about':      "Haqimda",
    'nav.skills':     "Ko'nikmalar",
    'nav.projects':   "Loyihalar",
    'nav.experience': "Tajriba",
    'nav.contact':    "Bog'lanish",

    'hero.tag':       "Fullstack Developer · Buxoro, O'zbekiston",
    'hero.greeting':  "Salom, men",
    'hero.sub':       "Men <em>Frontend va Backend</em> texnologiyalari bo'yicha tajribali fullstack dasturchi. Murakkab g'oyalarni <em class=\"typed-em\"><span id=\"typedText\"></span><span class=\"typed-cursor\">|</span></em> tatbiq etaman.",
    'hero.cta1':      "Loyihalarni ko'rish",
    'hero.cta2':      "CV Yuklab olish",
    'hero.stat1':     "Yillik tajriba",
    'hero.stat2':     "Tugatilgan loyiha",
    'hero.stat3':     "Texnologiya",

    'skills.label':   "// 02. Ko'nikmalar",
    'skills.title':   "Texnik ekspertiza",
    'skills.sub':     "Frontend dan Backend gacha — to'liq texnologiya steki",
    'skills.drag':    "drag to rotate",
    'skills.fe.name': "Frontend",
    'skills.fe.desc': "Zamonaviy va responsive UI/UX yaratish, interaktiv veb ilovalar",
    'skills.be.name': "Backend",
    'skills.be.desc': "RESTful API va GraphQL, microservices arxitekturasi",
    'skills.db.name': "Database",
    'skills.db.desc': "Ma'lumotlar bazasini loyihalash, optimizatsiya va boshqarish",

    'projects.label': "// 03. Loyihalar",
    'projects.title': "So'nggi ishlar",
    'projects.sub':   "Real muammolarni hal qiluvchi ilovalar",
    'filter.all':       "Barchasi",
    'filter.ecommerce': "E-commerce",
    'filter.education': "Ta'lim",
    'filter.travel':    "Sayohat",
    'filter.game':      "O'yin",

    'proj.sherkhan': "To'liq e-commerce platforma: mahsulot katalogi, savat, to'lov tizimi va admin panel.",
    'proj.mafia':    "Butun dunyodan kelgan o'yinchilar bilan intellektual va psixologik onlayn o'yin.",
    'proj.jasmin':   "Sayohat agentligi uchun tur bron qilish tizimi va zamonaviy UI.",
    'proj.harry':    "Premium ta'lim markazi — o'zingizning kelajagingizni biz bilan boshlang.",
    'proj.makon':    "Tog'ga yoki tabiat qo'yniga yo'l olgan sarguzashtseverlar uchun do'kon.",
    'proj.xuron':    "Professional mentorlar va zamonaviy o'quv dasturlari bilan ta'lim olish.",
    'proj.piknic':   "To'liq e-commerce platforma: mahsulot katalogi, savat va admin panel.",
    'proj.event':    "Har qanday miqyosdagi tadbirlarni tashkil etish va chipta sotish platformasi.",

    'exp.label': "// 04. Tajriba",
    'exp.title': "Ish tarixi",
    'exp.sub':   "Kasbiy o'sish yo'lim",
    'exp.date':  "2025 — hozir",
    'exp.desc':  "Kichik va o'rta biznes uchun veb saytlar va oddiy ilovalar ishlab chiqish.",

    'contact.label': "// 05. Aloqa",
    'contact.title': "Bog'lanish",
    'contact.sub':   "Yangi loyiha yoki hamkorlik uchun men bilan bog'laning",
    'contact.text':  "Hozirda yangi freelance va to'liq vaqtli imkoniyatlarga ochiqman. Loyihangiz bo'yicha gaplashaylik — birgalikda ajoyib narsa yaratamiz!",
    'contact.email': "Email yozing",

    'footer.location': "Buxoro, O'zbekiston — 2026",
    'footer.built':    "bilan qurildi",

    'typed': ["chiroyli ilovalar","samarali API-lar","zamonaviy UI/UX","responsive dizaynlar","full-stack yechimlar"],
  },

  ru: {
    'nav.about':      "Обо мне",
    'nav.skills':     "Навыки",
    'nav.projects':   "Проекты",
    'nav.experience': "Опыт",
    'nav.contact':    "Связаться",

    'hero.tag':       "Fullstack Разработчик · Бухара, Узбекистан",
    'hero.greeting':  "Привет, я",
    'hero.sub':       "Я опытный fullstack разработчик в области <em>Frontend и Backend</em> технологий. Воплощаю сложные идеи в <em class=\"typed-em\"><span id=\"typedText\"></span><span class=\"typed-cursor\">|</span></em>.",
    'hero.cta1':      "Смотреть проекты",
    'hero.cta2':      "Скачать резюме",
    'hero.stat1':     "Лет опыта",
    'hero.stat2':     "Завершённых проектов",
    'hero.stat3':     "Технологий",

    'skills.label':   "// 02. Навыки",
    'skills.title':   "Техническая экспертиза",
    'skills.sub':     "От Frontend до Backend — полный технологический стек",
    'skills.drag':    "тащи для вращения",
    'skills.fe.name': "Frontend",
    'skills.fe.desc': "Создание современного и адаптивного UI/UX, интерактивных веб-приложений",
    'skills.be.name': "Backend",
    'skills.be.desc': "RESTful API и GraphQL, микросервисная архитектура",
    'skills.db.name': "База данных",
    'skills.db.desc': "Проектирование, оптимизация и управление базами данных",

    'projects.label': "// 03. Проекты",
    'projects.title': "Последние работы",
    'projects.sub':   "Приложения, решающие реальные проблемы",
    'filter.all':       "Все",
    'filter.ecommerce': "Интернет-магазин",
    'filter.education': "Образование",
    'filter.travel':    "Путешествия",
    'filter.game':      "Игры",

    'proj.sherkhan': "Полноценная e-commerce платформа: каталог товаров, корзина, платёжная система и админ-панель.",
    'proj.mafia':    "Интеллектуальная и психологическая онлайн-игра с игроками со всего мира.",
    'proj.jasmin':   "Система бронирования туров для туристического агентства с современным UI.",
    'proj.harry':    "Премиальный образовательный центр — начните своё будущее вместе с нами.",
    'proj.makon':    "Магазин снаряжения для любителей походов и активного отдыха на природе.",
    'proj.xuron':    "Обучение с профессиональными менторами и современными учебными программами.",
    'proj.piknic':   "Полноценная e-commerce платформа: каталог, корзина и панель администратора.",
    'proj.event':    "Современная платформа для организации мероприятий любого масштаба и продажи билетов.",

    'exp.label': "// 04. Опыт",
    'exp.title': "История работы",
    'exp.sub':   "Мой профессиональный путь",
    'exp.date':  "2025 — сейчас",
    'exp.desc':  "Разработка сайтов и приложений для малого и среднего бизнеса.",

    'contact.label': "// 05. Контакты",
    'contact.title': "Связаться",
    'contact.sub':   "Свяжитесь со мной для нового проекта или сотрудничества",
    'contact.text':  "Сейчас открыт для новых freelance и full-time возможностей. Давайте обсудим ваш проект — вместе создадим что-то удивительное!",
    'contact.email': "Написать email",

    'footer.location': "Бухара, Узбекистан — 2026",
    'footer.built':    "сделано с любовью",

    'typed': ["красивые приложения","эффективные API","современный UI/UX","адаптивный дизайн","full-stack решения"],
  },

  en: {
    'nav.about':      "About",
    'nav.skills':     "Skills",
    'nav.projects':   "Projects",
    'nav.experience': "Experience",
    'nav.contact':    "Contact",

    'hero.tag':       "Fullstack Developer · Bukhara, Uzbekistan",
    'hero.greeting':  "Hi, I'm",
    'hero.sub':       "I'm an experienced fullstack developer in <em>Frontend & Backend</em> technologies. I turn complex ideas into <em class=\"typed-em\"><span id=\"typedText\"></span><span class=\"typed-cursor\">|</span></em>.",
    'hero.cta1':      "View Projects",
    'hero.cta2':      "Download CV",
    'hero.stat1':     "Years of experience",
    'hero.stat2':     "Completed projects",
    'hero.stat3':     "Technologies",

    'skills.label':   "// 02. Skills",
    'skills.title':   "Technical Expertise",
    'skills.sub':     "From Frontend to Backend — a complete technology stack",
    'skills.drag':    "drag to rotate",
    'skills.fe.name': "Frontend",
    'skills.fe.desc': "Building modern, responsive UI/UX and interactive web applications",
    'skills.be.name': "Backend",
    'skills.be.desc': "RESTful APIs, GraphQL and microservices architecture",
    'skills.db.name': "Database",
    'skills.db.desc': "Database design, optimization and management",

    'projects.label': "// 03. Projects",
    'projects.title': "Recent Work",
    'projects.sub':   "Applications that solve real problems",
    'filter.all':       "All",
    'filter.ecommerce': "E-commerce",
    'filter.education': "Education",
    'filter.travel':    "Travel",
    'filter.game':      "Game",

    'proj.sherkhan': "Full e-commerce platform with product catalogue, cart, payment system and admin panel.",
    'proj.mafia':    "Intellectual and psychological online game played with players from around the world.",
    'proj.jasmin':   "Tour booking system for a travel agency with a modern UI.",
    'proj.harry':    "Premium education centre — start your future with us.",
    'proj.makon':    "Shop for outdoor adventure enthusiasts heading into the mountains or nature.",
    'proj.xuron':    "Learn with professional mentors and modern curricula — guaranteed results.",
    'proj.piknic':   "Full e-commerce platform with product catalogue, cart and admin panel.",
    'proj.event':    "A modern platform to organise events of any scale and automate ticket sales.",

    'exp.label': "// 04. Experience",
    'exp.title': "Work History",
    'exp.sub':   "My professional journey",
    'exp.date':  "2025 — present",
    'exp.desc':  "Building websites and apps for small and medium-sized businesses.",

    'contact.label': "// 05. Contact",
    'contact.title': "Get in touch",
    'contact.sub':   "Reach out for a new project or collaboration",
    'contact.text':  "Currently open to new freelance and full-time opportunities. Let's talk about your project — we'll build something amazing together!",
    'contact.email': "Send an email",

    'footer.location': "Bukhara, Uzbekistan — 2026",
    'footer.built':    "built with love",

    'typed': ["beautiful apps","efficient APIs","modern UI/UX","responsive designs","full-stack solutions"],
  }
};

const FLAGS = { uz: '🇺🇿', ru: '🇷🇺', en: '🇬🇧' };
const CODES = { uz: 'UZ', ru: 'RU', en: 'EN' };

let currentLang = localStorage.getItem('lang') || 'uz';
let typedPhrases = i18n[currentLang].typed;
let typedRestart = null;

/* ===========================
   APPLY LANGUAGE
=========================== */
function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);
  const t = i18n[lang];

  // Fade out
  document.body.classList.add('lang-changing');

  setTimeout(() => {
    // Plain text elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (t[key] !== undefined) el.textContent = t[key];
    });

    // HTML elements (hero sub with typed span inside)
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.dataset.i18nHtml;
      if (t[key] !== undefined) {
        el.innerHTML = t[key];
        // Re-init typed inside
        initTyped();
      }
    });

    // The hero sub is data-i18n-html, but if it's data-i18n we handle differently
    // Handle hero.sub specially since it has nested spans
    const heroSub = document.querySelector('.hero-sub[data-i18n="hero.sub"]');
    if (heroSub) {
      heroSub.innerHTML = t['hero.sub'];
      initTyped();
    }

    // Update lang picker UI
    document.getElementById('langFlag').textContent = FLAGS[lang];
    document.getElementById('langCode').textContent = CODES[lang];
    document.querySelectorAll('.lang-opt').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
    document.querySelectorAll('.mob-lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));

    // html lang attribute
    document.documentElement.lang = lang;

    // Update typed phrases
    typedPhrases = t.typed;
    if (typedRestart) { clearTimeout(typedRestart); typedRestart = null; }
    const typedEl = document.getElementById('typedText');
    if (typedEl) { typedEl.textContent = ''; initTyped(); }

    document.body.classList.remove('lang-changing');
  }, 160);
}

/* ===========================
   LANG SWITCHER UI
=========================== */
function initLangSwitcher() {
  const switcher = document.getElementById('langSwitcher');
  const btn = document.getElementById('langBtn');
  const dropdown = document.getElementById('langDropdown');

  btn.addEventListener('click', e => {
    e.stopPropagation();
    switcher.classList.toggle('open');
  });
  document.addEventListener('click', () => switcher.classList.remove('open'));
  dropdown.addEventListener('click', e => e.stopPropagation());

  document.querySelectorAll('.lang-opt').forEach(opt => {
    opt.addEventListener('click', () => {
      applyLang(opt.dataset.lang);
      switcher.classList.remove('open');
    });
  });

  document.querySelectorAll('.mob-lang-btn').forEach(opt => {
    opt.addEventListener('click', () => applyLang(opt.dataset.lang));
  });

  // Apply saved lang on load
  applyLang(currentLang);
}

/* ===========================
   LOADER WITH 3D CANVAS
=========================== */
const loaderCanvas = document.getElementById('loader-canvas');
const loaderBar = document.getElementById('loaderBar');
const loaderPct = document.getElementById('loaderPct');
const loader = document.getElementById('loader');

if (typeof THREE !== 'undefined' && loaderCanvas) {
  const lR = new THREE.WebGLRenderer({ canvas: loaderCanvas, antialias: true, alpha: true });
  lR.setClearColor(0x000000, 0);
  lR.setSize(window.innerWidth, window.innerHeight);
  const lS = new THREE.Scene(), lC = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
  lC.position.z = 4;
  const lG = new THREE.BufferGeometry();
  const lP = new Float32Array(180 * 3);
  for (let i = 0; i < 180; i++) { lP[i*3]=(Math.random()-.5)*10; lP[i*3+1]=(Math.random()-.5)*7; lP[i*3+2]=(Math.random()-.5)*4; }
  lG.setAttribute('position', new THREE.BufferAttribute(lP, 3));
  const lPts = new THREE.Points(lG, new THREE.PointsMaterial({ color: 0x7c6dfa, size: 0.05, transparent: true, opacity: 0.6 }));
  lS.add(lPts);
  (function la(){ requestAnimationFrame(la); lPts.rotation.y+=.003; lPts.rotation.x+=.001; lR.render(lS,lC); })();
}

let prog = 0;
const loadInt = setInterval(() => {
  prog += Math.random() * 12 + 3;
  if (prog >= 100) { prog = 100; clearInterval(loadInt); setTimeout(() => { loader.classList.add('hidden'); initAll(); }, 450); }
  loaderBar.style.width = prog + '%';
  loaderPct.textContent = Math.floor(prog) + '%';
}, 60);

/* ===========================
   INIT ALL
=========================== */
function initAll() {
  initLangSwitcher();
  initHeroThree();
  initParticleCanvas();
  initSkillGlobe();
  initContactThree();
  initTyped();
  initCodeTyping();
  initCounters();
  initScrollReveal();
  initTimelineProgress();
  initCursor();
  initCursorTrail();
  initMagnetic();
  initTiltCards();
  initScrollProgress();
  initNavHighlight();
  initHamburger();
  initBackTop();
  initProjectFilters();
  initSmoothScroll();
  initRipple();
  initParallax();
}

/* ===========================
   HERO THREE.JS
=========================== */
function initHeroThree() {
  if (typeof THREE === 'undefined') return;
  const canvas = document.getElementById('three-canvas');
  if (!canvas) return;
  const section = document.querySelector('.hero');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(section.offsetWidth, section.offsetHeight);
  renderer.setClearColor(0x000000, 0);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, section.offsetWidth / section.offsetHeight, 0.1, 100);
  camera.position.set(0, 0, 6);

  const shapeData = [
    { geo: new THREE.IcosahedronGeometry(0.35,0), color:0x7c6dfa, x:-3.5,y:1.5,z:-1 },
    { geo: new THREE.OctahedronGeometry(0.3,0),   color:0xff6584, x:3.8, y:-1, z:-0.5 },
    { geo: new THREE.TetrahedronGeometry(0.28,0), color:0x43e97b, x:2.5, y:2.2,z:-1.5 },
    { geo: new THREE.IcosahedronGeometry(0.22,0), color:0xf7b731, x:-4.2,y:-2, z:-1 },
    { geo: new THREE.OctahedronGeometry(0.18,0),  color:0x00d4ff, x:4.5, y:0.5,z:-2 },
    { geo: new THREE.IcosahedronGeometry(0.26,0), color:0xff6584, x:-2.5,y:2.8,z:-2 },
    { geo: new THREE.TetrahedronGeometry(0.2,0),  color:0x7c6dfa, x:1.5, y:-2.5,z:-1 },
    { geo: new THREE.OctahedronGeometry(0.32,0),  color:0x43e97b, x:-1.5,y:-1.5,z:-2.5 },
    { geo: new THREE.IcosahedronGeometry(0.16,0), color:0x00d4ff, x:3.2, y:2.8,z:-0.8 },
  ];
  const shapes = shapeData.map(d => {
    const mat = new THREE.MeshPhongMaterial({ color:d.color, wireframe:true, transparent:true, opacity:0.28 });
    const mesh = new THREE.Mesh(d.geo, mat);
    mesh.position.set(d.x, d.y, d.z);
    mesh.rotation.set(Math.random()*Math.PI, Math.random()*Math.PI, 0);
    mesh.userData = { rx:(Math.random()-.5)*.012, ry:(Math.random()-.5)*.016, fy:Math.random()*Math.PI*2, fs:0.006+Math.random()*.007, oy:d.y };
    scene.add(mesh); return mesh;
  });
  const addRing=(r,tube,col,rx,ry,x,y,z,op)=>{const g=new THREE.TorusGeometry(r,tube,8,80);const m=new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:op});const mesh=new THREE.Mesh(g,m);mesh.rotation.set(rx,ry,0);mesh.position.set(x,y,z);scene.add(mesh);return mesh;};
  const ring1=addRing(3.5,.018,0x7c6dfa,1.1,.4,2.5,0,-3,.1);
  const ring2=addRing(2.5,.012,0xff6584,.6,1.1,-2,.5,-4,.07);
  const ring3=addRing(1.8,.01,0x43e97b,1.4,.3,0,-1.5,-2,.08);
  const coreGeo=new THREE.SphereGeometry(.8,32,32);
  const coreMat=new THREE.MeshPhongMaterial({color:0x7c6dfa,transparent:true,opacity:.06,emissive:0x7c6dfa,emissiveIntensity:.5});
  const core=new THREE.Mesh(coreGeo,coreMat); core.position.set(3.5,-.5,-1); scene.add(core);
  const coreWire=new THREE.Mesh(new THREE.SphereGeometry(.82,14,10),new THREE.MeshBasicMaterial({color:0x7c6dfa,wireframe:true,transparent:true,opacity:.12}));
  coreWire.position.copy(core.position); scene.add(coreWire);
  scene.add(new THREE.AmbientLight(0x7c6dfa,.5));
  const pl1=new THREE.PointLight(0x7c6dfa,1.2,20); pl1.position.set(4,4,3); scene.add(pl1);
  const pl2=new THREE.PointLight(0xff6584,.8,18); pl2.position.set(-4,-3,2); scene.add(pl2);
  window.addEventListener('resize',()=>{const w=section.offsetWidth,h=section.offsetHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);});
  let mx=0,my=0;
  document.addEventListener('mousemove',e=>{mx=(e.clientX/window.innerWidth-.5)*2;my=-(e.clientY/window.innerHeight-.5)*2;});
  let t=0;
  (function animate(){requestAnimationFrame(animate);t+=.016;
    camera.position.x+=(mx*.4-camera.position.x)*.035;
    camera.position.y+=(my*.25-camera.position.y)*.035;
    camera.lookAt(scene.position);
    shapes.forEach(s=>{s.rotation.x+=s.userData.rx;s.rotation.y+=s.userData.ry;s.userData.fy+=s.userData.fs;s.position.y=s.userData.oy+Math.sin(s.userData.fy)*.35;});
    ring1.rotation.z+=.004;ring2.rotation.z-=.003;ring3.rotation.y+=.005;
    core.rotation.y+=.007;coreWire.rotation.y+=.007;coreWire.rotation.x+=.003;
    const pulse=1+Math.sin(t*2)*.04;core.scale.setScalar(pulse);coreWire.scale.setScalar(pulse);
    pl1.intensity=1.2+Math.sin(t*1.5)*.3;
    renderer.render(scene,camera);
  })();
}

/* ===========================
   PARTICLE CANVAS
=========================== */
function initParticleCanvas() {
  const hero = document.querySelector('.hero');
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:absolute;inset:0;z-index:0;pointer-events:none';
  hero.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  let W,H,particles=[];
  function resize(){W=canvas.width=hero.offsetWidth;H=canvas.height=hero.offsetHeight;}
  resize(); window.addEventListener('resize',()=>{resize();init();});
  function init(){const n=Math.floor(W*H/18000);particles=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3,r:Math.random()*1.2+.4,opacity:Math.random()*.3+.06,color:['124,109,250','255,101,132','67,233,123'][Math.floor(Math.random()*3)]}));}
  init();
  let mx=W/2,my=H/2;
  document.addEventListener('mousemove',e=>{const r=canvas.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;});
  (function draw(){requestAnimationFrame(draw);ctx.clearRect(0,0,W,H);
    particles.forEach((p,i)=>{
      p.x+=p.vx;p.y+=p.vy;
      if(p.x<0)p.x=W;if(p.x>W)p.x=0;if(p.y<0)p.y=H;if(p.y>H)p.y=0;
      const dx=p.x-mx,dy=p.y-my,dist=Math.sqrt(dx*dx+dy*dy);
      if(dist<100){const f=(100-dist)/100;p.vx+=dx/dist*f*.02;p.vy+=dy/dist*f*.02;}
      p.vx*=.99;p.vy*=.99;
      ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle=`rgba(${p.color},${p.opacity})`;ctx.fill();
      for(let j=i+1;j<particles.length;j++){const q=particles[j];const dx2=p.x-q.x,dy2=p.y-q.y,d=Math.sqrt(dx2*dx2+dy2*dy2);if(d<100){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle=`rgba(124,109,250,${.08*(1-d/100)})`;ctx.lineWidth=.5;ctx.stroke();}}
    });
  })();
}

/* ===========================
   SKILL GLOBE
=========================== */
function initSkillGlobe() {
  if (typeof THREE === 'undefined') return;
  const canvas = document.getElementById('skill-globe');
  if (!canvas) return;
  const SIZE = 280; canvas.width=SIZE; canvas.height=SIZE;
  const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));renderer.setSize(SIZE,SIZE);renderer.setClearColor(0x000000,0);
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(50,1,.1,100);camera.position.z=3.8;
  const sphGeo=new THREE.SphereGeometry(1.4,20,14);
  const sphere=new THREE.Mesh(sphGeo,new THREE.MeshBasicMaterial({color:0x7c6dfa,wireframe:true,transparent:true,opacity:.15}));scene.add(sphere);
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(1,.32,24),new THREE.MeshPhongMaterial({color:0x7c6dfa,transparent:true,opacity:.07,emissive:0x7c6dfa,emissiveIntensity:.4})));
  const skills=['React','Next.js','TS','Node','Express','Python','FastAPI','SQL','Mongo','Redis','Docker','Git','Tailwind','GraphQL'];
  const dotGroup=new THREE.Group();
  const colors=[0x7c6dfa,0xff6584,0x43e97b,0xf7b731,0x00d4ff];
  skills.forEach((_,i)=>{const phi=Math.acos(-1+(2*i)/skills.length);const theta=Math.sqrt(skills.length*Math.PI)*phi;const R=1.42;const dot=new THREE.Mesh(new THREE.SphereGeometry(.045,8,8),new THREE.MeshBasicMaterial({color:colors[i%colors.length]}));dot.position.set(R*Math.sin(phi)*Math.cos(theta),R*Math.sin(phi)*Math.sin(theta),R*Math.cos(phi));dotGroup.add(dot);const lg=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0,0,0),dot.position]);dotGroup.add(new THREE.Line(lg,new THREE.LineBasicMaterial({color:colors[i%colors.length],transparent:true,opacity:.08})));});
  scene.add(dotGroup);
  const or1=new THREE.Mesh(new THREE.TorusGeometry(1.6,.012,6,64),new THREE.MeshBasicMaterial({color:0x7c6dfa,transparent:true,opacity:.25}));or1.rotation.x=Math.PI/2;scene.add(or1);
  const or2=new THREE.Mesh(new THREE.TorusGeometry(1.6,.008,6,64),new THREE.MeshBasicMaterial({color:0xff6584,transparent:true,opacity:.18}));or2.rotation.set(Math.PI/4,Math.PI/3,0);scene.add(or2);
  const sat=new THREE.Mesh(new THREE.SphereGeometry(.07,8,8),new THREE.MeshBasicMaterial({color:0x7c6dfa}));scene.add(sat);
  scene.add(new THREE.AmbientLight(0xffffff,.6));const pl=new THREE.PointLight(0x7c6dfa,2,12);pl.position.set(3,3,3);scene.add(pl);
  let isDrag=false,lastX=0,lastY=0,velX=.006,velY=.002;
  canvas.addEventListener('mousedown',e=>{isDrag=true;lastX=e.clientX;lastY=e.clientY;});
  window.addEventListener('mousemove',e=>{if(!isDrag)return;velX=(e.clientX-lastX)*.012;velY=(e.clientY-lastY)*.012;lastX=e.clientX;lastY=e.clientY;});
  window.addEventListener('mouseup',()=>{isDrag=false;});
  canvas.addEventListener('touchstart',e=>{isDrag=true;lastX=e.touches[0].clientX;lastY=e.touches[0].clientY;},{passive:true});
  canvas.addEventListener('touchmove',e=>{if(!isDrag)return;velX=(e.touches[0].clientX-lastX)*.012;velY=(e.touches[0].clientY-lastY)*.012;lastX=e.touches[0].clientX;lastY=e.touches[0].clientY;},{passive:true});
  canvas.addEventListener('touchend',()=>{isDrag=false;});
  let t=0;
  (function animate(){requestAnimationFrame(animate);t+=.016;
    if(!isDrag){velX*=.96;velY*=.96;velX+=.004;}
    sphere.rotation.y+=velX;sphere.rotation.x+=velY;dotGroup.rotation.y+=velX;dotGroup.rotation.x+=velY;
    or1.rotation.z+=.008;or2.rotation.z-=.005;
    sat.position.set(Math.cos(t*.8)*1.6,0,Math.sin(t*.8)*1.6);
    pl.intensity=1.8+Math.sin(t*1.5)*.4;
    renderer.render(scene,camera);
  })();
}

/* ===========================
   CONTACT THREE
=========================== */
function initContactThree() {
  if (typeof THREE === 'undefined') return;
  const canvas = document.getElementById('contact-canvas');
  if (!canvas) return;
  const section = document.querySelector('.contact-section');
  const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});renderer.setClearColor(0x000000,0);
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(55,1,.1,100);camera.position.set(0,2,6);camera.lookAt(0,0,0);
  function resize(){renderer.setSize(section.offsetWidth,section.offsetHeight);camera.aspect=section.offsetWidth/section.offsetHeight;camera.updateProjectionMatrix();}
  resize();window.addEventListener('resize',resize);
  const planeGeo=new THREE.PlaneGeometry(12,8,40,28);
  const plane=new THREE.Mesh(planeGeo,new THREE.MeshBasicMaterial({color:0x7c6dfa,wireframe:true,transparent:true,opacity:.09}));
  plane.rotation.x=-Math.PI/3;plane.position.y=-1.5;scene.add(plane);
  const pGeo=new THREE.BufferGeometry();const pP=new Float32Array(80*3);for(let i=0;i<80;i++){pP[i*3]=(Math.random()-.5)*10;pP[i*3+1]=(Math.random()-.5)*6;pP[i*3+2]=(Math.random()-.5)*3;}
  pGeo.setAttribute('position',new THREE.BufferAttribute(pP,3));scene.add(new THREE.Points(pGeo,new THREE.PointsMaterial({color:0x7c6dfa,size:.05,transparent:true,opacity:.5})));
  let t=0;
  (function animate(){requestAnimationFrame(animate);t+=.016;
    const pos=planeGeo.attributes.position;
    for(let i=0;i<pos.count;i++){const x=pos.getX(i),z=pos.getZ(i);pos.setZ(i,Math.sin(x*.5+t)*.25+Math.sin(z*.4+t*.7)*.2);}
    pos.needsUpdate=true;renderer.render(scene,camera);
  })();
}

/* ===========================
   TYPED TEXT
=========================== */
let typedTimer = null;
function initTyped() {
  const el = document.getElementById('typedText');
  if (!el) return;
  if (typedTimer) clearTimeout(typedTimer);
  const phrases = i18n[currentLang].typed;
  let pi = 0, ci = 0, del = false;
  function type() {
    const phrase = phrases[pi];
    if (!del) { el.textContent = phrase.slice(0, ci + 1); ci++; if (ci === phrase.length) { del = true; typedTimer = setTimeout(type, 2000); return; } }
    else { el.textContent = phrase.slice(0, ci - 1); ci--; if (ci === 0) { del = false; pi = (pi + 1) % phrases.length; typedTimer = setTimeout(type, 350); return; } }
    typedTimer = setTimeout(type, del ? 45 : 78);
  }
  typedTimer = setTimeout(type, 400);
}

/* ===========================
   CODE TYPING
=========================== */
function initCodeTyping() {
  for (let i = 0; i <= 10; i++) setTimeout(() => { const el = document.getElementById('cl'+i); if(el) el.classList.add('visible'); }, i*140+600);
}

/* ===========================
   COUNTERS
=========================== */
function initCounters() {
  const obs = new IntersectionObserver(entries => { entries.forEach(e => { if(!e.isIntersecting)return; const target=+e.target.dataset.count,numEl=e.target.querySelector('.count-val');let cur=0;const iv=setInterval(()=>{cur=Math.min(cur+target/45,target);numEl.textContent=Math.floor(cur);if(cur>=target)clearInterval(iv);},28); obs.unobserve(e.target); }); }, {threshold:.5});
  document.querySelectorAll('.stat-num[data-count]').forEach(s=>obs.observe(s));
}

/* ===========================
   SCROLL REVEAL
=========================== */
function initScrollReveal() {
  const obs = new IntersectionObserver(entries => { entries.forEach(e => { if(!e.isIntersecting)return; e.target.classList.add('visible'); const fill=e.target.querySelector('.skill-bar-fill'); if(fill)setTimeout(()=>{fill.style.width=fill.dataset.width+'%';},280); }); }, {threshold:.08,rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('.reveal,.reveal-left,.reveal-scale').forEach(el=>obs.observe(el));
}

/* ===========================
   TIMELINE PROGRESS
=========================== */
function initTimelineProgress() {
  const tl=document.getElementById('timeline'),prog=document.getElementById('timelineProgress'),items=document.querySelectorAll('.t-item');
  function update(){if(!tl)return;const rect=tl.getBoundingClientRect(),ratio=Math.max(0,Math.min(1,(window.innerHeight*.65-rect.top)/rect.height));prog.style.height=(ratio*100)+'%';items.forEach(item=>{item.classList.toggle('active',item.getBoundingClientRect().top<window.innerHeight*.72);});}
  window.addEventListener('scroll',update,{passive:true});update();
}

/* ===========================
   CURSOR
=========================== */
function initCursor() {
  const cursor=document.getElementById('cursor'),ring=document.getElementById('cursorRing');
  if(!cursor||window.innerWidth<=768)return;
  let mx=0,my=0,rx=0,ry=0;
  document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;cursor.style.left=mx+'px';cursor.style.top=my+'px';});
  (function lerp(){rx+=(mx-rx)*.12;ry+=(my-ry)*.12;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(lerp);})();
  document.addEventListener('mousedown',()=>cursor.classList.add('clicked'));
  document.addEventListener('mouseup',()=>cursor.classList.remove('clicked'));
  document.querySelectorAll('a,button,.project-card,.skill-card,.filter-btn,.c-link,.tech-badge,.lang-opt,.lang-current').forEach(el=>{
    el.addEventListener('mouseenter',()=>{cursor.classList.add('hovered');ring.classList.add('hovered');});
    el.addEventListener('mouseleave',()=>{cursor.classList.remove('hovered');ring.classList.remove('hovered');});
  });
}

/* ===========================
   SVG CURSOR TRAIL
=========================== */
function initCursorTrail() {
  const path=document.getElementById('trailPath');
  if(!path||window.innerWidth<=768)return;
  const points=[];const MAX=28;
  document.addEventListener('mousemove',e=>{points.push({x:e.clientX,y:e.clientY});if(points.length>MAX)points.shift();if(points.length<3)return;let d=`M ${points[0].x} ${points[0].y}`;for(let i=1;i<points.length-1;i++){const cx=(points[i].x+points[i+1].x)/2,cy=(points[i].y+points[i+1].y)/2;d+=` Q ${points[i].x} ${points[i].y} ${cx} ${cy}`;}path.setAttribute('d',d);path.style.strokeOpacity='1';clearTimeout(path._to);path._to=setTimeout(()=>{path.style.strokeOpacity='0';},120);});
}

/* ===========================
   MAGNETIC BUTTONS
=========================== */
function initMagnetic() {
  document.querySelectorAll('.magnetic').forEach(btn=>{btn.addEventListener('mousemove',e=>{const r=btn.getBoundingClientRect();const x=(e.clientX-r.left-r.width/2)*.32,y=(e.clientY-r.top-r.height/2)*.32;btn.style.transform=`translate(${x}px,${y}px)`;btn.style.transition='transform 0.1s';});btn.addEventListener('mouseleave',()=>{btn.style.transform='translate(0,0)';btn.style.transition='transform 0.6s cubic-bezier(.4,0,.2,1)';});});
}

/* ===========================
   TILT CARDS
=========================== */
function initTiltCards() {
  document.querySelectorAll('.tilt-card').forEach(card=>{card.addEventListener('mousemove',e=>{const r=card.getBoundingClientRect();const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;card.style.transform=`perspective(800px) rotateX(${(y-.5)*-14}deg) rotateY(${(x-.5)*14}deg) translateY(-5px)`;card.style.setProperty('--mx',(x*100)+'%');card.style.setProperty('--my',(y*100)+'%');});card.addEventListener('mouseleave',()=>{card.style.transform='';});});
}

/* ===========================
   SCROLL PROGRESS
=========================== */
function initScrollProgress() {
  const bar=document.getElementById('scrollProgress');
  window.addEventListener('scroll',()=>{bar.style.width=(window.scrollY/(document.documentElement.scrollHeight-window.innerHeight)*100)+'%';},{passive:true});
}

/* ===========================
   NAV HIGHLIGHT
=========================== */
function initNavHighlight() {
  const nav=document.getElementById('navbar'),links=document.querySelectorAll('.nav-links a[data-section]'),sections=document.querySelectorAll('section[id]');
  window.addEventListener('scroll',()=>{nav.classList.toggle('scrolled',window.scrollY>60);let current='';sections.forEach(s=>{if(window.scrollY>=s.offsetTop-220)current=s.id;});links.forEach(a=>a.classList.toggle('active',a.dataset.section===current));document.getElementById('backTop')?.classList.toggle('visible',window.scrollY>400);},{passive:true});
}

/* ===========================
   HAMBURGER
=========================== */
function initHamburger() {
  const btn=document.getElementById('hamburger'),menu=document.getElementById('mobileMenu');
  btn?.addEventListener('click',()=>{btn.classList.toggle('open');menu.classList.toggle('open');document.body.style.overflow=menu.classList.contains('open')?'hidden':'';});
  document.querySelectorAll('.mob-link').forEach(a=>{a.addEventListener('click',()=>{btn.classList.remove('open');menu.classList.remove('open');document.body.style.overflow='';});});
}

/* ===========================
   BACK TO TOP
=========================== */
function initBackTop() {
  document.getElementById('backTop')?.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
}

/* ===========================
   PROJECT FILTERS
=========================== */
function initProjectFilters() {
  const btns=document.querySelectorAll('.filter-btn'),cards=document.querySelectorAll('.project-card');
  btns.forEach(btn=>{btn.addEventListener('click',()=>{btns.forEach(b=>b.classList.remove('active'));btn.classList.add('active');const filter=btn.dataset.filter;cards.forEach(card=>{const match=filter==='all'||card.dataset.category===filter;if(!match){card.classList.add('hidden');}else{card.classList.remove('hidden');card.style.animation='none';card.offsetHeight;card.style.animation='';}});});});
}

/* ===========================
   SMOOTH SCROLL
=========================== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',e=>{e.preventDefault();const t=document.querySelector(a.getAttribute('href'));if(t)t.scrollIntoView({behavior:'smooth'});});});
}

/* ===========================
   RIPPLE
=========================== */
function initRipple() {
  document.querySelectorAll('.btn-primary,.c-link').forEach(el=>{el.addEventListener('click',e=>{const r=el.getBoundingClientRect(),size=Math.max(r.width,r.height),rip=document.createElement('span');rip.className='ripple';rip.style.cssText=`width:${size}px;height:${size}px;left:${e.clientX-r.left-size/2}px;top:${e.clientY-r.top-size/2}px;position:absolute;border-radius:50%;background:rgba(255,255,255,.18);transform:scale(0);animation:rippleAnim .6s linear;pointer-events:none`;el.style.position='relative';el.appendChild(rip);setTimeout(()=>rip.remove(),700);});});
}

/* ===========================
   PARALLAX
=========================== */
function initParallax() {
  window.addEventListener('scroll',()=>{const y=window.scrollY;const hc=document.querySelector('.hero-content'),hb=document.querySelector('.hero-bg');if(hc&&y<window.innerHeight){hc.style.transform=`translateY(${y*.15}px)`;hc.style.opacity=1-y/(window.innerHeight*.8);}if(hb)hb.style.transform=`translateY(${y*.3}px)`;},{passive:true});
}
