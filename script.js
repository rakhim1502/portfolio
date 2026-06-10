
/* ===========================
   PAGE LOADER
=========================== */
const loaderBar = document.getElementById('loaderBar');
const loaderPct = document.getElementById('loaderPct');
const loader = document.getElementById('loader');
let prog = 0;
const loadInterval = setInterval(() => {
    prog += Math.random() * 15 + 3;
    if (prog >= 100) {
        prog = 100; clearInterval(loadInterval);
        setTimeout(() => { loader.classList.add('hidden'); initAnimations() }, 300);
    }
    loaderBar.style.width = prog + '%';
    loaderPct.textContent = Math.floor(prog) + '%';
}, 80);

/* ===========================
   INIT ALL AFTER LOAD
=========================== */
function initAnimations() {
    initParticles();
    initTyped();
    initCodeTyping();
    initCounters();
    initScrollReveal();
    initTimelineProgress();
    initCursor();
    initMagneticButtons();
    initTiltCards();
    initScrollProgress();
    initNavHighlight();
    initHamburger();
    initBackTop();
    initRipple();
    initSmoothScroll();
}

/* ===========================
   PARTICLE CANVAS
=========================== */
function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');
    let W, H, particles = [];
    function resize() { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight }
    resize(); window.addEventListener('resize', () => { resize(); particles = createParticles() });
    function createParticles() {
        const arr = [];
        const count = Math.floor(W * H / 18000);
        for (let i = 0; i < count; i++) {
            arr.push({
                x: Math.random() * W, y: Math.random() * H,
                vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
                r: Math.random() * 1.5 + 0.5,
                opacity: Math.random() * 0.4 + 0.1,
                color: Math.random() > 0.6 ? '108,99,255' : '255,101,132'
            });
        } return arr;
    }
    particles = createParticles();
    let mouseX = W / 2, mouseY = H / 2;
    document.addEventListener('mousemove', e => {
        const rect = canvas.getBoundingClientRect();
        mouseX = e.clientX - rect.left; mouseY = e.clientY - rect.top;
    });
    function draw() {
        ctx.clearRect(0, 0, W, H);
        particles.forEach((p, i) => {
            p.x += p.vx; p.y += p.vy;
            if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
            if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
            // Mouse repel
            const dx = p.x - mouseX, dy = p.y - mouseY, dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 80) { const force = (80 - dist) / 80; p.vx += dx / dist * force * 0.03; p.vy += dy / dist * force * 0.03 }
            p.vx *= 0.99; p.vy *= 0.99;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${p.color},${p.opacity})`; ctx.fill();
            // Connect nearby
            for (let j = i + 1; j < particles.length; j++) {
                const p2 = particles[j];
                const dx2 = p.x - p2.x, dy2 = p.y - p2.y, d = Math.sqrt(dx2 * dx2 + dy2 * dy2);
                if (d < 120) {
                    ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p2.x, p2.y);
                    ctx.strokeStyle = `rgba(108,99,255,${0.12 * (1 - d / 120)})`; ctx.lineWidth = 0.5; ctx.stroke();
                }
            }
        });
        requestAnimationFrame(draw);
    } draw();
}

/* ===========================
   TYPED TEXT
=========================== */
function initTyped() {
    const el = document.getElementById('typedText');
    const phrases = ['chiroyli ilovalar', 'samarali veb saytlar', 'zamonaviy API-lar', 'responsive dizaynlar'];
    let pi = 0, ci = 0, deleting = false;
    function type() {
        const phrase = phrases[pi];
        if (!deleting) {
            el.textContent = phrase.slice(0, ci + 1); ci++;
            if (ci === phrase.length) { deleting = true; setTimeout(type, 1800); return }
        } else {
            el.textContent = phrase.slice(0, ci - 1); ci--;
            if (ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; setTimeout(type, 400); return }
        }
        setTimeout(type, deleting ? 60 : 90);
    }
    setTimeout(type, 1600);
}

/* ===========================
   CODE CARD TYPING
=========================== */
function initCodeTyping() {
    for (let i = 0; i <= 10; i++) {
        setTimeout(() => {
            const el = document.getElementById('cl' + i);
            if (el) el.classList.add('visible');
        }, i * 180 + 500);
    }
}

/* ===========================
   COUNTER ANIMATION
=========================== */
function initCounters() {
    const stats = document.querySelectorAll('.stat-num[data-count]');
    const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                const target = +e.target.dataset.count;
                const numEl = e.target.querySelector('span:first-child');
                let current = 0;
                const step = target / 40;
                const interval = setInterval(() => {
                    current = Math.min(current + step, target);
                    numEl.textContent = Math.floor(current);
                    if (current >= target) clearInterval(interval);
                }, 35);
                obs.unobserve(e.target);
            }
        });
    }, { threshold: 0.5 });
    stats.forEach(s => obs.observe(s));
}

/* ===========================
   SCROLL REVEAL
=========================== */
function initScrollReveal() {
    const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                const fill = e.target.querySelector('.skill-bar-fill');
                if (fill) { setTimeout(() => { fill.style.width = fill.dataset.width + '%' }, 300) }
            }
        });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal,.reveal-left,.reveal-right,.reveal-scale').forEach(el => obs.observe(el));
}

/* ===========================
   TIMELINE PROGRESS
=========================== */
function initTimelineProgress() {
    const timeline = document.getElementById('timeline');
    const progress = document.getElementById('timelineProgress');
    const items = document.querySelectorAll('.t-item');
    function update() {
        if (!timeline) return;
        const rect = timeline.getBoundingClientRect();
        const viewH = window.innerHeight;
        const ratio = Math.max(0, Math.min(1, (viewH * 0.7 - rect.top) / rect.height));
        progress.style.height = (ratio * 100) + '%';
        items.forEach(item => {
            const ir = item.getBoundingClientRect();
            if (ir.top < viewH * 0.75) item.classList.add('active');
        });
    }
    window.addEventListener('scroll', update, { passive: true }); update();
}

/* ===========================
   CUSTOM CURSOR
=========================== */
function initCursor() {
    const cursor = document.getElementById('cursor');
    const ring = document.getElementById('cursorRing');
    if (!cursor) return;
    let mx = 0, my = 0, rx = 0, ry = 0;
    document.addEventListener('mousemove', e => {
        mx = e.clientX; my = e.clientY;
        cursor.style.left = mx + 'px'; cursor.style.top = my + 'px';
    });
    function lerpCursor() {
        rx += (mx - rx) * 0.1; ry += (my - ry) * 0.1;
        ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
        requestAnimationFrame(lerpCursor);
    } lerpCursor();
    document.addEventListener('mousedown', () => cursor.classList.add('clicked'));
    document.addEventListener('mouseup', () => cursor.classList.remove('clicked'));
    document.querySelectorAll('a,button,.skill-card,.project-card,.c-link').forEach(el => {
        el.addEventListener('mouseenter', () => { cursor.classList.add('hovered'); ring.classList.add('hovered') });
        el.addEventListener('mouseleave', () => { cursor.classList.remove('hovered'); ring.classList.remove('hovered') });
    });
}

/* ===========================
   MAGNETIC BUTTONS
=========================== */
function initMagneticButtons() {
    document.querySelectorAll('.magnetic').forEach(btn => {
        btn.addEventListener('mousemove', e => {
            const r = btn.getBoundingClientRect();
            const x = e.clientX - r.left - r.width / 2;
            const y = e.clientY - r.top - r.height / 2;
            btn.style.transform = `translate(${x * 0.25}px,${y * 0.25}px)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0,0)';
            btn.style.transition = 'transform 0.5s cubic-bezier(.4,0,.2,1)';
            setTimeout(() => btn.style.transition = '', 500);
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
            const rotX = (y - 0.5) * -10;
            const rotY = (x - 0.5) * 10;
            card.style.transform = `perspective(600px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
            card.style.setProperty('--mx', (x * 100) + '%');
            card.style.setProperty('--my', (y * 100) + '%');
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(600px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
}

/* ===========================
   SCROLL PROGRESS BAR
=========================== */
function initScrollProgress() {
    const bar = document.getElementById('scrollProgress');
    function update() {
        const scrollTop = window.scrollY;
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = (scrollTop / docH * 100) + '%';
    }
    window.addEventListener('scroll', update, { passive: true });
}

/* ===========================
   NAV HIGHLIGHT + SHRINK
=========================== */
function initNavHighlight() {
    const nav = document.getElementById('navbar');
    const links = document.querySelectorAll('.nav-links a[data-section]');
    const sections = document.querySelectorAll('section[id]');
    function update() {
        nav.classList.toggle('scrolled', window.scrollY > 50);
        let current = '';
        sections.forEach(s => {
            if (window.scrollY >= s.offsetTop - 200) current = s.id;
        });
        links.forEach(a => { a.classList.toggle('active', a.dataset.section === current) });
    }
    window.addEventListener('scroll', update, { passive: true }); update();
}

/* ===========================
   HAMBURGER
=========================== */
function initHamburger() {
    const btn = document.getElementById('hamburger');
    const menu = document.getElementById('mobileMenu');
    btn.addEventListener('click', () => {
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
    const btn = document.getElementById('backTop');
    window.addEventListener('scroll', () => btn.classList.toggle('visible', window.scrollY > 400), { passive: true });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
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
            rip.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px`;
            el.style.position = 'relative';
            el.appendChild(rip);
            setTimeout(() => rip.remove(), 700);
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