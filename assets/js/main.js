'use strict';

/* ============================================================
   GARTENMANTS – Main JavaScript
   ============================================================ */

// ── Navigation ─────────────────────────────────────────────
function initNav() {
  const nav       = document.querySelector('.nav');
  const hamburger = document.querySelector('.nav__hamburger');
  const mobile    = document.querySelector('.nav__mobile');
  if (!nav) return;

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });
  nav.classList.toggle('scrolled', window.scrollY > 20);

  if (!hamburger || !mobile) return;

  hamburger.addEventListener('click', () => {
    const open = mobile.classList.toggle('is-open');
    hamburger.classList.toggle('is-open', open);
    hamburger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  document.addEventListener('click', e => {
    if (!nav.contains(e.target)) {
      mobile.classList.remove('is-open');
      hamburger.classList.remove('is-open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
}

// ── Before / After Slider ──────────────────────────────────
function initBeforeAfter() {
  document.querySelectorAll('[data-ba]').forEach(slider => {
    const input  = slider.querySelector('.ba-input');
    const after  = slider.querySelector('.ba-after');
    const handle = slider.querySelector('.ba-handle');
    if (!input || !after || !handle) return;

    const set = v => {
      after.style.clipPath   = `polygon(${v}% 0,100% 0,100% 100%,${v}% 100%)`;
      handle.style.left      = `${v}%`;
    };

    input.addEventListener('input', () => set(input.value));
    set(50);
  });
}

// ── FAQ Accordion ──────────────────────────────────────────
function initFAQ() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach(item => {
    const btn = item.querySelector('.faq-question');
    if (!btn) return;
    btn.setAttribute('aria-expanded', 'false');

    btn.addEventListener('click', () => {
      const wasOpen = item.classList.contains('is-open');
      items.forEach(i => {
        i.classList.remove('is-open');
        i.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

// ── Form ───────────────────────────────────────────────────
function initForm() {
  const form    = document.querySelector('.contact-form');
  const success = document.querySelector('.form-success');
  if (!form) return;

  const lang = document.documentElement.lang || 'de';
  const t = lang === 'en' ? {
    required: 'This field is required.',
    email:    'Please enter a valid email address.',
    phone:    'Please enter a valid phone number.',
    minlen:   n => `Please enter at least ${n} characters.`,
    sending:  'Sending…',
    errMsg:   'An error occurred. Please try again or call us.',
  } : {
    required: 'Dieses Feld ist erforderlich.',
    email:    'Bitte eine gültige E-Mail-Adresse eingeben.',
    phone:    'Bitte eine gültige Telefonnummer eingeben.',
    minlen:   n => `Bitte mindestens ${n} Zeichen eingeben.`,
    sending:  'Wird gesendet …',
    errMsg:   'Fehler beim Senden. Bitte erneut versuchen oder anrufen.',
  };

  const rules = {
    required: v          => v.trim() !== '',
    email:    v          => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
    phone:    v          => v === '' || /^[\d\s+\-()/]{6,}$/.test(v),
    minlen:   (v, n)     => v.trim().length >= +n,
  };

  const clearErr = el => {
    el.classList.remove('error');
    el.closest('.form-group')?.querySelector('.form-error')?.classList.remove('visible');
  };

  const showErr = (el, msg) => {
    el.classList.add('error');
    const e = el.closest('.form-group')?.querySelector('.form-error');
    if (e) { e.textContent = msg; e.classList.add('visible'); }
  };

  const validate = el => {
    clearErr(el);
    for (const rule of (el.dataset.validate || '').split(',').filter(Boolean)) {
      const [name, ...args] = rule.trim().split(':');
      if (!rules[name]?.(el.value, ...args)) {
        const msg = name === 'minlen' ? t.minlen(args[0]) : t[name];
        showErr(el, msg || 'Ungültige Eingabe.');
        return false;
      }
    }
    return true;
  };

  form.querySelectorAll('.form-input,.form-select,.form-textarea').forEach(el => {
    el.addEventListener('blur',  () => validate(el));
    el.addEventListener('input', () => { if (el.classList.contains('error')) clearErr(el); });
  });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const fields = [...form.querySelectorAll('.form-input,.form-select,.form-textarea')];
    const ok = fields.every(f => validate(f));
    if (!ok) return;

    const btn  = form.querySelector('.form-submit');
    const orig = btn.textContent;
    btn.textContent = t.sending;
    btn.disabled    = true;

    try {
      const res = await fetch(form.action, {
        method:  'POST',
        body:    new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error();
      form.style.display = 'none';
      success?.classList.add('visible');
    } catch {
      btn.textContent = orig;
      btn.disabled    = false;
      alert(t.errMsg);
    }
  });
}

// ── File Upload ────────────────────────────────────────────
function initFileUpload() {
  document.querySelectorAll('.form-file-area').forEach(area => {
    const input   = area.querySelector('input[type="file"]');
    const textEl  = area.querySelector('.form-file-text');
    if (!input || !textEl) return;

    const defaultHtml = textEl.innerHTML;

    input.addEventListener('change', () => {
      const names = [...input.files].map(f => f.name).join(', ');
      textEl.textContent = names || '';
      if (!names) textEl.innerHTML = defaultHtml;
    });

    area.addEventListener('dragover',  e => { e.preventDefault(); area.style.borderColor = 'var(--green-400)'; });
    area.addEventListener('dragleave', ()  => { area.style.borderColor = ''; });
    area.addEventListener('drop',      e => {
      e.preventDefault();
      area.style.borderColor = '';
      input.files = e.dataTransfer.files;
      input.dispatchEvent(new Event('change'));
    });
  });
}

// ── Scroll Animations ──────────────────────────────────────
function initAnimations() {
  if (!window.IntersectionObserver) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
  document.querySelectorAll('[data-animate]').forEach(el => obs.observe(el));
}

// ── Gallery Lightbox ───────────────────────────────────────
function initGallery() {
  const items = document.querySelectorAll('.gallery-item[data-lightbox]');
  if (!items.length) return;

  const overlay = document.createElement('div');
  overlay.className = 'lightbox';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', document.documentElement.lang === 'en' ? 'Image view' : 'Bildansicht');
  overlay.innerHTML = `
    <button class="lightbox__close" aria-label="${document.documentElement.lang === 'en' ? 'Close' : 'Schließen'}">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
        <path d="M18 6 6 18M6 6l12 12"/>
      </svg>
    </button>
    <img class="lightbox__img" src="" alt="">`;
  document.body.appendChild(overlay);

  const img   = overlay.querySelector('.lightbox__img');
  const close = overlay.querySelector('.lightbox__close');

  const openLb = (src, alt) => {
    img.src = src; img.alt = alt;
    overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    close.focus();
  };

  const closeLb = () => {
    overlay.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  items.forEach(item => {
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');
    item.addEventListener('click', () => {
      const i = item.querySelector('img');
      openLb(i?.src || '', i?.alt || '');
    });
    item.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); item.click(); }
    });
  });

  close.addEventListener('click', closeLb);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeLb(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });
}

// ── Init ───────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initBeforeAfter();
  initFAQ();
  initForm();
  initFileUpload();
  initAnimations();
  initGallery();
});
