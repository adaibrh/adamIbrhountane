/* ========================================
   PORTFOLIO - SCRIPTS PRINCIPAUX
======================================== */

document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('dom-ready');
  
  // ----- Menu mobile -----
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      navToggle.classList.toggle('active');
    });
    
    // Fermer le menu au clic sur un lien
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        navToggle.classList.remove('active');
      });
    });
  }
  
  // ----- Animation au scroll -----
  const elementsToReveal = document.querySelectorAll(
    '.section-header, .card, .sport-layout, .exercise-card, .game-card, .book-card, .process-item, .project-cover, .interest-clean-item, .game-text-item, .contact-info-block, .contact-link, .skill-topic-tab, .skill-topic-page, .skill-example-card'
  );

  elementsToReveal.forEach((element, index) => {
    element.classList.add('reveal');
    element.style.transitionDelay = `${Math.min((index % 8) * 45, 220)}ms`;
  });

  const animatedElements = document.querySelectorAll('.animate-on-scroll, .reveal');

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          window.setTimeout(() => {
            entry.target.style.transitionDelay = '';
          }, 800);
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -60px 0px'
    });

    animatedElements.forEach(el => observer.observe(el));

    // Sécurité : si un bloc n'a pas été révélé (onglet en arrière-plan, script lent…),
    // on l'affiche quand même au bout de 2,5 s pour ne jamais laisser une page vide.
    window.setTimeout(() => {
      animatedElements.forEach(el => el.classList.add('visible'));
    }, 2500);
  } else {
    animatedElements.forEach(el => el.classList.add('visible'));
  }

  // ----- Micro-interactions des cartes -----
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('pointermove', event => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--pointer-x', `${event.clientX - rect.left}px`);
      card.style.setProperty('--pointer-y', `${event.clientY - rect.top}px`);
    });
  });

  // ----- Blocs interactifs de la page compétences -----
  const skillToggles = document.querySelectorAll('[data-skill-toggle]');
  const skillPanels = document.querySelectorAll('[data-skill-panel]');

  const closeSkillPanels = () => {
    skillPanels.forEach(panel => {
      panel.classList.remove('is-open');
      panel.setAttribute('aria-hidden', 'true');
    });

    skillToggles.forEach(toggle => {
      toggle.setAttribute('aria-expanded', 'false');
    });
  };

  skillToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
      const target = toggle.dataset.skillToggle;
      const panel = document.querySelector(`[data-skill-panel="${target}"]`);
      const isOpen = panel && panel.classList.contains('is-open');

      closeSkillPanels();

      if (panel && !isOpen) {
        panel.classList.add('is-open');
        panel.setAttribute('aria-hidden', 'false');
        toggle.setAttribute('aria-expanded', 'true');

        window.setTimeout(() => {
          panel.scrollIntoView({
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
            block: 'start'
          });
        }, 120);
      }
    });
  });

  document.querySelectorAll('[data-skill-close]').forEach(button => {
    button.addEventListener('click', closeSkillPanels);
  });

  document.querySelectorAll('[data-topic-group]').forEach(group => {
    const topicButtons = group.querySelectorAll('[data-topic-target]');
    const topicPages = group.querySelectorAll('[data-topic-page]');

    topicButtons.forEach(button => {
      button.addEventListener('click', () => {
        const targetId = button.dataset.topicTarget;
        const targetPage = group.querySelector(`#${targetId}`);

        if (!targetPage) {
          return;
        }

        topicButtons.forEach(item => {
          item.classList.toggle('is-active', item === button);
          item.setAttribute('aria-expanded', item === button ? 'true' : 'false');
        });

        topicPages.forEach(page => {
          const isActive = page === targetPage;
          page.classList.toggle('is-active', isActive);
          page.hidden = !isActive;
        });

        targetPage.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'nearest'
        });
      });
    });
  });

  // ----- Images cliquables -----
  const images = document.querySelectorAll('img');
  const lightbox = document.createElement('div');
  const lightboxImage = document.createElement('img');
  const closeLightbox = document.createElement('button');
  const emptyImage = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==';

  lightbox.className = 'image-lightbox';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-label', 'Aperçu de l’image');

  closeLightbox.type = 'button';
  closeLightbox.setAttribute('aria-label', 'Fermer l’aperçu');
  closeLightbox.textContent = '×';
  lightboxImage.src = emptyImage;
  lightboxImage.style.display = 'none';

  lightbox.append(closeLightbox, lightboxImage);
  document.body.appendChild(lightbox);

  const hideLightbox = () => {
    lightbox.classList.remove('active');
    lightboxImage.src = emptyImage;
    lightboxImage.style.display = 'none';
    document.body.style.overflow = '';
  };

  images.forEach(image => {
    if (image.closest('a')) {
      return;
    }

    image.classList.add('clickable-image');
    image.addEventListener('click', () => {
      lightboxImage.src = image.currentSrc || image.src;
      lightboxImage.alt = image.alt || '';
      lightboxImage.style.display = 'block';
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  closeLightbox.addEventListener('click', hideLightbox);
  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) {
      hideLightbox();
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && lightbox.classList.contains('active')) {
      hideLightbox();
    }
  });
  
  // ----- Animation des barres de compétences -----
  const skillBars = document.querySelectorAll('.skill-level-fill');
  
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const width = entry.target.style.width;
        entry.target.style.width = '0%';
        setTimeout(() => {
          entry.target.style.width = width;
        }, 100);
      }
    });
  }, { threshold: 0.5 });
  
  skillBars.forEach(bar => skillObserver.observe(bar));
  
  // ----- Navbar scroll effect -----
  const navbar = document.querySelector('.navbar');
  let ticking = false;
  
  const updateNavbar = () => {
    const currentScroll = window.pageYOffset;

    if (navbar) {
      navbar.classList.toggle('scrolled', currentScroll > 24);
    }

    ticking = false;
  };

  updateNavbar();

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateNavbar);
      ticking = true;
    }
  }, { passive: true });
  
  // ----- Formulaire de contact (simulation) -----
  const contactForm = document.querySelector('.contact-form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Simulation d'envoi
      const btn = contactForm.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      
      btn.textContent = 'Envoi en cours...';
      btn.disabled = true;
      
      setTimeout(() => {
        btn.textContent = 'Message envoyé ✓';
        btn.style.background = 'var(--accent)';
        
        setTimeout(() => {
          btn.textContent = originalText;
          btn.disabled = false;
          btn.style.background = '';
          contactForm.reset();
        }, 2000);
      }, 1500);
    });
  }
  
});

/* Cyber CV : bouton flottant + fenêtre vidéo (décembre 2026) */
(function () {
  const VIDEO = 'https://drive.google.com/file/d/1IsHG_Ypu7H5STf1SdeP6u3GW9mQbfVXW/preview';
  const LINK = 'https://drive.google.com/file/d/1IsHG_Ypu7H5STf1SdeP6u3GW9mQbfVXW/view';
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'cybercv-fab';
  btn.setAttribute('aria-haspopup', 'dialog');
  btn.innerHTML = '<span class="cybercv-new">Nouveau</span><span class="cybercv-play" aria-hidden="true">▶</span><span>Regardez mon cyber CV</span>';
  const modal = document.createElement('div');
  modal.className = 'cybercv-modal';
  modal.hidden = true;
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-label', 'Mon cyber CV en vidéo');
  modal.innerHTML =
    '<div class="cybercv-backdrop" data-close></div>' +
    '<div class="cybercv-box">' +
      '<div class="cybercv-head"><div><span class="cybercv-new">Tout récent</span><h2>Mon cyber CV</h2></div>' +
      '<button type="button" class="cybercv-close" data-close aria-label="Fermer">×</button></div>' +
      '<div class="cybercv-frame"></div>' +
      '<p class="cybercv-foot">2 min 19 s pour me découvrir, de mes loisirs au robot sumo. ' +
      '<a href="' + LINK + '" target="_blank" rel="noopener">Ouvrir dans Google Drive</a></p>' +
    '</div>';
  document.body.appendChild(btn);
  document.body.appendChild(modal);
  const frame = modal.querySelector('.cybercv-frame');
  function open() {
    frame.innerHTML = '<iframe src="' + VIDEO + '" title="Cyber CV d’Adam Ibrhountane" allow="autoplay; fullscreen" allowfullscreen></iframe>';
    modal.hidden = false;
    document.body.classList.add('cybercv-open');
    modal.querySelector('.cybercv-close').focus();
  }
  function close() {
    modal.hidden = true;
    frame.innerHTML = '';
    document.body.classList.remove('cybercv-open');
    btn.focus();
  }
  btn.addEventListener('click', open);
  modal.addEventListener('click', e => { if (e.target.closest('[data-close]')) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) close(); });
})();

/* Arborescence des compétences : la fusée descend avec le défilement (déc. 2026) */
(function () {
  const tree = document.querySelector('[data-skill-tree]');
  if (!tree) return;
  const items = tree.querySelectorAll('.tree-trunk, .tree-leaf');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { items.forEach(el => el.classList.add('is-lit')); tree.querySelectorAll('video').forEach(v => { v.controls = true; }); return; }
  let ticking = false;
  function update() {
    ticking = false;
    const r = tree.getBoundingClientRect();
    const target = window.innerHeight * 0.55;
    const y = Math.max(0, Math.min(r.height, target - r.top));
    tree.style.setProperty('--rocket-y', y + 'px');
    items.forEach(el => {
      const er = el.getBoundingClientRect();
      const mid = er.top - r.top + Math.min(er.height / 2, 30);
      if (mid < y && !el.classList.contains('is-lit')) {
        el.classList.add('is-lit');
        const v = el.querySelector('video');
        if (v) { v.preload = 'auto'; const p = v.play(); if (p) p.catch(() => {}); }
      }
    });
  }
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener('resize', update);
  update();
})();

/* En-tête vidéo : bouton pause, et pas de lecture automatique si l'utilisateur limite les animations */
(function () {
  const v = document.querySelector('.video-hero-media');
  const b = document.querySelector('[data-hero-toggle]');
  if (!v || !b) return;
  function sync() {
    b.classList.toggle('is-paused', v.paused);
    b.setAttribute('aria-label', v.paused ? 'Lire la vidéo' : 'Mettre la vidéo en pause');
  }
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { v.removeAttribute('autoplay'); v.pause(); }
  b.addEventListener('click', () => { if (v.paused) { const p = v.play(); if (p) p.catch(() => {}); } else { v.pause(); } });
  v.addEventListener('play', sync); v.addEventListener('pause', sync); sync();
})();

// Parallaxe légère du bandeau labo (À propos)
(function () {
  const els = document.querySelectorAll('[data-parallax]');
  if (!els.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let tick = false;
  const run = () => {
    els.forEach(el => {
      const r = el.parentElement.getBoundingClientRect();
      const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; // -1..1
      el.style.transform = `translate3d(0, ${(-p * 5).toFixed(2)}%, 0)`;
    });
    tick = false;
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(run); } }, { passive: true });
  run();
})();

// Parcours académique : révélation des étapes et remplissage de la ligne au scroll
(function () {
  const tree = document.querySelector('[data-path-tree]');
  if (!tree) return;
  const nodes = [...tree.querySelectorAll('.path-node')];
  let tick = false;
  const run = () => {
    const r = tree.getBoundingClientRect();
    const y = innerHeight * 0.7;
    const fill = Math.max(0, Math.min(1, (y - r.top) / r.height));
    tree.style.setProperty('--fill', (fill * 100).toFixed(1) + '%');
    nodes.forEach(n => { if (n.getBoundingClientRect().top < y) n.classList.add('is-in'); });
    tick = false;
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(run); } }, { passive: true });
  addEventListener('resize', run);
  run();
})();
