document.documentElement.classList.add('js');

// Intro screen: shown once per visit (flag set in <head>), ends by itself or on click / key press.
const introSplash = document.querySelector('#intro-splash');
if (!introSplash) document.documentElement.classList.remove('intro-playing', 'intro-leaving');
if (introSplash && document.documentElement.classList.contains('intro-playing')) {
  const root = document.documentElement;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let introDone = false;
  const endIntro = () => {
    if (introDone) return;
    introDone = true;
    try { sessionStorage.setItem('oc-intro-seen', '1'); } catch (_) { /* Storage may be unavailable. */ }
    root.classList.add('intro-leaving');
    root.classList.remove('intro-playing'); // lets the first screen start its own entrance
    setTimeout(() => {
      root.classList.remove('intro-leaving');
      introSplash.remove();
    }, reduced ? 50 : 1000);
  };
  // The intro stays until the visitor presses the "continue" button (click, Enter or Space).
  const introButton = introSplash.querySelector('.intro-skip');
  introButton.addEventListener('click', endIntro);
  setTimeout(() => introButton.focus({ preventScroll: true }), reduced ? 0 : 2200);
} else if (introSplash) {
  introSplash.remove();
}

// Lift the header with a soft shadow once the page is scrolled.
const header = document.querySelector('.header');
const updateHeaderShadow = () => header.classList.toggle('scrolled', window.scrollY > 8);
window.addEventListener('scroll', updateHeaderShadow, { passive: true });
updateHeaderShadow();

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');
const localize = (text) => window.siteI18n ? window.siteI18n.t(text) : text;

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', localize(isOpen ? 'Открыть меню' : 'Закрыть меню'));
  navigation.classList.toggle('open', !isOpen);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', localize('Открыть меню'));
    navigation.classList.remove('open');
    menuButton.focus();
  }
});

document.addEventListener('click', (event) => {
  if (!navigation.contains(event.target) && !menuButton.contains(event.target)) {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', localize('Открыть меню'));
  }
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', localize('Открыть меню'));
  });
});

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

// Hero video: a pause control, no autoplay for reduced-motion or data-saver visitors,
// and no playback while it is off screen.
const heroVideo = document.querySelector('.hero-video');
const videoToggle = document.querySelector('.video-toggle');
if (heroVideo && videoToggle) {
  const setPaused = (paused) => {
    videoToggle.setAttribute('aria-pressed', String(paused));
    videoToggle.setAttribute('aria-label', localize(paused ? 'Воспроизвести видео' : 'Остановить видео'));
  };
  let pausedByVisitor = false;
  const prefersStill = window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;
  if (prefersStill) {
    heroVideo.removeAttribute('autoplay');
    heroVideo.pause();
    pausedByVisitor = true;
  }
  setPaused(heroVideo.paused || pausedByVisitor);
  videoToggle.addEventListener('click', () => {
    pausedByVisitor = !heroVideo.paused;
    if (pausedByVisitor) heroVideo.pause(); else heroVideo.play().catch(() => {});
    setPaused(pausedByVisitor);
  });
  heroVideo.addEventListener('play', () => setPaused(false));
  heroVideo.addEventListener('pause', () => setPaused(true));
  document.addEventListener('site-language-change', () => setPaused(heroVideo.paused));
  new IntersectionObserver(([entry]) => {
    if (pausedByVisitor) return;
    if (entry.isIntersecting) heroVideo.play().catch(() => {}); else heroVideo.pause();
  }).observe(heroVideo);
}

const motionOK = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- Hero photo background ----------
// Cross-fades to the next photo every 6 s; each photo is downloaded just before its turn.
// Stays on the first photo for reduced-motion visitors and pauses while the tab is hidden.
const heroSlides = [...document.querySelectorAll('.hero-slide')];
if (heroSlides.length > 1 && motionOK) {
  const load = (slide) => {
    if (slide.dataset.src) {
      slide.srcset = slide.dataset.srcset;
      slide.src = slide.dataset.src;
      delete slide.dataset.src;
      delete slide.dataset.srcset;
    }
  };
  let current = 0;
  // Progress bars under the hero: earlier photos full, the current one filling.
  const bars = [...document.querySelectorAll('.hero-progress span')];
  const markBars = (index) => bars.forEach((bar, i) => {
    bar.classList.toggle('is-done', i < index);
    bar.classList.remove('is-active');
    if (i === index) { void bar.offsetWidth; bar.classList.add('is-active'); } // restart the fill
  });
  markBars(0);
  const observer = new MutationObserver(() => {
    const index = heroSlides.findIndex((slide) => slide.classList.contains('is-active'));
    if (index >= 0) markBars(index);
  });
  heroSlides.forEach((slide) => observer.observe(slide, { attributes: true, attributeFilter: ['class'] }));
  load(heroSlides[1]);
  setInterval(() => {
    if (document.hidden) return;
    const next = (current + 1) % heroSlides.length;
    const show = () => {
      heroSlides[current].classList.remove('is-active');
      heroSlides[next].classList.add('is-active');
      current = next;
      load(heroSlides[(next + 1) % heroSlides.length]);
    };
    if (heroSlides[next].complete) show(); else heroSlides[next].addEventListener('load', show, { once: true });
  }, 6000);
}

// Hero parallax: as the page scrolls past the first screen, the text drifts down and fades
// while the photos move a little slower. One CSS variable, updated once per frame.
const heroForParallax = document.querySelector('.hero');
if (heroForParallax && motionOK) {
  let parallaxQueued = false;
  const updateParallax = () => {
    parallaxQueued = false;
    const progress = Math.min(1, Math.max(0, window.scrollY / heroForParallax.offsetHeight));
    heroForParallax.style.setProperty('--hero-scroll', progress.toFixed(3));
  };
  window.addEventListener('scroll', () => {
    if (!parallaxQueued) { parallaxQueued = true; requestAnimationFrame(updateParallax); }
  }, { passive: true });
  updateParallax();
}

// ---------- Service carousel ----------
// Native horizontal scrolling (so touch swipe, trackpads and keyboards just work) plus:
// cloned sets on both sides for a seamless loop, autoplay that pauses on hover/focus/touch,
// prev/next buttons, dots with a counter, arrow keys and mouse dragging.
function initCarousel(root) {
  const viewport = root.querySelector('.carousel-viewport');
  const track = root.querySelector('.carousel-track');
  const originals = [...track.children];
  const count = originals.length;
  const dots = [...root.querySelectorAll('.carousel-dot')];
  const counter = root.querySelector('.carousel-count strong');
  if (!viewport || count < 2) return;

  // Two cloned sets before and after the real cards; clones are hidden from assistive tech and the tab order.
  const SETS_EACH_SIDE = 2;
  const makeClones = () => originals.map((card) => {
    const clone = card.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    clone.setAttribute('tabindex', '-1');
    clone.classList.add('is-clone');
    clone.querySelectorAll('a, button').forEach((control) => control.setAttribute('tabindex', '-1'));
    return clone;
  });
  for (let k = 0; k < SETS_EACH_SIDE; k += 1) {
    track.prepend(...makeClones());
    track.append(...makeClones());
  }
  // Clones copy the cards once; refresh their text when the language changes (they sit in original order).
  document.addEventListener('site-language-change', () => {
    [...track.querySelectorAll('.is-clone')].forEach((clone, i) => {
      clone.innerHTML = originals[i % count].innerHTML;
      clone.querySelectorAll('a, button').forEach((control) => control.setAttribute('tabindex', '-1'));
    });
  });

  const gap = () => parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 0;
  const step = () => originals[0].getBoundingClientRect().width + gap();
  const setWidth = () => step() * count;
  const homeStart = () => originals[0].offsetLeft - track.firstElementChild.offsetLeft;

  const jumpTo = (left) => {
    viewport.style.scrollSnapType = 'none';
    viewport.scrollLeft = left;
    requestAnimationFrame(() => { viewport.style.scrollSnapType = ''; });
  };
  // Keep the visible position inside the real set so the loop never reaches an edge.
  const normalise = () => {
    const width = setWidth();
    const offset = viewport.scrollLeft - homeStart();
    if (offset < -width / 2) jumpTo(viewport.scrollLeft + width);
    else if (offset > width * 1.5) jumpTo(viewport.scrollLeft - width);
  };
  const currentIndex = () => {
    const offset = viewport.scrollLeft - homeStart();
    return ((Math.round(offset / step()) % count) + count) % count;
  };
  const updateIndicator = () => {
    const index = currentIndex();
    dots.forEach((dot, i) => dot.setAttribute('aria-current', String(i === index)));
    if (counter) counter.textContent = String(index + 1).padStart(2, '0');
  };

  const smooth = motionOK ? 'smooth' : 'auto';
  const go = (direction) => viewport.scrollBy({ left: direction * step(), behavior: smooth });
  const goToIndex = (index) => {
    const delta = index - currentIndex();
    viewport.scrollBy({ left: delta * step(), behavior: smooth });
  };

  // Start on the first real card.
  jumpTo(homeStart());
  updateIndicator();
  window.addEventListener('resize', () => { jumpTo(homeStart() + currentIndex() * step()); });

  let settleTimer;
  viewport.addEventListener('scroll', () => {
    updateIndicator();
    clearTimeout(settleTimer);
    settleTimer = setTimeout(normalise, 140);
  }, { passive: true });

  root.querySelectorAll('.carousel-btn').forEach((button) => {
    button.addEventListener('click', () => { go(Number(button.dataset.dir)); pauseFor(6000); });
  });
  dots.forEach((dot, i) => dot.addEventListener('click', () => { goToIndex(i); pauseFor(6000); }));
  viewport.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') { event.preventDefault(); go(1); pauseFor(6000); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); go(-1); pauseFor(6000); }
  });

  // Mouse drag (touch uses native swipe).
  let drag = null;
  viewport.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    drag = { x: event.clientX, left: viewport.scrollLeft, moved: false };
  });
  window.addEventListener('pointermove', (event) => {
    if (!drag) return;
    const dx = event.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) > 6) { drag.moved = true; viewport.classList.add('is-dragging'); }
    if (drag.moved) viewport.scrollLeft = drag.left - dx;
  });
  window.addEventListener('pointerup', () => {
    if (!drag) return;
    const moved = drag.moved;
    drag = null;
    viewport.classList.remove('is-dragging');
    if (moved) {
      // Let snapping settle, and swallow the click that ends a drag.
      viewport.addEventListener('click', (event) => event.preventDefault(), { capture: true, once: true });
      pauseFor(6000);
    }
  });

  // Autoplay: one card every 4 s; paused on hover, focus, touch or a hidden tab; off for reduced motion.
  let pausedUntil = 0;
  let hovering = false;
  const pauseFor = (ms) => { pausedUntil = Date.now() + ms; };
  root.addEventListener('pointerenter', () => { hovering = true; });
  root.addEventListener('pointerleave', () => { hovering = false; });
  viewport.addEventListener('touchstart', () => pauseFor(8000), { passive: true });
  if (motionOK) {
    setInterval(() => {
      if (hovering || document.hidden || Date.now() < pausedUntil || root.contains(document.activeElement)) return;
      const box = root.getBoundingClientRect();
      if (box.bottom < 0 || box.top > window.innerHeight) return;
      go(1);
    }, 4000);
  }
}
document.querySelectorAll('[data-carousel]').forEach(initCarousel);

// Floating "message us" button: opens a small menu with WhatsApp, Telegram and Instagram.
const contactFab = document.querySelector('.contact-fab');
if (contactFab) {
  const fabToggle = contactFab.querySelector('.fab-toggle');
  const fabMenu = contactFab.querySelector('.fab-menu');
  const setFabOpen = (open) => {
    contactFab.classList.toggle('open', open);
    fabToggle.setAttribute('aria-expanded', String(open));
    fabMenu.hidden = !open;
  };
  fabToggle.addEventListener('click', () => {
    const open = fabToggle.getAttribute('aria-expanded') !== 'true';
    setFabOpen(open);
    if (open) fabMenu.querySelector('a')?.focus({ preventScroll: true });
  });
  document.addEventListener('click', (event) => {
    if (!contactFab.contains(event.target)) setFabOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && fabToggle.getAttribute('aria-expanded') === 'true') {
      setFabOpen(false);
      fabToggle.focus();
    }
  });
}

// Cards in a group appear one after another; the delay is cleared afterwards so hover stays instant.
document.querySelectorAll('.service-grid, .benefit-grid, .offer-grid, .steps, .case-list, .principles-row').forEach((group) => {
  [...group.children].filter((child) => child.classList.contains('reveal')).forEach((child, index) => {
    child.style.setProperty('--i', index);
    child.addEventListener('transitionend', () => child.style.removeProperty('--i'), { once: true });
  });
});

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

// Draw the accent line across the process steps once they are on screen.
const steps = document.querySelector('.steps');
if (steps) {
  new IntersectionObserver((entries, observer) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      steps.classList.add('drawn');
      observer.disconnect();
    }
  }, { threshold: 0.25 }).observe(steps);
}

// Highlight the menu item of the section under the upper third of the screen; sections that have
// no menu item (formats, banner) highlight nothing, and the page bottom belongs to Contacts.
const navLinks = [...navigation.querySelectorAll('a[href^="#"]')];
const navSections = [...document.querySelectorAll('main > section')];
let navTicking = false;
const updateActiveLink = () => {
  navTicking = false;
  const probe = window.innerHeight * 0.35;
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  const current = atBottom ? navSections[navSections.length - 1]
    : navSections.find((section) => { const box = section.getBoundingClientRect(); return box.top <= probe && box.bottom > probe; });
  const id = current && current.id ? `#${current.id}` : '';
  navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === id));
};
window.addEventListener('scroll', () => { if (!navTicking) { navTicking = true; requestAnimationFrame(updateActiveLink); } }, { passive: true });
updateActiveLink();
const yearNode = document.querySelector('#year');
if (yearNode) yearNode.textContent = new Date().getFullYear();

const serviceSelect = document.querySelector('#contact-form select[name="service"]');
document.querySelectorAll('[data-service]').forEach((link) => {
  link.addEventListener('click', () => {
    if (serviceSelect) serviceSelect.value = link.dataset.service;
  });
});
// Service pages link to the form as index.html?service=<slug>#contact: pre-select that service.
const requestedService = new URLSearchParams(location.search).get('service');
if (serviceSelect && requestedService && [...serviceSelect.options].some((option) => option.value === requestedService)) {
  serviceSelect.value = requestedService;
}

// WhatsApp links open a chat with a ready greeting in the visitor's language.
const WHATSAPP_GREETING = 'Здравствуйте! Хочу получить консультацию GYG ACADEMY.';
let whatsappNumber = '77075885577';

function updateWhatsappLinks() {
  document.querySelectorAll('[data-whatsapp-link]').forEach((link) => {
    // Tariff buttons send "I would like to discuss the plan: <name>"; everything else the greeting.
    const message = link.dataset.waText
      ? `${localize(link.dataset.waText)} ${localize(link.dataset.waTopic || '')}`.trim()
      : localize(WHATSAPP_GREETING);
    link.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  });
}

function applyWhatsappNumber(value) {
  const digits = String(value || '').replace(/\D/g, '');
  if (!/^7\d{10}$/.test(digits)) return;
  whatsappNumber = digits;
  const phone = document.querySelector('#contact-phone');
  if (phone?.firstChild) {
    phone.firstChild.nodeValue = `+7 (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7, 9)}-${digits.slice(9)}`;
  }
  updateWhatsappLinks();
}

applyWhatsappNumber(window.GYG_ACADEMY_WHATSAPP);
document.addEventListener('site-language-change', updateWhatsappLinks);

// The admin API exists only on Cloudflare Pages; static hosts (GitHub Pages) skip it.
const hasSiteApi = !location.hostname.endsWith('github.io') && location.protocol !== 'file:';

(hasSiteApi ? fetch('/api/site-content') : Promise.resolve(null))
  .then((response) => response?.ok ? response.json() : null)
  .then((content) => {
    if (!content) return;
    const heroLead = document.querySelector('.hero-lead');
    if (heroLead && typeof content.heroLead === 'string') {
      const textNode = heroLead.firstChild;
      if (window.siteI18n && textNode?.nodeType === Node.TEXT_NODE) {
        window.siteI18n.refreshNode(textNode, content.heroLead);
        window.siteI18n.apply(window.siteI18n.current());
      } else {
        heroLead.textContent = content.heroLead;
      }
    }
    if (content.whatsappNumber) applyWhatsappNumber(content.whatsappNumber);
  })
  .catch(() => {});

const form = document.querySelector('#contact-form');
if (form) initContactForm(form);

function initContactForm(form) {
const phoneInput = form.elements.phone;
const formStatus = form.querySelector('.form-status');
const callbackCheckbox = form.elements.callback_request;
const callbackTimeWrap = document.querySelector('#callback-time-wrap');

document.addEventListener('site-language-change', () => {
  if (phoneInput.validity.customError) phoneInput.setCustomValidity(localize('Укажите корректный номер телефона.'));
});

function setFormStatus(message, stateClass) {
  formStatus.dataset.sourceMessage = message;
  formStatus.textContent = localize(message);
  formStatus.classList.remove('success', 'error');
  if (stateClass) formStatus.classList.add(stateClass);
}

function updateCallbackFields() {
  callbackTimeWrap.hidden = !callbackCheckbox.checked;
}

callbackCheckbox.addEventListener('change', updateCallbackFields);
updateCallbackFields();

// Tidy Kazakhstan numbers to +7 (XXX) XXX-XX-XX when the visitor leaves the field.
phoneInput.addEventListener('blur', () => {
  let digits = phoneInput.value.replace(/\D/g, '');
  if (digits.length === 10) digits = `7${digits}`;
  if (digits.length === 11 && /^[78]/.test(digits)) {
    digits = `7${digits.slice(1)}`;
    phoneInput.value = `+7 (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7, 9)}-${digits.slice(9)}`;
  }
});

phoneInput.addEventListener('input', () => {
  phoneInput.setCustomValidity('');
  delete formStatus.dataset.sourceMessage;
  formStatus.textContent = '';
  formStatus.classList.remove('success', 'error');
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const digits = phoneInput.value.replace(/\D/g, '');
  if (digits.length < 10) {
    phoneInput.setCustomValidity(localize('Укажите корректный номер телефона.'));
    phoneInput.reportValidity();
    return;
  }

  const endpoint = window.OPEN_CONSULTING_FORM_ENDPOINT;
  if (!endpoint || !/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(endpoint)) {
    setFormStatus('Форма пока не подключена. Добавьте endpoint Formspree в form-config.js.', 'error');
    return;
  }

  const submitButton = form.querySelector('[type="submit"]');
  submitButton.disabled = true;
  setFormStatus('Отправляем заявку…');

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(form)
    });
    const result = await response.json();
    if (!response.ok) {
      const validationError = result.errors?.map((item) => item.message).join(' ');
      throw new Error(validationError || 'Сервис не принял заявку. Проверьте форму и попробуйте ещё раз.');
    }

    form.reset();
    updateCallbackFields();
    setFormStatus('Спасибо! Заявка отправлена. Мы свяжемся с вами.', 'success');
  } catch (error) {
    setFormStatus(error.message || 'Не удалось отправить заявку. Проверьте подключение к интернету и повторите попытку.', 'error');
  } finally {
    submitButton.disabled = false;
  }
});
}

// "Наверх" and the logo: always scroll to the very top (the sticky header is never a useful anchor).
document.querySelectorAll('a[href="#top"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'auto' }); // jump, no scrolling animation
    if (location.hash) history.replaceState(history.state, '', location.pathname + location.search);
  });
});

// Contacts: switch between the two offices (tabs with arrow-key support).
const officeTabs = [...document.querySelectorAll('.office-tab')];
const selectOffice = (tab) => {
  officeTabs.forEach((item) => {
    const active = item === tab;
    item.setAttribute('aria-selected', String(active));
    item.tabIndex = active ? 0 : -1;
    document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
  });
};
officeTabs.forEach((tab, i) => {
  tab.addEventListener('click', () => selectOffice(tab));
  tab.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const next = officeTabs[(i + (event.key === 'ArrowRight' ? 1 : -1) + officeTabs.length) % officeTabs.length];
    selectOffice(next);
    next.focus();
  });
});

// Header: when the menu links do not fit on one line (long Kazakh labels, mid-size screens),
// fold them into the ☰ button instead of letting them wrap or overlap.
const navWrap = document.querySelector('.nav-wrap');
const fitNavigation = () => {
  if (!navWrap) return;
  header.classList.remove('nav-compact');
  if (getComputedStyle(menuButton).display !== 'none') return; // phone layout already uses the button
  const gap = parseFloat(getComputedStyle(navWrap).columnGap) || 0;
  const items = [...navWrap.children].filter((item) => item.offsetWidth);
  const needed = items.reduce((sum, item) => sum + item.scrollWidth, 0) + gap * (items.length - 1);
  const compact = needed > navWrap.clientWidth;
  header.classList.toggle('nav-compact', compact);
  if (!compact) {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }
};
fitNavigation();
window.addEventListener('resize', fitNavigation);
document.addEventListener('site-language-change', fitNavigation);
if (document.fonts) document.fonts.ready.then(fitNavigation);

// Links to the privacy policy open it in the language the visitor is reading.
const setPrivacyLinks = (language) => document.querySelectorAll('a[href*="privacy.html"]').forEach((link) => {
  const base = link.getAttribute('href').split('?')[0];
  link.setAttribute('href', language === 'ru' ? base : `${base}?lang=${language}`);
});
document.addEventListener('site-language-change', ({ detail }) => setPrivacyLinks(detail.language));
setPrivacyLinks(document.documentElement.lang || 'ru'); // the first language was applied before this script ran

// Typography: a dash never starts a new line — the space before " — " becomes a non-breaking space
// (in every language, after each translation pass). Words are not changed.
const keepDashWithWord = () => {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (node.parentElement.closest('script, style')) continue;
    if (/ [—–]/.test(node.nodeValue)) node.nodeValue = node.nodeValue.replace(/ ([—–])/g, ' $1');
  }
};
document.addEventListener('site-language-change', keepDashWithWord);
keepDashWithWord();

// Unslop pass: section labels in sentence case, one spelling of the company name ("GYG Academy", as in the logo),
// and arrows only on links that leave the page (WhatsApp, 2ГИС). Runs after every translation pass.
(() => {
  const LABELS = '.section-label span, .eyebrow, .offer-card > span, .contact-row-text small, .office-address small, .office-tab small, .footer-title, .tile-text small, .office-body small';
  const KEEP = [[/gyg academy/gi, 'GYG Academy'], [/\bfaq\b/gi, 'FAQ'], [/whatsapp/gi, 'WhatsApp'], [/2гис/gi, '2ГИС'], [/2gis/gi, '2GIS']];
  const sentence = (text) => {
    let t = text.toLocaleLowerCase();
    KEEP.forEach(([re, word]) => { t = t.replace(re, word); });
    return t.replace(/^(\s*\P{L}*)(\p{L})/u, (m, pre, ch) => pre + ch.toLocaleUpperCase());
  };
  const fixLabels = () => document.querySelectorAll(LABELS).forEach((el) => {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) if (n.nodeValue.trim()) n.nodeValue = sentence(n.nodeValue);
  });
  const brandCase = () => {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) if (/GYG ACADEMY/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/GYG ACADEMY/g, 'GYG Academy');
  };
  const trimArrows = () => document.querySelectorAll('a span').forEach((span) => {
    if (!/^[↗→↓]$/.test(span.textContent.trim())) return;
    const link = span.closest('a');
    span.style.display = (link.hasAttribute('data-whatsapp-link') || link.target === '_blank') ? '' : 'none';
  });
  const run = () => { fixLabels(); brandCase(); trimArrows(); };
  document.addEventListener('site-language-change', () => setTimeout(run, 0));
  run();
})();

// Contacts: pick an office — its address (left) and its map (right) switch together.
(() => {
  const tabs = [...document.querySelectorAll('.cx-tab')];
  const show = (index) => {
    tabs.forEach((tab) => tab.setAttribute('aria-pressed', String(tab.dataset.office === index)));
    document.querySelectorAll('[data-office-panel]').forEach((panel) => { panel.hidden = panel.dataset.officePanel !== index; });
  };
  tabs.forEach((tab) => tab.addEventListener('click', () => show(tab.dataset.office)));
})();
