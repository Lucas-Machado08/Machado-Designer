'use strict';

/* ==========================================================================
   Machado Design — Portfólio | script.js
   ========================================================================== */

var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var isFinePointer = window.matchMedia('(pointer: fine)').matches;

/* --------------------------------------------------------------------------
   Preloader
   -------------------------------------------------------------------------- */
window.addEventListener('load', function () {
  var preloader = document.querySelector('.preloader');
  if (preloader) {
    setTimeout(function () { preloader.classList.add('preloader--hidden'); }, 400);
  }
});

/* --------------------------------------------------------------------------
   Ano atual no rodapé
   -------------------------------------------------------------------------- */
var yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* --------------------------------------------------------------------------
   Header: muda de aparência ao rolar a página
   -------------------------------------------------------------------------- */
var header = document.querySelector('.header');
var isScrolledState = false;
function updateHeaderState() {
  var scrolled = window.scrollY > 40;
  if (scrolled !== isScrolledState) {
    header.classList.toggle('header--scrolled', scrolled);
    isScrolledState = scrolled;
  }
}
if (header) {
  window.addEventListener('scroll', function () { requestAnimationFrame(updateHeaderState); }, { passive: true });
  updateHeaderState();
}

/* --------------------------------------------------------------------------
   Menu mobile
   -------------------------------------------------------------------------- */
var navToggle = document.getElementById('nav-toggle');
var navMenu = document.getElementById('nav-menu');
var navIcon = navToggle ? navToggle.querySelector('i') : null;

function setMenuState(isOpen) {
  navMenu.classList.toggle('is-open', isOpen);
  navToggle.classList.toggle('is-active', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
  document.body.classList.toggle('no-scroll', isOpen);
  if (navIcon) {
    navIcon.classList.toggle('fa-bars', !isOpen);
    navIcon.classList.toggle('fa-xmark', isOpen);
  }
}

if (navToggle && navMenu) {
  navToggle.addEventListener('click', function () {
    var willOpen = !navMenu.classList.contains('is-open');
    setMenuState(willOpen);
  });

  var navLinks = navMenu.querySelectorAll('a');
  for (var i = 0; i < navLinks.length; i++) {
    navLinks[i].addEventListener('click', function () { setMenuState(false); });
  }
}

/* --------------------------------------------------------------------------
   Divide o título em letras para a animação de entrada
   -------------------------------------------------------------------------- */
function splitIntoChars(el) {
  var text = el.textContent;
  el.textContent = '';
  for (var i = 0; i < text.length; i++) {
    var span = document.createElement('span');
    span.className = 'char-reveal';
    span.textContent = text[i];
    span.style.animationDelay = (i * 0.05) + 's';
    el.appendChild(span);
  }
}
var splitTargets = document.querySelectorAll('.split-text');
for (var s = 0; s < splitTargets.length; s++) { splitIntoChars(splitTargets[s]); }

/* --------------------------------------------------------------------------
   Revela elementos ao rolar a página (Intersection Observer)
   -------------------------------------------------------------------------- */
var revealTargets = document.querySelectorAll('[data-reveal]');
if ('IntersectionObserver' in window && revealTargets.length) {
  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  revealTargets.forEach(function (el) { revealObserver.observe(el); });
} else {
  revealTargets.forEach(function (el) { el.classList.add('is-visible'); });
}

/* --------------------------------------------------------------------------
   Lightbox do portfólio
   -------------------------------------------------------------------------- */
var galleryItems = Array.prototype.slice.call(document.querySelectorAll('.portfolio-item'));
var lightbox = document.getElementById('lightbox');

if (galleryItems.length && lightbox) {
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxCaption = document.getElementById('lightbox-caption');
  var lightboxClose = document.getElementById('lightbox-close');
  var lightboxPrev = document.getElementById('lightbox-prev');
  var lightboxNext = document.getElementById('lightbox-next');

  var slides = galleryItems.map(function (item) {
    return {
      src: item.querySelector('img').getAttribute('src'),
      caption: item.dataset.caption || ''
    };
  });

  var currentSlide = 0;

  function renderSlide() {
    var slide = slides[currentSlide];
    lightboxImg.setAttribute('src', slide.src);
    lightboxCaption.textContent = slide.caption;
  }

  function openLightbox(index) {
    currentSlide = index;
    renderSlide();
    lightbox.classList.add('is-open');
    document.body.classList.add('no-scroll');
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
  }

  function showPrev() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    renderSlide();
  }

  function showNext() {
    currentSlide = (currentSlide + 1) % slides.length;
    renderSlide();
  }

  galleryItems.forEach(function (item, index) {
    item.addEventListener('click', function () { openLightbox(index); });
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', showPrev);
  lightboxNext.addEventListener('click', showNext);

  lightbox.addEventListener('click', function (event) {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', function (event) {
    if (!lightbox.classList.contains('is-open')) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') showPrev();
    if (event.key === 'ArrowRight') showNext();
  });
}

/* --------------------------------------------------------------------------
   Botão voltar ao topo
   -------------------------------------------------------------------------- */
var backToTop = document.getElementById('back-to-top');
if (backToTop) {
  window.addEventListener('scroll', function () {
    requestAnimationFrame(function () {
      backToTop.classList.toggle('is-visible', window.scrollY > 700);
    });
  }, { passive: true });

  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });
}

/* --------------------------------------------------------------------------
   Brilho que segue o cursor (apenas desktop)
   -------------------------------------------------------------------------- */
var cursorGlow = document.querySelector('.cursor-glow');
if (cursorGlow && isFinePointer && !prefersReducedMotion) {
  window.addEventListener('mousemove', function (event) {
    cursorGlow.style.transform = 'translate3d(' + event.clientX + 'px, ' + event.clientY + 'px, 0)';
  });
}

/* --------------------------------------------------------------------------
   Elemento 3D flutuante: Movimento suave controlado sem saltos bruscos
   -------------------------------------------------------------------------- */
var floating3d = document.getElementById('floating-3d');
if (floating3d && isFinePointer && !prefersReducedMotion) {
  var releaseTarget = document.getElementById('parceiros') || document.getElementById('portfolio');
  
  function updateFloating3D() {
    var scrollY = window.scrollY;
    var targetOffset = releaseTarget ? releaseTarget.offsetTop : 2000;
    
    // Mantém o elemento fixo e apenas diminui a opacidade e translada suavemente
    // à medida que o usuário se aproxima das seções de conteúdo focado
    if (scrollY < targetOffset) {
      var translateY = scrollY * 0.08; // Multiplicador suave para não disparar para cima
      floating3d.style.opacity = Math.max(1 - (scrollY / (targetOffset * 0.6)), 0);
      floating3d.style.transform = 'translate3d(0, ' + translateY + 'px, 0)';
    } else {
      floating3d.style.opacity = 0;
    }
  }

  window.addEventListener('scroll', function () { requestAnimationFrame(updateFloating3D); }, { passive: true });
  window.addEventListener('resize', function () { requestAnimationFrame(updateFloating3D); });
  window.addEventListener('load', updateFloating3D);
  updateFloating3D();
}

/* --------------------------------------------------------------------------
   Efeito 3D (tilt) nos cards ao passar o mouse
   -------------------------------------------------------------------------- */
if (isFinePointer && !prefersReducedMotion) {
  var tiltCards = document.querySelectorAll('.service-card, .portfolio-item');
  tiltCards.forEach(function (card) {
    card.addEventListener('mousemove', function (event) {
      var rect = card.getBoundingClientRect();
      var x = event.clientX - rect.left;
      var y = event.clientY - rect.top;
      var rotateX = ((y - rect.height / 2) / rect.height) * -8;
      var rotateY = ((x - rect.width / 2) / rect.width) * 8;
      card.style.transform = 'perspective(900px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateY(-6px)';
    });
    card.addEventListener('mouseleave', function () {
      card.style.transform = '';
    });
  });
}
