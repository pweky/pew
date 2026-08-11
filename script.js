// ---------- ประตูกระจกน่ารักเปิดตอนโหลดหน้าเว็บ ----------
(function(){
  const loader = document.getElementById('loader');
  const content = document.getElementById('content');
  const petalsBox = document.getElementById('petals');
  const burstBox = document.getElementById('unlockBurst');
  if (!loader || !content || !petalsBox) return;

  // กลีบ/ประกายลอยตกตลอดช่วงรอ ผสมหัวใจ ดาว และเพชรกระจก ให้ดูฟุ้งน่ารักขึ้น
  const glyphs = ['♡', '✧', '✦', '⋆'];
  const colors = ['#ffffff', '#f6c9e0', '#a8d8f0', '#e2a9d0'];
  for (let i = 0; i < 42; i++){
    const e = document.createElement('span');
    e.className = 'loader-petal';
    e.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
    const size = 10 + Math.random() * 16;
    e.style.left = Math.random() * 100 + 'vw';
    e.style.top = '-24px';
    e.style.fontSize = size + 'px';
    e.style.color = colors[Math.floor(Math.random() * colors.length)];
    e.style.textShadow = '0 0 6px rgba(255,255,255,.8), 0 0 10px rgba(224,127,189,.45)';
    e.style.setProperty('--x', (Math.random() * 220 - 110) + 'px');
    e.style.setProperty('--rot', (Math.random() > .5 ? 1 : -1) * (360 + Math.random() * 360) + 'deg');
    e.style.setProperty('--s', (0.7 + Math.random() * 0.7).toFixed(2));
    e.style.animationDuration = (3 + Math.random() * 2.2) + 's';
    e.style.animationDelay = (Math.random() * 2.2) + 's';
    petalsBox.appendChild(e);
  }

  // ประกายกระจายรอบหัวใจตอน "ปลดล็อก" ก่อนบานประตูจะเปิดออก
  if (burstBox){
    const burstGlyphs = ['✦', '✧', '♡', '⋆'];
    for (let i = 0; i < 16; i++){
      const s = document.createElement('span');
      s.className = 'burst-spark';
      s.textContent = burstGlyphs[Math.floor(Math.random() * burstGlyphs.length)];
      const angle = (i / 16) * Math.PI * 2 + (Math.random() * 0.3 - 0.15);
      const dist = 70 + Math.random() * 60;
      s.style.setProperty('--bx', Math.cos(angle) * dist + 'px');
      s.style.setProperty('--by', Math.sin(angle) * dist + 'px');
      s.style.setProperty('--br', (Math.random() * 200 - 100) + 'deg');
      s.style.fontSize = (10 + Math.random() * 8) + 'px';
      burstBox.appendChild(s);
    }
  }

  setTimeout(() => {
    loader.style.display = 'none';
    document.documentElement.style.overflow = 'auto';
    document.body.style.overflow = 'auto';
    content.classList.add('show');
  }, 2950);
})();

// ---------- ดาวร่วงพื้นหลัง (falling snow-like stars) ----------
(function(){
  const container = document.getElementById('fallingStars');
  if (!container) return;

  const glyphs = ['★', '✦', '✧', '⋆'];
  const starColors = ['#e888c0', '#8ec5ea']; // ชมพูสลับฟ้า
  let starColorIndex = 0;
  const LANES = 14; // แบ่งความกว้างจอเป็นช่องเท่าๆ กัน ให้ดาวกระจายสม่ำเสมอ
  const SPAWN_INTERVAL = 550; // วิ คงที่ ไม่สุ่ม ให้จังหวะสม่ำเสมอ (เพิ่มความถี่ให้ดูมีดาวมากขึ้น)
  let laneOrder = [];
  let laneIndex = 0;

  function shuffleLanes(){
    laneOrder = Array.from({ length: LANES }, (_, i) => i);
    for (let i = laneOrder.length - 1; i > 0; i--){
      const j = Math.floor(Math.random() * (i + 1));
      [laneOrder[i], laneOrder[j]] = [laneOrder[j], laneOrder[i]];
    }
  }
  shuffleLanes();

  function spawnStar(){
    if (laneIndex >= laneOrder.length) {
      shuffleLanes();
      laneIndex = 0;
    }
    const lane = laneOrder[laneIndex++];
    const laneWidth = 100 / LANES;
    const jitter = (Math.random() - 0.5) * (laneWidth * 0.4);
    const startX = lane * laneWidth + laneWidth / 2 + jitter;

    const el = document.createElement('span');
    el.className = 'falling-star';
    el.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
    el.style.color = starColors[starColorIndex % starColors.length];
    starColorIndex++;

    const duration = 11 + Math.random() * 2.5; // 11-13.5 วิ ช่วงแคบ ให้ตกสม่ำเสมอ
    const size = 24 + Math.random() * 12;
    const drift = (Math.random() - 0.5) * 30;

    el.style.left = startX + 'vw';
    el.style.fontSize = size + 'px';
    el.style.setProperty('--drift', drift + 'px');
    el.style.animationDuration = duration + 's';

    container.appendChild(el);
    setTimeout(() => el.remove(), duration * 1000 + 300);
  }

  setInterval(spawnStar, SPAWN_INTERVAL);
  spawnStar();
})();

// ---------- ตัวนับผู้เข้าชม ----------
(function(){
  const el = document.getElementById('visitorCount');
  if (!el) return;

  // ⚠️ เปลี่ยน NAMESPACE เป็นชื่อเฉพาะของตัวเอง (เช่น username) กันตัวเลขไปชนกับเว็บคนอื่น
  const NAMESPACE = 'pewwy-linktree-change-me';
  const KEY = 'visits';

  fetch(`https://api.countapi.xyz/hit/${NAMESPACE}/${KEY}`)
    .then(res => {
      if (!res.ok) throw new Error('counter service error');
      return res.json();
    })
    .then(data => {
      el.textContent = data.value;
    })
    .catch(() => {
      // fallback: นับเฉพาะในเบราว์เซอร์ตัวเอง ถ้าเรียก API ไม่ได้
      let local = parseInt(localStorage.getItem('pewwyLocalVisits') || '0', 10) + 1;
      localStorage.setItem('pewwyLocalVisits', local);
      el.textContent = local;
    });
})();

// ---------- ปุ่มเพลงพื้นหลัง (พยายามเล่นอัตโนมัติทันทีที่เข้าเว็บ) ----------
(function(){
  const audio = document.getElementById('bgMusic');
  const btn = document.getElementById('musicToggle');
  if (!audio || !btn) return;

  audio.volume = 0.35;

  function setPlayingUI(){
    btn.classList.add('playing');
  }
  function setPausedUI(){
    btn.classList.remove('playing');
  }

  function tryAutoplay(){
    const p = audio.play();
    if (p && p.catch){
      p.then(setPlayingUI).catch(() => {
        // เบราว์เซอร์บล็อก autoplay แบบมีเสียง -> รอ interaction แรกของผู้ใช้แล้วเล่นทันที
        armFirstInteraction();
      });
    }
  }

  function armFirstInteraction(){
    const events = ['click', 'touchstart', 'keydown', 'scroll'];
    function onFirstInteraction(){
      if (audio.paused){
        audio.play().then(setPlayingUI).catch(() => {});
      }
      events.forEach(evt => document.removeEventListener(evt, onFirstInteraction));
    }
    events.forEach(evt => document.addEventListener(evt, onFirstInteraction, { once: true, passive: true }));
  }

  // พยายามเล่นทันทีที่หน้าโหลดเสร็จ
  tryAutoplay();

  // ปุ่มยังกดเปิด/ปิดเองได้ตามปกติ
  btn.addEventListener('click', () => {
    if (audio.paused){
      audio.play().then(setPlayingUI).catch(() => {});
    } else {
      audio.pause();
      setPausedUI();
    }
  });
})();

// ---------- สลับข้อความชื่อ แบบลื่นไหล ทุก 5 วิ ----------
(function(){
  const nameTexts = [
    'P𝖾𝗐pew♡',
    'พริวพริ๊วว♡'
  ];

  const el = document.getElementById('nameText');
  if (!el) return;
  let i = 0;

  setInterval(() => {
    // เฟดออก + เบลอ + ยุบเข้า + เลื่อนขึ้น
    el.classList.add('cycle-out');

    setTimeout(() => {
      i = (i + 1) % nameTexts.length;
      el.textContent = nameTexts[i];

      // เตรียมเข้าจากอีกฝั่ง (เลื่อนลง + เบลอ + ยุบเข้า)
      el.classList.remove('cycle-out');
      el.classList.add('cycle-in');

      // บังคับ reflow เพื่อให้ transition เล่นใหม่ทุกครั้ง
      void el.offsetWidth;

      requestAnimationFrame(() => {
        el.classList.remove('cycle-in');
      });
    }, 550); // เท่ากับระยะเวลา transition ใน CSS
  }, 5000);
})();

// ---------- sparkly star cursor ----------
(function(){
  // skip on touch-only devices
  if (window.matchMedia('(hover: none)').matches) return;

  const canvas = document.createElement('canvas');
  canvas.style.position = 'fixed';
  canvas.style.top = '0';
  canvas.style.left = '0';
  canvas.style.width = '100vw';
  canvas.style.height = '100vh';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '9999';
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  let dpr = window.devicePixelRatio || 1;

  function resize(){
    dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  const colors = ['#e888c0', '#8ec5ea', '#f0a8d0', '#6bb8e0', '#e2a9d0', '#a8d8f0'];
  let particles = [];
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;

  function drawStar(x, y, size, rotation, color, alpha){
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    for (let i = 0; i < 4; i++){
      ctx.rotate(Math.PI / 2);
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(size * 0.15, size * 0.15, size, 0);
      ctx.quadraticCurveTo(size * 0.15, -size * 0.15, 0, 0);
    }
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
  }

  function spawn(x, y){
    particles.push({
      x, y,
      size: 3 + Math.random() * 6,
      rotation: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 0.1,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1,
      vy: 0.3 + Math.random() * 0.6,
      vx: (Math.random() - 0.5) * 0.6
    });
  }

  let lastSpawn = 0;
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    const now = Date.now();
    if (now - lastSpawn > 40) {
      spawn(mouseX + (Math.random()-0.5)*10, mouseY + (Math.random()-0.5)*10);
      lastSpawn = now;
    }
  });

  // เอฟเฟกต์ตอนคลิก: ดาวกระจายออกจากจุดคลิกแบบพอดี ไม่เยอะ
  document.addEventListener('mousedown', (e) => {
    const count = 6;
    for (let i = 0; i < count; i++){
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const dist = 4 + Math.random() * 6;
      const p = {
        x: e.clientX,
        y: e.clientY,
        size: 4 + Math.random() * 4,
        rotation: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.15,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1,
        vy: Math.sin(angle) * dist * 0.08,
        vx: Math.cos(angle) * dist * 0.08
      };
      particles.push(p);
    }
  });

  function tick(){
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    particles.forEach(p => {
      p.life -= 0.02;
      p.rotation += p.spin;
      p.y -= p.vy;
      p.x += p.vx;
      if (p.life > 0){
        drawStar(p.x, p.y, p.size, p.rotation, p.color, Math.max(p.life, 0));
      }
    });
    particles = particles.filter(p => p.life > 0);

    // main cursor star, always on top
    const glowPulse = 0.75 + Math.sin(Date.now() / 260) * 0.2;
    ctx.save();
    ctx.globalAlpha = glowPulse * 0.35;
    const glow = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 24);
    glow.addColorStop(0, '#f6cbe4');
    glow.addColorStop(1, 'rgba(255,217,230,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(mouseX, mouseY, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    drawStar(mouseX, mouseY, 11, Date.now() / 400, '#e070b0', 0.95);
    drawStar(mouseX, mouseY, 5, -Date.now() / 300, '#a8d8f0', 0.9);

    requestAnimationFrame(tick);
  }
  tick();
})();


// ---------- pink star sparkle for touch (มือถือ) ----------
(function(){
  const stars = ['✦', '✧', '⋆', '✩'];
  const touchColors = ['#8ec5ea', '#e888c0']; // ฟ้าสลับชมพู
  let touchColorIndex = 0;

  function createTouchSparkle(x, y){
    const sparkle = document.createElement('div');
    sparkle.className = 'touch-sparkle';
    sparkle.textContent = stars[Math.floor(Math.random() * stars.length)];
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    sparkle.style.setProperty('--dx', ((Math.random() - 0.5) * 40) + 'px');
    sparkle.style.color = touchColors[touchColorIndex % touchColors.length];
    touchColorIndex++;
    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 700);
  }

  let lastTouch = 0;
  document.addEventListener('touchstart', (e) => {
    for (let touch of e.touches) {
      createTouchSparkle(touch.clientX, touch.clientY);
    }
  });

  document.addEventListener('touchmove', (e) => {
    const now = Date.now();
    if (now - lastTouch > 70) {
      for (let touch of e.touches) {
        createTouchSparkle(touch.clientX, touch.clientY);
      }
      lastTouch = now;
    }
  });
})();

// ---------- avatar tap/click sparkle burst (ธีมชมพู) ----------
(function(){
  const wrap = document.querySelector('.avatar-wrap');
  if (!wrap) return;

  const burstStars = ['✦', '✧', '⋆', '✩', '♡'];

  function burst(){
    wrap.classList.add('tapped');
    setTimeout(() => wrap.classList.remove('tapped'), 900);

    const count = 5;
    for (let i = 0; i < count; i++){
      const el = document.createElement('span');
      el.className = 'avatar-burst';
      el.textContent = burstStars[Math.floor(Math.random() * burstStars.length)];
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.3;
      const dist = 46 + Math.random() * 18;
      el.style.setProperty('--bx', Math.cos(angle) * dist + 'px');
      el.style.setProperty('--by', Math.sin(angle) * dist + 'px');
      wrap.appendChild(el);
      setTimeout(() => el.remove(), 800);
    }
  }

  wrap.addEventListener('click', burst);
})();

// ---------- การ์ดเอียงตามตำแหน่งเมาส์/นิ้ว (3D tilt) ----------
(function(){
  const card = document.querySelector('.card');
  if (!card) return;

  const maxTilt = 8; // องศาที่เอียงได้สูงสุด กันไม่ให้เยอะเกินไป

  function applyTilt(clientX, clientY){
    const rect = card.getBoundingClientRect();
    const relX = (clientX - rect.left) / rect.width;  // 0 -> 1
    const relY = (clientY - rect.top) / rect.height;  // 0 -> 1

    const rotateY = (relX - 0.5) * maxTilt * 2; // ซ้าย-ขวา
    const rotateX = (0.5 - relY) * maxTilt * 2; // บน-ล่าง

    card.style.transform =
      `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.015)`;
  }

  function resetTilt(){
    card.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
  }

  // เมาส์ (คอม)
  card.addEventListener('mousemove', (e) => {
    card.classList.add('tilting');
    applyTilt(e.clientX, e.clientY);
  });
  card.addEventListener('mouseleave', () => {
    card.classList.remove('tilting');
    resetTilt();
  });

  // นิ้ว (มือถือ) - เอียงตามตำแหน่งที่แตะ/ลาก
  card.addEventListener('touchmove', (e) => {
    const touch = e.touches[0];
    if (!touch) return;
    card.classList.add('tilting');
    applyTilt(touch.clientX, touch.clientY);
  }, { passive: true });
  card.addEventListener('touchend', () => {
    card.classList.remove('tilting');
    resetTilt();
  });
})();

// ---------- โลโก้หมุน 1 รอบตอนแตะ (สำรองสำหรับมือถือ) ----------
(function(){
  const links = document.querySelectorAll('.link-btn');
  links.forEach(link => {
    link.addEventListener('touchstart', () => {
      const icon = link.querySelector('.icon');
      if (!icon) return;
      icon.style.animation = 'none';
      // trigger reflow เพื่อรีสตาร์ท animation ได้ทุกครั้ง
      void icon.offsetWidth;
      icon.style.animation = 'icon-spin .6s ease';
    }, { passive: true });
  });
})();
