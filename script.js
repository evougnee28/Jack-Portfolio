/* ============================================================
   JEOS Loading Screen
   ============================================================ */
(() => {
  const loader = document.getElementById('loader');
  const fill = document.getElementById('loaderFill');

  if (!loader || !fill) {
    document.body.classList.remove('is-loading');
    return;
  }

  let progress = 0;
  let finished = false;
  const start = performance.now();

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const minDuration = prefersReduced ? 500 : 1500;

  const setProgress = (value) => {
    progress = Math.max(progress, Math.min(100, value));
    fill.style.width = progress + '%';
  };

  const timer = setInterval(() => {
    if (finished) return;
    setProgress(Math.min(progress + Math.random() * 10 + 3, 88));
  }, 170);

  const finish = () => {
    if (finished) return;
    finished = true;

    clearInterval(timer);
    setProgress(100);

    window.setTimeout(() => {
      loader.classList.add('loaded');
      document.body.classList.remove('is-loading');

      window.setTimeout(() => {
        loader.remove();
      }, 900);
    }, 220);
  };

  const finishAfterMin = () => {
    const wait = Math.max(0, minDuration - (performance.now() - start));
    window.setTimeout(finish, wait);
  };

  if (document.readyState === 'complete') {
    finishAfterMin();
  } else {
    window.addEventListener('load', finishAfterMin, { once: true });
  }

  // Safety fallback if load never fires
  window.setTimeout(finish, 7000);
})();

/* ============================================================
   PORTFOLIO — JACK EVOUGNE O. SALINO
   ============================================================ */

/* ---------- 1. Year ---------- */
document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- 2. Navigation: scroll state + progress + back-to-top ---------- */
const nav      = document.getElementById('nav');
const progress = document.getElementById('progress');
const toTop    = document.getElementById('toTop');

function onScroll() {
  const y = window.scrollY;

  nav.classList.toggle('scrolled', y > 40);

  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = docHeight > 0 ? (y / docHeight) * 100 + '%' : '0%';

  toTop.classList.toggle('show', y > 600);
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

toTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ---------- 3. Mobile menu ---------- */
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

function closeMenu() {
  navLinks.classList.remove('open');
  navToggle.classList.remove('active');
  navToggle.setAttribute('aria-expanded', 'false');
}

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.classList.toggle('active', isOpen);
  navToggle.setAttribute('aria-expanded', isOpen);
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', closeMenu);
});

document.addEventListener('click', (e) => {
  if (!navLinks.contains(e.target) && !navToggle.contains(e.target)) {
    closeMenu();
  }
});

/* ---------- 4. Scroll reveal animations ---------- */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      const delay = Math.min(i * 70, 280);
      setTimeout(() => entry.target.classList.add('active'), delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

revealEls.forEach(el => revealObserver.observe(el));

/* ---------- 5. Active nav link on scroll ---------- */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const spyObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navAnchors.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + id);
      });
    }
  });
}, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

sections.forEach(sec => spyObserver.observe(sec));

/* ---------- 6. Hero typing effect ---------- */
const roles = [
  'BSIT Student',
  'Computer Systems Servicing NC II',
  'Aspiring IT Professional',
  'Tech Enthusiast'
];

const typedEl = document.getElementById('typed');
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeLoop() {
  const current = roles[roleIndex];

  if (!isDeleting) {
    charIndex++;
    typedEl.textContent = current.slice(0, charIndex);

    if (charIndex === current.length) {
      isDeleting = true;
      setTimeout(typeLoop, 1600);
      return;
    }
    setTimeout(typeLoop, 65);
  } else {
    charIndex--;
    typedEl.textContent = current.slice(0, charIndex);

    if (charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeLoop, 320);
      return;
    }
    setTimeout(typeLoop, 32);
  }
}

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (prefersReduced) {
  typedEl.textContent = roles[0];
} else {
  setTimeout(typeLoop, 600);
}

/* ---------- 7. Interests category filter ---------- */
const filterBtns    = document.querySelectorAll('.filter-btn');
const interestCards = document.querySelectorAll('.interest-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    interestCards.forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !match);
      if (match) {
        card.classList.add('active');
      }
    });
  });
});

/* ---------- 8. TESDA NC II Certificate Lightbox Modal ---------- */
const openNc2Modal    = document.getElementById('openNc2Modal');
const nc2Modal        = document.getElementById('nc2Modal');
const closeNc2Modal   = document.getElementById('closeNc2Modal');
const nc2ModalBackdrop = document.getElementById('nc2ModalBackdrop');

function openCertModal() {
  if (!nc2Modal) return;
  nc2Modal.classList.add('open');
  nc2Modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeCertModal() {
  if (!nc2Modal) return;
  nc2Modal.classList.remove('open');
  nc2Modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

if (openNc2Modal) {
  openNc2Modal.addEventListener('click', openCertModal);
}
if (closeNc2Modal) {
  closeNc2Modal.addEventListener('click', closeCertModal);
}
if (nc2ModalBackdrop) {
  nc2ModalBackdrop.addEventListener('click', closeCertModal);
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nc2Modal && nc2Modal.classList.contains('open')) {
    closeCertModal();
  }
});

/* ---------- 9. Silent Pixel Cutout for Hero Portrait ---------- */
const profileImg = document.getElementById('profileImg');

function tryPixelCutout(imgEl) {
  const w = imgEl.naturalWidth;
  const h = imgEl.naturalHeight;
  if (!w || !h) return;

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(imgEl, 0, 0, w, h);

  let imageData;
  try {
    imageData = ctx.getImageData(0, 0, w, h);
  } catch (err) {
    return;
  }

  const data = imageData.data;
  const visited = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let qHead = 0;
  let qTail = 0;

  const isWhiteBg = (r, g, b) => {
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    return r > 205 && g > 205 && b > 205 && (max - min) < 36;
  };

  const enqueue = (x, y) => {
    if (x < 0 || y < 0 || x >= w || y >= h) return;
    const idx = y * w + x;
    if (visited[idx]) return;
    const p = idx * 4;
    if (isWhiteBg(data[p], data[p + 1], data[p + 2])) {
      visited[idx] = 1;
      queue[qTail++] = idx;
    }
  };

  for (let x = 0; x < w; x++) {
    enqueue(x, 0);
    enqueue(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    enqueue(0, y);
    enqueue(w - 1, y);
  }

  while (qHead < qTail) {
    const idx = queue[qHead++];
    const x = idx % w;
    const y = (idx - x) / w;

    data[idx * 4 + 3] = 0;

    enqueue(x + 1, y);
    enqueue(x - 1, y);
    enqueue(x, y + 1);
    enqueue(x, y - 1);
  }

  try {
    const transparentURL = canvas.toDataURL('image/png');
    imgEl.src = transparentURL;
    imgEl.classList.add('cutout-ready');
  } catch (err) {
    // Keep original
  }
}

if (profileImg) {
  if (profileImg.complete && profileImg.naturalWidth > 0) {
    tryPixelCutout(profileImg);
  } else {
    profileImg.addEventListener('load', () => tryPixelCutout(profileImg));
  }
}

/* ---------- 10. Contact form (FormSubmit.co + mailto fallback) ---------- */
const FORM_ENDPOINT = 'https://formsubmit.co/ajax/salinojack@gmail.com';
const CONTACT_EMAIL = 'salinojack@gmail.com';

const form      = document.getElementById('contactForm');
const formNote  = document.getElementById('formNote');
const submitBtn = document.getElementById('submitBtn');
const btnLabel  = submitBtn ? submitBtn.querySelector('.btn-label') : null;
const formUrl   = document.getElementById('formUrl');

// Automatically set current domain URL for FormSubmit
if (formUrl && window.location.protocol.startsWith('http')) {
  formUrl.value = window.location.href;
}

function setFormStatus(message, type = '') {
  if (!formNote) return;
  formNote.textContent = message;
  formNote.classList.remove('ok', 'error');
  if (type) formNote.classList.add(type);
}

function setLoading(isLoading) {
  if (!submitBtn) return;
  submitBtn.disabled = isLoading;
  submitBtn.classList.toggle('is-loading', isLoading);
  if (btnLabel) btnLabel.textContent = isLoading ? 'Sending…' : 'Send Message';
}

function openMailtoFallback(name, email, message) {
  const subject = `Portfolio Inquiry — ${name}`;
  const body =
    `Name: ${name}\n` +
    `Email: ${email}\n\n` +
    `Message:\n${message}`;

  window.location.href =
    `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Honeypot check (bots fill hidden fields)
    const honey = document.getElementById('_honey');
    if (honey && honey.value.trim() !== '') {
      return; // Silently ignore bots
    }

    const name    = document.getElementById('name').value.trim();
    const email   = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      setFormStatus('Please fill in all fields.', 'error');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setFormStatus('Please enter a valid email address.', 'error');
      return;
    }

    setLoading(true);
    setFormStatus('Sending your message…');

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: name,
          email: email,
          message: message,
          _replyto: email,
          _subject: `New Client Inquiry — ${name}`,
          _template: 'table',
          _captcha: 'false',
          _url: window.location.href
        })
      });

      const result = await response.json().catch(() => ({}));

      // FormSubmit returns success: true / "true" when delivered
      const isSuccess =
        response.ok &&
        (result.success === true || result.success === 'true');

      if (isSuccess) {
        setFormStatus("Message sent! I'll get back to you soon.", 'ok');
        form.reset();
      } else {
        // First-time activation or API issue
        const msg = (result.message || '').toLowerCase();
        if (msg.includes('activate') || msg.includes('confirm')) {
          setFormStatus(
            'Check your Gmail (salinojack@gmail.com) and click the FormSubmit activation link, then try again.',
            'error'
          );
        } else {
          openMailtoFallback(name, email, message);
          setFormStatus('Opening your email app as a fallback…', 'ok');
        }
      }
    } catch (err) {
      openMailtoFallback(name, email, message);
      setFormStatus('Opening your email app as a fallback…', 'ok');
    } finally {
      setLoading(false);
    }
  });
}

/* ---------- 11. Smooth anchor scrolling fallback ---------- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;

    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});