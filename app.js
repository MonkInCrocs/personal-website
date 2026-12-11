const PROJECTS = {
  'marathi-audio': {
    badge: 'IEEE Xplore · Dec 19, 2024',
    title: 'Classification of Human and Synthesized Audio in Marathi Speech using Melspectrogram Analysis and Convolutional Neural Network (CNN) Model',
    tech: '2024 International Conference on Communication, Computing, Smart Materials and Devices (ICCCSMD) · DOI: 10.1109/ICCCSMD63546.2024.11015131',
    url: 'https://ieeexplore.ieee.org/document/11015131/',
    points: [
      'Co-authored with Riyaz Mullaji and S. Madachane; addresses speech processing and audio forensics for regional Marathi speech.',
      'Converts audio signals into time-frequency Mel-spectrograms and uses a custom CNN model to distinguish natural human speech from synthesized AI audio (99.68% accuracy across 28,000+ samples).'
    ]
  },
  'deepfake-video': {
    badge: 'Springer Nature · LNEE (pp. 315–330)',
    title: 'A Multimodal Approach to Deepfake Detection with Audio Sentiment and Facial Emotion Recognition',
    tech: 'Book: Security, Privacy and Data Analytics (Lecture Notes in Electrical Engineering) · DOI: 10.1007/978-981-96-8283-6_21',
    url: 'https://link.springer.com/chapter/10.1007/978-981-96-8283-6_21',
    points: [
      'Published in Security, Privacy and Data Analytics (Select Proceedings of ICSPDA), Springer Nature Singapore.',
      'Combines spatial facial emotion tracking (OpenCV, Facial Action Coding) with natural language audio sentiment alignment (BERT) to detect audiovisual tampering across frame sequences.'
    ]
  },
  'vret-engine': {
    badge: 'IGI Global · Feb 2024 (pp. 188–220)',
    title: 'Hydrophobia: An Intense Fear of Water',
    tech: 'IGI Global Book Chapter · Virtual Reality Exposure Therapy (VRET) · Unity, C#, Blender',
    url: 'https://www.igi-global.com/gateway/chapter/339320',
    points: [
      'Co-authored with Varsha Santosh Patil, Rajiv Jitendra Patkar, Ayush Ajit Mokal, Kunalraj Kusendra Singh, and Rina K. Bora (SIES GST & Datta Meghe College of Engineering).',
      'Explores psychological and physiological aspects of hydrophobia and details a graded-exposure Virtual Reality Exposure Therapy (VRET) simulation engine for safe, controlled clinical treatment.'
    ]
  }
};

// Navigation Drawer
const menuTrigger = document.getElementById('menuTrigger');
const navDrawer = document.getElementById('navDrawer');
const navClose = document.getElementById('navClose');
const navLinks = document.querySelectorAll('.nav-link');

function toggleNav(open) {
  navDrawer.classList.toggle('is-open', open);
  navDrawer.setAttribute('aria-hidden', String(!open));
  menuTrigger.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
}

menuTrigger?.addEventListener('click', () => toggleNav(true));
navClose?.addEventListener('click', () => toggleNav(false));
navLinks.forEach((link) => {
  link.addEventListener('click', () => toggleNav(false));
});

// Modals
const projectModal = document.getElementById('projectModal');
const contactModal = document.getElementById('contactModal');
const modalBadge = document.getElementById('modalBadge');
const modalTitle = document.getElementById('modalTitle');
const modalTech = document.getElementById('modalTech');
const modalPoints = document.getElementById('modalPoints');
const modalLink = document.getElementById('modalLink');

function openModal(modal) {
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeAllModals() {
  [projectModal, contactModal].forEach((modal) => {
    modal?.classList.remove('is-open');
    modal?.setAttribute('aria-hidden', 'true');
  });
  if (!navDrawer.classList.contains('is-open')) {
    document.body.style.overflow = '';
  }
}

function showDetailModal({ badge, title, tech, points, url, urlLabel }) {
  modalBadge.textContent = badge || 'Details';
  modalTitle.textContent = title || '';
  modalTech.textContent = tech || '';
  modalPoints.replaceChildren(
    ...(points || []).map((pt) => {
      const li = document.createElement('li');
      li.textContent = pt;
      return li;
    })
  );
  if (modalLink) {
    modalLink.href = url || 'https://github.com/MonkInCrocs';
    modalLink.textContent = urlLabel || 'Read publication ↗';
  }
  openModal(projectModal);
}

document.querySelectorAll('[data-project]').forEach((card) => {
  card.addEventListener('click', () => {
    const key = card.getAttribute('data-project');
    const data = PROJECTS[key];
    if (!data) return;
    showDetailModal({ ...data, points: data.points, urlLabel: 'Read publication ↗' });
  });
});

async function loadProjectsFromJson() {
  try {
    const res = await fetch('projects.json');
    if (!res.ok) return;
    const items = await res.json();
    if (!Array.isArray(items)) return;

    items.forEach((item) => {
      const tile = document.querySelector(`.mosaic-wall .${item.slot}`);
      if (!tile) return;

      const numEl = tile.querySelector('.mosaic-num');
      const tagEl = tile.querySelector('.mosaic-tag');
      const titleEl = tile.querySelector('.mosaic-title');
      const subEl = tile.querySelector('small');

      if (numEl && item.number) numEl.textContent = item.number;
      if (tagEl && item.tag) tagEl.textContent = item.tag;
      if (titleEl && item.title) titleEl.textContent = item.title;
      if (subEl && item.tech) subEl.textContent = item.tech;

      if (item.image) {
        let bg = tile.querySelector('.mosaic-bg-img');
        if (!bg) {
          bg = document.createElement('img');
          bg.className = 'mosaic-bg-img';
          bg.loading = 'lazy';
          tile.prepend(bg);
        }
        bg.src = item.image;
        bg.alt = item.title || 'Project preview';
        tile.classList.add('has-image');
      }

      if (!item.directLink) {
        tile.addEventListener('click', () => {
          showDetailModal({
            badge: item.tag || 'Project',
            title: item.title,
            tech: item.tech,
            points: item.highlights,
            url: item.url,
            urlLabel: item.urlLabel || 'View project ↗'
          });
        });
      } else if (tile.tagName === 'A' && item.url) {
        tile.href = item.url;
      }
    });
  } catch {
    // Graceful fallback to static HTML placeholders if opened via file://
  }
}

loadProjectsFromJson();

document.querySelectorAll('[data-open-contact]').forEach((btn) => {
  btn.addEventListener('click', () => openModal(contactModal));
});

document.querySelectorAll('[data-close-modal]').forEach((btn) => {
  btn.addEventListener('click', closeAllModals);
});

[projectModal, contactModal].forEach((backdrop) => {
  backdrop?.addEventListener('click', (e) => {
    if (e.target === backdrop) closeAllModals();
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    toggleNav(false);
    closeAllModals();
  }
});

// Contact form handling via Web3Forms
const WEB3FORMS_ACCESS_KEY = '2a461798-0a17-41a5-8fcb-3186fd69dfe2';
const contactForm = document.getElementById('contactForm');
const contactSubmitBtn = document.getElementById('contactSubmitBtn');
const formStatus = document.getElementById('formStatus');

contactForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = new FormData(contactForm);
  if (data.get('botcheck')) return;

  const name = String(data.get('name') || '').trim();
  const email = String(data.get('email') || '').trim();
  const message = String(data.get('message') || '').trim();

  if (contactSubmitBtn) {
    contactSubmitBtn.disabled = true;
    contactSubmitBtn.textContent = 'Sending…';
  }
  formStatus.textContent = '';

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: `Portfolio Inquiry from ${name}`,
        from_name: name,
        name,
        email,
        message
      })
    });

    const result = await response.json();
    if (response.ok && result.success) {
      formStatus.textContent = 'Message sent! Atharv will get back to you soon.';
      contactForm.reset();
    } else {
      formStatus.textContent = result.message || 'Could not send message. Please try emailing directly.';
    }
  } catch {
    formStatus.textContent = 'Network error. Please use "Or email directly ↗" instead.';
  } finally {
    if (contactSubmitBtn) {
      contactSubmitBtn.disabled = false;
      contactSubmitBtn.textContent = 'Send message';
    }
  }
});

// Memories Slideshow Gallery (auto-loads valid .png files from assets/slideshow/)
const memoriesTrack = document.getElementById('memoriesTrack');
const memoriesViewport = document.getElementById('memoriesViewport');
const memoriesPrev = document.getElementById('memoriesPrev');
const memoriesNext = document.getElementById('memoriesNext');
const memoriesCounter = document.getElementById('memoriesCounter');
const memoriesDots = document.getElementById('memoriesDots');

if (memoriesTrack) {
  let totalSlides = memoriesTrack.children.length;
  let currentSlide = 0;
  let autoTimer = null;

  function goToSlide(index) {
    if (totalSlides <= 0) return;
    currentSlide = (index + totalSlides) % totalSlides;
    memoriesTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    if (memoriesCounter) {
      memoriesCounter.textContent = `${String(currentSlide + 1).padStart(2, '0')} / ${String(totalSlides).padStart(2, '0')}`;
    }
    memoriesDots?.querySelectorAll('.memory-dot').forEach((dot, i) => {
      dot.classList.toggle('is-active', i === currentSlide);
    });
  }

  function startAutoSlide() {
    stopAutoSlide();
    if (totalSlides > 1) {
      autoTimer = window.setInterval(() => goToSlide(currentSlide + 1), 5000);
    }
  }

  function stopAutoSlide() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  function renderDots() {
    if (!memoriesDots) return;
    if (totalSlides <= 1) {
      memoriesDots.innerHTML = '';
      return;
    }
    memoriesDots.innerHTML = Array.from({ length: totalSlides }, (_, i) =>
      `<button type="button" class="memory-dot${i === currentSlide ? ' is-active' : ''}" data-slide="${i}" aria-label="Go to slide ${i + 1}"></button>`
    ).join('');

    memoriesDots.querySelectorAll('.memory-dot').forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = Number(dot.getAttribute('data-slide') || 0);
        goToSlide(idx);
        startAutoSlide();
      });
    });
  }

  function validatePng(url) {
    return new Promise((resolve) => {
      const probe = new Image();
      probe.onload = () => resolve(probe.naturalWidth > 0 ? url : null);
      probe.onerror = () => resolve(null);
      probe.src = url;
    });
  }

  async function loadSlideshowPngs() {
    let candidates = Array.isArray(window.SLIDESHOW_IMAGES)
      ? window.SLIDESHOW_IMAGES.filter((src) => /\.png$/i.test(src))
      : [];

    if (window.location.protocol !== 'file:') {
      try {
        const res = await fetch('assets/slideshow/');
        if (res.ok) {
          const html = await res.text();
          const doc = new DOMParser().parseFromString(html, 'text/html');
          const discovered = Array.from(doc.querySelectorAll('a'))
            .map((a) => a.getAttribute('href') || '')
            .filter((href) => /\.png$/i.test(href) && !href.startsWith('?'))
            .map((href) => {
              const clean = href.replace(/^\/+/, '');
              return clean.startsWith('assets/') ? clean : `assets/slideshow/${clean}`;
            });
          if (discovered.length) {
            candidates = Array.from(new Set([...discovered, ...candidates]));
          }
        }
      } catch {
        // Directory listing unavailable; fall back to slides.js list
      }
    }

    if (!candidates.length) {
      goToSlide(0);
      renderDots();
      return;
    }

    const verified = [];
    for (const src of candidates) {
      const validSrc = await validatePng(src);
      if (!validSrc) continue;
      verified.push(validSrc);

      if (verified.length === 1) {
        memoriesTrack.innerHTML = '';
      }

      const slide = document.createElement('figure');
      slide.className = 'memory-slide';
      const img = document.createElement('img');
      img.src = validSrc;
      img.alt = `Memory ${verified.length}`;
      slide.appendChild(img);
      memoriesTrack.appendChild(slide);

      totalSlides = verified.length;
      if (verified.length === 1) {
        goToSlide(0);
      } else if (memoriesCounter) {
        memoriesCounter.textContent = `${String(currentSlide + 1).padStart(2, '0')} / ${String(totalSlides).padStart(2, '0')}`;
      }
      renderDots();
    }

    if (!verified.length) {
      goToSlide(0);
      renderDots();
      return;
    }

    startAutoSlide();
  }

  memoriesPrev?.addEventListener('click', () => {
    goToSlide(currentSlide - 1);
    startAutoSlide();
  });

  memoriesNext?.addEventListener('click', () => {
    goToSlide(currentSlide + 1);
    startAutoSlide();
  });

  // Touch swipe support
  let touchStartX = 0;
  memoriesViewport?.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
    stopAutoSlide();
  }, { passive: true });

  memoriesViewport?.addEventListener('touchend', (e) => {
    const delta = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 40) {
      goToSlide(delta < 0 ? currentSlide + 1 : currentSlide - 1);
    }
    startAutoSlide();
  }, { passive: true });

  memoriesViewport?.addEventListener('mouseenter', stopAutoSlide);
  memoriesViewport?.addEventListener('mouseleave', startAutoSlide);

  loadSlideshowPngs();
}

const pageViewCount = document.getElementById('pageViewCount');
if (pageViewCount) {
  if (typeof window.Counter !== 'function') {
    pageViewCount.textContent = 'Unavailable';
    console.error('CounterAPI failed to load; page views are unavailable.');
  } else {
    const pageViewCounter = new window.Counter({
      workspace: 'atharv-choughules-team-6508'
    });

    pageViewCounter.up('page-views')
      .then((result) => {
        if (typeof result.value !== 'number' || !Number.isFinite(result.value)) {
          throw new TypeError('CounterAPI returned an invalid page-view count.');
        }
        pageViewCount.textContent = new Intl.NumberFormat().format(result.value);
      })
      .catch((error) => {
        pageViewCount.textContent = 'Unavailable';
        console.error('Failed to update the CounterAPI page-view count:', error);
      });
  }
}
