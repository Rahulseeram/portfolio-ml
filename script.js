/* ============================================
   RAHUL SEERAM — PORTFOLIO JAVASCRIPT
   Particles, Scroll Animations, Interactions
   ============================================ */

// ── PARTICLE CANVAS BACKGROUND ──────────────
const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext('2d');

let particles = [];
let mouse = { x: null, y: null };

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', () => {
  resizeCanvas();
  initParticles();
});

window.addEventListener('mousemove', e => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

class Particle {
  constructor() {
    this.reset();
  }

  reset() {
    this.x  = Math.random() * canvas.width;
    this.y  = Math.random() * canvas.height;
    this.vx = (Math.random() - 0.5) * 0.3;
    this.vy = (Math.random() - 0.5) * 0.3;
    this.r  = Math.random() * 1.5 + 0.3;
    this.alpha = Math.random() * 0.5 + 0.1;
    this.color = Math.random() > 0.5 ? '#63b3ed' : '#a78bfa';
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;

    // Mouse repulsion
    if (mouse.x && mouse.y) {
      const dx = this.x - mouse.x;
      const dy = this.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 100) {
        const force = (100 - dist) / 100;
        this.vx += (dx / dist) * force * 0.4;
        this.vy += (dy / dist) * force * 0.4;
      }
    }

    // Damping
    this.vx *= 0.99;
    this.vy *= 0.99;

    // Wrap edges
    if (this.x < 0) this.x = canvas.width;
    if (this.x > canvas.width) this.x = 0;
    if (this.y < 0) this.y = canvas.height;
    if (this.y > canvas.height) this.y = 0;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.globalAlpha = this.alpha;
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

function initParticles() {
  const count = Math.min(Math.floor((canvas.width * canvas.height) / 14000), 120);
  particles = Array.from({ length: count }, () => new Particle());
}

function drawConnections() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        const alpha = (1 - dist / 120) * 0.08;
        ctx.strokeStyle = `rgba(99,179,237,${alpha})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawConnections();
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();


// ── NAVBAR SCROLL BEHAVIOR ───────────────────
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});


// ── HAMBURGER MENU ───────────────────────────
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobLinks   = document.querySelectorAll('.mob-link');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});

mobLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});


// ── SCROLL REVEAL ────────────────────────────
const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));


// ── TYPING EFFECT ────────────────────────────
const typedEl = document.getElementById('typed-text');

const phrases = [
  'AI Engineer | Computer Vision',
  'Generative AI Creator',
  'ML Systems Builder',
  'Visual Intelligence Engineer',
  'Open to GenAI Artist Roles'
];

let phraseIndex = 0;
let charIndex   = 0;
let isDeleting  = false;
let typeTimeout;

function typeText() {
  const current = phrases[phraseIndex];
  
  if (isDeleting) {
    typedEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
  }

  let delay = isDeleting ? 50 : 75;

  if (!isDeleting && charIndex === current.length) {
    delay = 2200;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    delay = 300;
  }

  typeTimeout = setTimeout(typeText, delay);
}

// Start typing after slight delay
setTimeout(typeText, 800);


// ── PROMPT SLIDER ────────────────────────────
const promptBtns  = document.querySelectorAll('.prompt-btn');
const promptItems = document.querySelectorAll('.prompt-item');

promptBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = parseInt(btn.dataset.target);

    promptItems.forEach((item, i) => {
      item.classList.toggle('active', i === target);
    });

    promptBtns.forEach((b, i) => {
      b.classList.toggle('active', i === target);
    });
  });
});

// Auto-advance prompt slider
let promptIndex = 0;

function advancePrompt() {
  promptIndex = (promptIndex + 1) % promptItems.length;

  promptItems.forEach((item, i) => {
    item.classList.toggle('active', i === promptIndex);
  });
  promptBtns.forEach((btn, i) => {
    btn.classList.toggle('active', i === promptIndex);
  });
}

setInterval(advancePrompt, 5000);


// ── CONTACT FORM ─────────────────────────────
const form       = document.getElementById('contactForm');
const submitBtn  = document.getElementById('submitBtn');
const successMsg = document.getElementById('formSuccess');

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();

    const name    = document.getElementById('name').value.trim();
    const email   = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) return;

    // Simulate submission
    submitBtn.disabled = true;
    submitBtn.querySelector('span').textContent = 'Sending...';
    submitBtn.style.opacity = '0.7';

    setTimeout(() => {
      successMsg.style.display = 'block';
      form.reset();
      submitBtn.disabled = false;
      submitBtn.querySelector('span').textContent = 'Send Message';
      submitBtn.style.opacity = '1';

      setTimeout(() => {
        successMsg.style.display = 'none';
      }, 5000);
    }, 1500);
  });
}


// ── SMOOTH ACTIVE NAV HIGHLIGHT ──────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.remove('active-nav');
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active-nav');
        }
      });
    }
  });
}, { threshold: 0.35 });

sections.forEach(s => sectionObserver.observe(s));


// ── TILT EFFECT ON PROJECT CARDS ─────────────
const cards = document.querySelectorAll('.project-card');

cards.forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect   = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width  / 2;
    const cy = rect.height / 2;

    const rotateX = ((y - cy) / cy) * -5;
    const rotateY = ((x - cx) / cx) *  5;

    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});


// ── ACTIVE NAV STYLE ─────────────────────────
const style = document.createElement('style');
style.textContent = `.active-nav { color: var(--text-primary) !important; }
.active-nav::after { width: 100% !important; }`;
document.head.appendChild(style);


// ── HERO SECTION PARALLAX ────────────────────
const heroInner = document.querySelector('.hero-inner');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  if (scrollY < window.innerHeight && heroInner) {
    heroInner.style.transform = `translateY(${scrollY * 0.12}px)`;
    heroInner.style.opacity   = `${1 - scrollY / (window.innerHeight * 0.7)}`;
  }
});


// ── CURSOR GLOW (desktop only) ───────────────
if (window.matchMedia('(pointer: fine)').matches) {
  const cursor = document.createElement('div');
  cursor.style.cssText = `
    position: fixed;
    width: 300px; height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(99,179,237,0.04) 0%, transparent 70%);
    pointer-events: none;
    z-index: 1;
    transform: translate(-50%, -50%);
    transition: opacity 0.3s;
  `;
  document.body.appendChild(cursor);

  window.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top  = e.clientY + 'px';
  });
}


// ── STATS COUNTER ANIMATION ──────────────────
const statNums = document.querySelectorAll('.stat-num');

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.dataset.counted) {
      entry.target.dataset.counted = 'true';
      const raw = entry.target.textContent;

      // Only animate purely numeric values
      if (/^\d+/.test(raw)) {
        const target = parseInt(raw);
        const suffix = raw.replace(/^\d+/, '');
        let current  = 0;
        const step   = Math.ceil(target / 30);

        const increment = () => {
          current = Math.min(current + step, target);
          entry.target.textContent = current + suffix;
          if (current < target) requestAnimationFrame(increment);
        };
        increment();
      }
    }
  });
}, { threshold: 0.8 });

statNums.forEach(el => counterObserver.observe(el));