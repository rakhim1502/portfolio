/* ================================================
   RAKHIM.DEV — PREMIUM PORTFOLIO SCRIPT
   Three.js 3D + Advanced Animations
================================================ */

/* ===========================
   LOADER WITH 3D CANVAS
=========================== */
const loaderCanvas = document.getElementById('loader-canvas');
const loaderBar = document.getElementById('loaderBar');
const loaderPct = document.getElementById('loaderPct');
const loader = document.getElementById('loader');

// Loader 3D particles
if (typeof THREE !== 'undefined' && loaderCanvas) {
  const lRenderer = new THREE.WebGLRenderer({ canvas: loaderCanvas, antialias: true, alpha: true });
  lRenderer.setClearColor(0x000000, 0);
  lRenderer.setSize(window.innerWidth, window.innerHeight);
  const lScene = new THREE.Scene();
  const lCamera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
  lCamera.position.z = 4;

  const lGeo = new THREE.BufferGeometry();
  const lCount = 180;
  const lPos = new Float32Array(lCount * 3);
  for (let i = 0; i < lCount; i++) {
    lPos[i * 3] = (Math.random() - 0.5) * 10;
    lPos[i * 3 + 1] = (Math.random() - 0.5) * 7;
    lPos[i * 3 + 2] = (Math.random() - 0.5) * 4;
  }
  lGeo.setAttribute('position', new THREE.BufferAttribute(lPos, 3));
  const lMat = new THREE.PointsMaterial({ color: 0x7c6dfa, size: 0.05, transparent: true, opacity: 0.6 });
  const lPoints = new THREE.Points(lGeo, lMat);
  lScene.add(lPoints);

  (function lAnimate() {
    requestAnimationFrame(lAnimate);
    lPoints.rotation.y += 0.003;
    lPoints.rotation.x += 0.001;
    lRenderer.render(lScene, lCamera);
  })();
}

let prog = 0;
const loadInt = setInterval(() => {
  prog += Math.random() * 12 + 3;
  if (prog >= 100) {
    prog = 100;
    clearInterval(loadInt);
    setTimeout(() => {
      loader.classList.add('hidden');
      initAll();
    }, 450);
  }
  loaderBar.style.width = prog + '%';
  loaderPct.textContent = Math.floor(prog) + '%';
}, 60);

/* ===========================
   INIT ALL
=========================== */
function initAll() {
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
   HERO THREE.JS — ADVANCED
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

  /* --- Floating wireframe shapes --- */
  const shapeData = [
    { geo: new THREE.IcosahedronGeometry(0.35, 0), color: 0x7c6dfa, x: -3.5, y: 1.5, z: -1 },
    { geo: new THREE.OctahedronGeometry(0.3, 0),   color: 0xff6584, x: 3.8,  y: -1,  z: -0.5 },
    { geo: new THREE.TetrahedronGeometry(0.28, 0), color: 0x43e97b, x: 2.5,  y: 2.2, z: -1.5 },
    { geo: new THREE.IcosahedronGeometry(0.22, 0), color: 0xf7b731, x: -4.2, y: -2,  z: -1 },
    { geo: new THREE.OctahedronGeometry(0.18, 0),  color: 0x00d4ff, x: 4.5,  y: 0.5, z: -2 },
    { geo: new THREE.IcosahedronGeometry(0.26, 0), color: 0xff6584, x: -2.5, y: 2.8, z: -2 },
    { geo: new THREE.TetrahedronGeometry(0.2, 0),  color: 0x7c6dfa, x: 1.5,  y: -2.5,z: -1 },
    { geo: new THREE.OctahedronGeometry(0.32, 0),  color: 0x43e97b, x: -1.5, y: -1.5,z: -2.5 },
    { geo: new THREE.IcosahedronGeometry(0.16, 0), color: 0x00d4ff, x: 3.2,  y: 2.8, z: -0.8 },
  ];

  const shapes = shapeData.map(d => {
    const mat = new THREE.MeshPhongMaterial({ color: d.color, wireframe: true, transparent: true, opacity: 0.28 });
    const mesh = new THREE.Mesh(d.geo, mat);
    mesh.position.set(d.x, d.y, d.z);
    mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
    mesh.userData = {
      rx: (Math.random() - 0.5) * 0.012,
      ry: (Math.random() - 0.5) * 0.016,
      fy: Math.random() * Math.PI * 2,
      fs: 0.006 + Math.random() * 0.007,
      oy: d.y,
    };
    scene.add(mesh);
    return mesh;
  });

  /* --- Large accent rings --- */
  const addRing = (r, tube, col, rx, ry, x, y, z, op) => {
    const g = new THREE.TorusGeometry(r, tube, 8, 80);
    const m = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op });
    const mesh = new THREE.Mesh(g, m);
    mesh.rotation.set(rx, ry, 0);
    mesh.position.set(x, y, z);
    scene.add(mesh);
    return mesh;
  };
  const ring1 = addRing(3.5, 0.018, 0x7c6dfa, 1.1, 0.4, 2.5, 0, -3, 0.1);
  const ring2 = addRing(2.5, 0.012, 0xff6584, 0.6, 1.1, -2, 0.5, -4, 0.07);
  const ring3 = addRing(1.8, 0.01,  0x43e97b, 1.4, 0.3, 0, -1.5, -2, 0.08);

  /* --- Central energy sphere --- */
  const coreGeo = new THREE.SphereGeometry(0.8, 32, 32);
  const coreMat = new THREE.MeshPhongMaterial({
    color: 0x7c6dfa, transparent: true, opacity: 0.06,
    emissive: 0x7c6dfa, emissiveIntensity: 0.5, wireframe: false,
  });
  const core = new THREE.Mesh(coreGeo, coreMat);
  core.position.set(3.5, -0.5, -1);
  scene.add(core);

  const coreWire = new THREE.Mesh(
    new THREE.SphereGeometry(0.82, 14, 10),
    new THREE.MeshBasicMaterial({ color: 0x7c6dfa, wireframe: true, transparent: true, opacity: 0.12 })
  );
  coreWire.position.copy(core.position);
  scene.add(coreWire);

  /* --- Lines / Connections --- */
  const lineMat = new THREE.LineBasicMaterial({ color: 0x7c6dfa, transparent: true, opacity: 0.06 });
  for (let i = 0; i < 8; i++) {
    const pts = [
      new THREE.Vector3((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 6, -2),
      new THREE.Vector3((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 6, -2),
    ];
    const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
    scene.add(new THREE.Line(lineGeo, lineMat));
  }

  /* --- Lights --- */
  scene.add(new THREE.AmbientLight(0x7c6dfa, 0.5));
  const pl1 = new THREE.PointLight(0x7c6dfa, 1.2, 20); pl1.position.set(4, 4, 3); scene.add(pl1);
  const pl2 = new THREE.PointLight(0xff6584, 0.8, 18); pl2.position.set(-4, -3, 2); scene.add(pl2);
  const pl3 = new THREE.PointLight(0x43e97b, 0.5, 15); pl3.position.set(0, 4, 2); scene.add(pl3);

  window.addEventListener('resize', () => {
    const w = section.offsetWidth, h = section.offsetHeight;
    camera.aspect = w / h; camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  let mx = 0, my = 0;
  document.addEventListener('mousemove', e => {
    mx = (e.clientX / window.innerWidth - 0.5) * 2;
    my = -(e.clientY / window.innerHeight - 0.5) * 2;
  });

  let t = 0;
  (function animate() {
    requestAnimationFrame(animate);
    t += 0.016;

    camera.position.x += (mx * 0.4 - camera.position.x) * 0.035;
    camera.position.y += (my * 0.25 - camera.position.y) * 0.035;
    camera.lookAt(scene.position);

    shapes.forEach(s => {
      s.rotation.x += s.userData.rx;
      s.rotation.y += s.userData.ry;
      s.userData.fy += s.userData.fs;
      s.position.y = s.userData.oy + Math.sin(s.userData.fy) * 0.35;
    });

    ring1.rotation.z += 0.004;
    ring2.rotation.z -= 0.003;
    ring3.rotation.y += 0.005;

    core.rotation.y += 0.007;
    coreWire.rotation.y += 0.007;
    coreWire.rotation.x += 0.003;
    const pulse = 1 + Math.sin(t * 2) * 0.04;
    core.scale.setScalar(pulse);
    coreWire.scale.setScalar(pulse);

    pl1.intensity = 1.2 + Math.sin(t * 1.5) * 0.3;
    pl2.intensity = 0.8 + Math.cos(t * 1.2) * 0.2;

    renderer.render(scene, camera);
  })();
}

/* ===========================
   PARTICLE CANVAS (HERO BG)
=========================== */
function initParticleCanvas() {
  const hero = document.querySelector('.hero');
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:absolute;inset:0;z-index:0;pointer-events:none';
  hero.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width = hero.offsetWidth;
    H = canvas.height = hero.offsetHeight;
  }
  resize();
  window.addEventListener('resize', () => { resize(); init(); });

  function init() {
    const n = Math.floor(W * H / 18000);
    particles = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.2 + 0.4,
      opacity: Math.random() * 0.3 + 0.06,
      color: ['124,109,250', '255,101,132', '67,233,123'][Math.floor(Math.random() * 3)],
    }));
  }
  init();

  let mx = W / 2, my = H / 2;
  document.addEventListener('mousemove', e => {
    const r = canvas.getBoundingClientRect();
    mx = e.clientX - r.left; my = e.clientY - r.top;
  });

  (function draw() {
    requestAnimationFrame(draw);
    ctx.clearRect(0, 0, W, H);
    particles.forEach((p, i) => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
      const dx = p.x - mx, dy = p.y - my, dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 100) { const f = (100 - dist) / 100; p.vx += dx / dist * f * 0.02; p.vy += dy / dist * f * 0.02; }
      p.vx *= 0.99; p.vy *= 0.99;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color},${p.opacity})`; ctx.fill();
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx2 = p.x - q.x, dy2 = p.y - q.y, d = Math.sqrt(dx2 * dx2 + dy2 * dy2);
        if (d < 100) {
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(124,109,250,${0.08 * (1 - d / 100)})`; ctx.lineWidth = 0.5; ctx.stroke();
        }
      }
    });
  })();
}

/* ===========================
   SKILL GLOBE — INTERACTIVE 3D
=========================== */
function initSkillGlobe() {
  if (typeof THREE === 'undefined') return;
  const canvas = document.getElementById('skill-globe');
  if (!canvas) return;
  const SIZE = 280;
  canvas.width = SIZE; canvas.height = SIZE;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(SIZE, SIZE);
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
  camera.position.z = 3.8;

  /* Outer wireframe sphere */
  const sphGeo = new THREE.SphereGeometry(1.4, 20, 14);
  const sphMat = new THREE.MeshBasicMaterial({ color: 0x7c6dfa, wireframe: true, transparent: true, opacity: 0.15 });
  const sphere = new THREE.Mesh(sphGeo, sphMat);
  scene.add(sphere);

  /* Inner glowing sphere */
  const innerGeo = new THREE.SphereGeometry(1.0, 32, 24);
  const innerMat = new THREE.MeshPhongMaterial({
    color: 0x7c6dfa, transparent: true, opacity: 0.07,
    emissive: 0x7c6dfa, emissiveIntensity: 0.4,
  });
  scene.add(new THREE.Mesh(innerGeo, innerMat));

  /* Fibonacci dots on sphere surface */
  const skills = ['React', 'Next.js', 'TS', 'Node', 'Express', 'Python', 'FastAPI', 'SQL', 'Mongo', 'Redis', 'Docker', 'Git', 'Tailwind', 'GraphQL'];
  const dotGroup = new THREE.Group();
  const colors = [0x7c6dfa, 0xff6584, 0x43e97b, 0xf7b731, 0x00d4ff];
  skills.forEach((_, i) => {
    const phi = Math.acos(-1 + (2 * i) / skills.length);
    const theta = Math.sqrt(skills.length * Math.PI) * phi;
    const R = 1.42;
    const dotGeo = new THREE.SphereGeometry(0.045, 8, 8);
    const dotMat = new THREE.MeshBasicMaterial({ color: colors[i % colors.length] });
    const dot = new THREE.Mesh(dotGeo, dotMat);
    dot.position.set(R * Math.sin(phi) * Math.cos(theta), R * Math.sin(phi) * Math.sin(theta), R * Math.cos(phi));
    dotGroup.add(dot);

    /* Connecting lines from center */
    const lineGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), dot.position]);
    const lineMat = new THREE.LineBasicMaterial({ color: colors[i % colors.length], transparent: true, opacity: 0.08 });
    dotGroup.add(new THREE.Line(lineGeo, lineMat));
  });
  scene.add(dotGroup);

  /* Orbit rings */
  const addOrbitRing = (r, col, rx, ry, op) => {
    const m = new THREE.Mesh(
      new THREE.TorusGeometry(r, 0.012, 6, 64),
      new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op })
    );
    m.rotation.set(rx, ry, 0);
    scene.add(m);
    return m;
  };
  const or1 = addOrbitRing(1.6, 0x7c6dfa, Math.PI / 2, 0, 0.25);
  const or2 = addOrbitRing(1.6, 0xff6584, Math.PI / 4, Math.PI / 3, 0.18);
  const or3 = addOrbitRing(1.6, 0x43e97b, Math.PI / 1.5, Math.PI / 5, 0.14);

  /* Orbiting mini satellite */
  const satGeo = new THREE.SphereGeometry(0.07, 8, 8);
  const satMat = new THREE.MeshBasicMaterial({ color: 0x7c6dfa });
  const satellite = new THREE.Mesh(satGeo, satMat);
  scene.add(satellite);

  scene.add(new THREE.AmbientLight(0xffffff, 0.6));
  const pl = new THREE.PointLight(0x7c6dfa, 2, 12); pl.position.set(3, 3, 3); scene.add(pl);

  let isDrag = false, lastX = 0, lastY = 0, velX = 0.006, velY = 0.002;
  canvas.addEventListener('mousedown', e => { isDrag = true; lastX = e.clientX; lastY = e.clientY; });
  window.addEventListener('mousemove', e => {
    if (!isDrag) return;
    velX = (e.clientX - lastX) * 0.012; velY = (e.clientY - lastY) * 0.012;
    lastX = e.clientX; lastY = e.clientY;
  });
  window.addEventListener('mouseup', () => { isDrag = false; });
  canvas.addEventListener('touchstart', e => { isDrag = true; lastX = e.touches[0].clientX; lastY = e.touches[0].clientY; }, { passive: true });
  canvas.addEventListener('touchmove', e => {
    if (!isDrag) return;
    velX = (e.touches[0].clientX - lastX) * 0.012; velY = (e.touches[0].clientY - lastY) * 0.012;
    lastX = e.touches[0].clientX; lastY = e.touches[0].clientY;
  }, { passive: true });
  canvas.addEventListener('touchend', () => { isDrag = false; });

  let t = 0;
  (function animate() {
    requestAnimationFrame(animate);
    t += 0.016;
    if (!isDrag) { velX *= 0.96; velY *= 0.96; velX += 0.004; }
    sphere.rotation.y += velX; sphere.rotation.x += velY;
    dotGroup.rotation.y += velX; dotGroup.rotation.x += velY;
    or1.rotation.z += 0.008;
    or2.rotation.z -= 0.005;
    or3.rotation.y += 0.006;
    /* Satellite orbiting ring 1 */
    satellite.position.set(Math.cos(t * 0.8) * 1.6, 0, Math.sin(t * 0.8) * 1.6);
    pl.intensity = 1.8 + Math.sin(t * 1.5) * 0.4;
    renderer.render(scene, camera);
  })();
}

/* ===========================
   CONTACT CANVAS — WAVE MESH
=========================== */
function initContactThree() {
  if (typeof THREE === 'undefined') return;
  const canvas = document.getElementById('contact-canvas');
  if (!canvas) return;
  const section = document.querySelector('.contact-section');

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setClearColor(0x000000, 0);
  function resize() {
    renderer.setSize(section.offsetWidth, section.offsetHeight);
    camera.aspect = section.offsetWidth / section.offsetHeight;
    camera.updateProjectionMatrix();
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
  camera.position.set(0, 2, 6);
  camera.lookAt(0, 0, 0);

  /* Wave plane */
  const planeGeo = new THREE.PlaneGeometry(12, 8, 40, 28);
  const planeMat = new THREE.MeshBasicMaterial({ color: 0x7c6dfa, wireframe: true, transparent: true, opacity: 0.09 });
  const plane = new THREE.Mesh(planeGeo, planeMat);
  plane.rotation.x = -Math.PI / 3;
  plane.position.y = -1.5;
  scene.add(plane);

  /* Floating particles */
  const pGeo = new THREE.BufferGeometry();
  const pCount = 80;
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 10;
    pPos[i * 3 + 1] = (Math.random() - 0.5) * 6;
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 3;
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  scene.add(new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0x7c6dfa, size: 0.05, transparent: true, opacity: 0.5 })));

  resize();
  window.addEventListener('resize', resize);

  let t = 0;
  (function animate() {
    requestAnimationFrame(animate);
    t += 0.016;
    const pos = planeGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      pos.setZ(i, Math.sin(x * 0.5 + t) * 0.25 + Math.sin(z * 0.4 + t * 0.7) * 0.2);
    }
    pos.needsUpdate = true;
    renderer.render(scene, camera);
  })();
}

/* ===========================
   TYPED TEXT
=========================== */
function initTyped() {
  const el = document.getElementById('typedText');
  if (!el) return;
  const phrases = ['chiroyli ilovalar', 'samarali API-lar', 'zamonaviy UI/UX', 'responsive dizaynlar', 'full-stack yechimlar', '3D tajribalar'];
  let pi = 0, ci = 0, del = false;
  function type() {
    const phrase = phrases[pi];
    if (!del) {
      el.textContent = phrase.slice(0, ci + 1); ci++;
      if (ci === phrase.length) { del = true; setTimeout(type, 2000); return; }
    } else {
      el.textContent = phrase.slice(0, ci - 1); ci--;
      if (ci === 0) { del = false; pi = (pi + 1) % phrases.length; setTimeout(type, 350); return; }
    }
    setTimeout(type, del ? 45 : 78);
  }
  setTimeout(type, 1500);
}

/* ===========================
   CODE CARD TYPING
=========================== */
function initCodeTyping() {
  for (let i = 0; i <= 10; i++) {
    setTimeout(() => {
      const el = document.getElementById('cl' + i);
      if (el) el.classList.add('visible');
    }, i * 140 + 600);
  }
}

/* ===========================
   COUNTER ANIMATION
=========================== */
function initCounters() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const target = +e.target.dataset.count;
      const numEl = e.target.querySelector('.count-val');
      let cur = 0;
      const step = target / 45;
      const iv = setInterval(() => {
        cur = Math.min(cur + step, target);
        numEl.textContent = Math.floor(cur);
        if (cur >= target) clearInterval(iv);
      }, 28);
      obs.unobserve(e.target);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.stat-num[data-count]').forEach(s => obs.observe(s));
}

/* ===========================
   SCROLL REVEAL
=========================== */
function initScrollReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('visible');
      const fill = e.target.querySelector('.skill-bar-fill');
      if (fill) setTimeout(() => { fill.style.width = fill.dataset.width + '%'; }, 280);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal,.reveal-left,.reveal-scale').forEach(el => obs.observe(el));
}

/* ===========================
   TIMELINE PROGRESS
=========================== */
function initTimelineProgress() {
  const tl = document.getElementById('timeline');
  const prog = document.getElementById('timelineProgress');
  const items = document.querySelectorAll('.t-item');
  function update() {
    if (!tl) return;
    const rect = tl.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (window.innerHeight * 0.65 - rect.top) / rect.height));
    prog.style.height = (ratio * 100) + '%';
    items.forEach(item => {
      const ir = item.getBoundingClientRect();
      item.classList.toggle('active', ir.top < window.innerHeight * 0.72);
    });
  }
  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* ===========================
   CUSTOM CURSOR
=========================== */
function initCursor() {
  const cursor = document.getElementById('cursor');
  const ring = document.getElementById('cursorRing');
  if (!cursor || window.innerWidth <= 768) return;

  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px'; cursor.style.top = my + 'px';
  });

  (function lerp() {
    rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
    requestAnimationFrame(lerp);
  })();

  document.addEventListener('mousedown', () => cursor.classList.add('clicked'));
  document.addEventListener('mouseup', () => cursor.classList.remove('clicked'));

  const hover = document.querySelectorAll('a,button,.project-card,.skill-card,.filter-btn,.c-link,.tech-badge');
  hover.forEach(el => {
    el.addEventListener('mouseenter', () => { cursor.classList.add('hovered'); ring.classList.add('hovered'); });
    el.addEventListener('mouseleave', () => { cursor.classList.remove('hovered'); ring.classList.remove('hovered'); });
  });
}

/* ===========================
   SVG CURSOR TRAIL
=========================== */
function initCursorTrail() {
  const path = document.getElementById('trailPath');
  if (!path || window.innerWidth <= 768) return;
  const points = [];
  const MAX = 28;
  document.addEventListener('mousemove', e => {
    points.push({ x: e.clientX, y: e.clientY });
    if (points.length > MAX) points.shift();
    if (points.length < 3) return;
    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length - 1; i++) {
      const cx = (points[i].x + points[i + 1].x) / 2;
      const cy = (points[i].y + points[i + 1].y) / 2;
      d += ` Q ${points[i].x} ${points[i].y} ${cx} ${cy}`;
    }
    path.setAttribute('d', d);
    path.style.strokeOpacity = '1';
    clearTimeout(path._to);
    path._to = setTimeout(() => { path.style.strokeOpacity = '0'; }, 120);
  });
}

/* ===========================
   MAGNETIC BUTTONS
=========================== */
function initMagnetic() {
  document.querySelectorAll('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.32;
      const y = (e.clientY - r.top - r.height / 2) * 0.32;
      btn.style.transform = `translate(${x}px,${y}px)`;
      btn.style.transition = 'transform 0.1s';
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0,0)';
      btn.style.transition = 'transform 0.6s cubic-bezier(.4,0,.2,1)';
    });
  });
}

/* ===========================
   3D TILT CARDS
=========================== */
function initTiltCards() {
  document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      card.style.transform = `perspective(800px) rotateX(${(y - 0.5) * -14}deg) rotateY(${(x - 0.5) * 14}deg) translateY(-5px)`;
      card.style.setProperty('--mx', (x * 100) + '%');
      card.style.setProperty('--my', (y * 100) + '%');
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ===========================
   SCROLL PROGRESS BAR
=========================== */
function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  window.addEventListener('scroll', () => {
    const p = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
    bar.style.width = (p * 100) + '%';
  }, { passive: true });
}

/* ===========================
   NAV HIGHLIGHT + SCROLLED
=========================== */
function initNavHighlight() {
  const nav = document.getElementById('navbar');
  const links = document.querySelectorAll('.nav-links a[data-section]');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
    let current = '';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 220) current = s.id; });
    links.forEach(a => a.classList.toggle('active', a.dataset.section === current));

    // Back to top
    document.getElementById('backTop')?.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
}

/* ===========================
   HAMBURGER MENU
=========================== */
function initHamburger() {
  const btn = document.getElementById('hamburger');
  const menu = document.getElementById('mobileMenu');
  btn?.addEventListener('click', () => {
    btn.classList.toggle('open');
    menu.classList.toggle('open');
    document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
  });
  document.querySelectorAll('.mob-link').forEach(a => {
    a.addEventListener('click', () => {
      btn.classList.remove('open'); menu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

/* ===========================
   BACK TO TOP
=========================== */
function initBackTop() {
  document.getElementById('backTop')?.addEventListener('click', () =>
    window.scrollTo({ top: 0, behavior: 'smooth' })
  );
}

/* ===========================
   PROJECT FILTERS (ANIMATED)
=========================== */
function initProjectFilters() {
  const btns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        if (!match) {
          card.classList.add('hidden');
        } else {
          card.classList.remove('hidden');
          card.style.animation = 'none';
          card.offsetHeight;
          card.style.animation = '';
        }
      });
    });
  });
}

/* ===========================
   SMOOTH SCROLL
=========================== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const t = document.querySelector(a.getAttribute('href'));
      if (t) t.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

/* ===========================
   RIPPLE EFFECT
=========================== */
function initRipple() {
  document.querySelectorAll('.btn-primary,.c-link').forEach(el => {
    el.addEventListener('click', e => {
      const r = el.getBoundingClientRect();
      const size = Math.max(r.width, r.height);
      const rip = document.createElement('span');
      rip.className = 'ripple';
      rip.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px;position:absolute;border-radius:50%;background:rgba(255,255,255,.18);transform:scale(0);animation:rippleAnim .6s linear;pointer-events:none`;
      el.style.position = 'relative';
      el.appendChild(rip);
      setTimeout(() => rip.remove(), 700);
    });
  });
}

/* ===========================
   PARALLAX ON SCROLL
=========================== */
function initParallax() {
  const hero = document.querySelector('.hero');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    const heroContent = document.querySelector('.hero-content');
    const heroBg = document.querySelector('.hero-bg');
    if (heroContent && y < window.innerHeight) {
      heroContent.style.transform = `translateY(${y * 0.15}px)`;
      heroContent.style.opacity = 1 - y / (window.innerHeight * 0.8);
    }
    if (heroBg) heroBg.style.transform = `translateY(${y * 0.3}px)`;
  }, { passive: true });
}
