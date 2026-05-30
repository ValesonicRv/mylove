// ── 5. EFFETTO CLICK SUI POLAROID ────────────────────────────────────
(function initPolaroidClick() {
  document.querySelectorAll('.polaroid').forEach(card => {
    card.addEventListener('click', () => {
      // Shimmer temporaneo
      card.style.transition = 'transform 0.2s, box-shadow 0.6s';
      card.style.transform  = 'scale(1.08) rotate(0deg)';
      card.style.boxShadow  = '0 28px 70px rgba(37,99,184,0.45)';
      setTimeout(() => {
        card.style.transform  = '';
        card.style.boxShadow  = '';
        card.style.transition = '';
      }, 320);

      // Coriandoli leggeri intorno al polaroid
      spawnConfetti(card);
    });
  });
})();



// ── 6. CORIANDOLI AL CLICK ───────────────────────────────────────────
function spawnConfetti(origin) {
  const rect  = origin.getBoundingClientRect();
  const cx    = rect.left + rect.width  / 2 + window.scrollX;
  const cy    = rect.top  + rect.height / 2 + window.scrollY;
  const colors = ['#4a90d9', '#7ec8e3', '#008B8B', '#b8d9f0', '#f5e0a0'];

  for (let i = 0; i < 18; i++) {
    const dot = document.createElement('div');
    const size  = Math.random() * 7 + 4;
    const angle = Math.random() * Math.PI * 2;
    const dist  = Math.random() * 80 + 40;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const dur   = Math.random() * 400 + 500;

    dot.style.cssText = `
      position:absolute;
      width:${size}px; height:${size}px;
      border-radius:50%;
      background:${color};
      left:${cx}px; top:${cy}px;
      pointer-events:none;
      z-index:9999;
      transition:transform ${dur}ms ease-out, opacity ${dur}ms ease-out;
      opacity:1;
    `;
    document.body.appendChild(dot);

    // Force reflow
    dot.getBoundingClientRect();

    const tx = Math.cos(angle) * dist;
    const ty = Math.sin(angle) * dist - 30;
    dot.style.transform = `translate(${tx}px, ${ty}px)`;
    dot.style.opacity   = '0';

    setTimeout(() => dot.remove(), dur + 50);
  }
}




/* ===========================
   FLOATING HEARTS
=========================== */
(function spawnFloatingHearts() {
  const container = document.getElementById('heartsBg');
  const symbols = ['♥', '❤', '♡', '💕', '💗', '💖', '💝', '🌹'];

  function createHeart() {
    const el = document.createElement('span');
    el.className = 'heart-particle';
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.cssText = `
      left: ${Math.random() * 100}%;
      font-size: ${0.7 + Math.random() * 1.4}rem;
      color: hsl(${340 + Math.random() * 30}, ${60 + Math.random() * 30}%, ${50 + Math.random() * 30}%);
      animation-duration: ${8 + Math.random() * 14}s;
      animation-delay: ${Math.random() * 8}s;
    `;
    container.appendChild(el);
    el.addEventListener('animationend', () => el.remove());
  }

  // Initial burst
  for (let i = 0; i < 12; i++) createHeart();
  // Continuous spawn
  setInterval(createHeart, 1000);
})();


/* ===========================
   PETAL RING (hero)
=========================== */
(function buildPetalRing() {
  const ring = document.getElementById('petalRing');
  const petals = ['🌹', '🌸', '💮', '🌺', '❀', '✿'];
  const count = 10;

  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = 'petal';
    const angleDeg = (360 / count) * i;
    el.style.cssText = `
      --start: ${angleDeg}deg;
      transform: rotate(${angleDeg}deg) translateX(200px);
      animation-duration: ${18 + i * 2}s;
      font-size: ${1.2 + (i % 3) * 0.4}rem;
      opacity: ${0.2 + (i % 4) * 0.07};
    `;
    el.textContent = petals[i % petals.length];
    ring.appendChild(el);
  }
})();


/* ===========================
   SCROLL OBSERVER
=========================== */
const observerOptions = { threshold: 0.15, rootMargin: '0px 0px -60px 0px' };

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe generic animated elements
document.querySelectorAll(
  '.section-label, .section-title, .letter-wrapper, .media-frame'
).forEach(el => observer.observe(el));

// Polaroids
const polaroids = document.querySelectorAll('.polaroid');
const polaroidObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      polaroidObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
polaroids.forEach(p => polaroidObserver.observe(p));

// Song cards
const songCards = document.querySelectorAll('.song-card');
const songObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      songObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
songCards.forEach(c => songObserver.observe(c));

// Love section
const loveTitle = document.querySelector('.love-title');
const loveHeartsRow = document.getElementById('loveHeartsRow');

// Build the little hearts row
if (loveHeartsRow) {
  ['♥','♥','♥','♥','♥'].forEach(h => {
    const sp = document.createElement('span');
    sp.className = 'lhr-heart';
    sp.textContent = h;
    loveHeartsRow.appendChild(sp);
  });
}

const loveObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      loveTitle && loveTitle.classList.add('visible');
      loveHeartsRow && loveHeartsRow.classList.add('visible');
      startLoveBurst();
      loveObserver.disconnect();
    }
  });
}, { threshold: 0.3 });

const loveSection = document.querySelector('.love-section');
if (loveSection) loveObserver.observe(loveSection);


/* ===========================
   LOVE BURST (radial hearts)
=========================== */
function startLoveBurst() {
  const burst = document.getElementById('loveBurst');
  if (!burst) return;

  const symbols = ['♥', '❤', '💖', '💗', '💝', '🌹'];

  function spawnBurstHeart() {
    const el = document.createElement('span');
    el.className = 'burst-heart';
    const angle = Math.random() * 360;
    const dist = 140 + Math.random() * 220;
    const rad = (angle * Math.PI) / 180;
    el.style.cssText = `
      --rot: ${Math.random() * 360}deg;
      --tx: ${Math.cos(rad) * dist}px;
      --ty: ${Math.sin(rad) * dist}px;
      animation-duration: ${1.8 + Math.random() * 1.8}s;
      animation-delay: ${Math.random() * 1.5}s;
      font-size: ${1.2 + Math.random() * 2}rem;
      color: rgba(255, ${100 + Math.floor(Math.random() * 100)}, ${100 + Math.floor(Math.random() * 80)}, ${0.5 + Math.random() * 0.5});
    `;
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    burst.appendChild(el);
    el.addEventListener('animationend', () => el.remove());
  }

  // Initial big burst
  for (let i = 0; i < 18; i++) spawnBurstHeart();
  // Continuous
  setInterval(spawnBurstHeart, 450);
}


/* ===========================
   POLAROID TILT ON MOUSE
=========================== */
polaroids.forEach(p => {
  p.addEventListener('mousemove', (e) => {
    const rect = p.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    p.style.transform = `rotate(0deg) rotateY(${dx * 12}deg) rotateX(${-dy * 12}deg) scale(1.06) translateY(-6px)`;
  });
  p.addEventListener('mouseleave', () => {
    p.style.transform = `rotate(var(--r)) translateY(0)`;
  });
});


/* ===========================
   SONG CARD RIPPLE
=========================== */
songCards.forEach(card => {
  card.addEventListener('click', (e) => {
    const ripple = document.createElement('span');
    const rect = card.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 1.5;
    ripple.style.cssText = `
      position: absolute;
      width: ${size}px; height: ${size}px;
      border-radius: 50%;
      background: rgba(0, 139, 139, 0.51);
      top: ${e.clientY - rect.top - size/2}px;
      left: ${e.clientX - rect.left - size/2}px;
      transform: scale(0);
      animation: rippleAnim 0.6s ease-out forwards;
      pointer-events: none;
    `;
    // Inject ripple keyframe once
    if (!document.getElementById('rippleStyle')) {
      const style = document.createElement('style');
      style.id = 'rippleStyle';
      style.textContent = `
        @keyframes rippleAnim {
          to { transform: scale(1); opacity: 0; }
        }
      `;
      document.head.appendChild(style);
    }
    card.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  });
});


/* ===========================
   CURSOR HEART TRAIL
=========================== */
(function heartTrail() {
  let trail = [];
  const MAX = 12;
  const symbols = ['♥', '❤', '♡'];

  document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.35) return; // throttle

    const el = document.createElement('span');
    el.style.cssText = `
      position: fixed;
      pointer-events: none;
      z-index: 9999;
      left: ${e.clientX - 8}px;
      top: ${e.clientY - 8}px;
      font-size: ${0.7 + Math.random() * 0.6}rem;
      color: hsl(${340 + Math.random() * 30}, 70%, ${55 + Math.random() * 20}%);
      opacity: 1;
      transition: opacity 0.8s ease, transform 0.8s ease;
      transform: translateY(0) scale(1);
      user-select: none;
    `;
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    document.body.appendChild(el);

    requestAnimationFrame(() => {
      el.style.opacity = '0';
      el.style.transform = `translateY(-${20 + Math.random() * 20}px) scale(0.4) rotate(${(Math.random()-0.5)*40}deg)`;
    });

    setTimeout(() => el.remove(), 900);
  });
})();
