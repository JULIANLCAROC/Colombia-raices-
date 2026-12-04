/**
 * Colombia Raíces - Fase 4
 * Elementos dinámicos con JavaScript puro
 * - Menú desplegable (mouseover / mouseout)
 * - Slider de imágenes (setInterval + navegación manual)
 * - Mensajes personalizados por hora del día e idioma
 * - Ajuste cultural de navegación
 */

(function () {
  'use strict';

  /* ========== 1. MENÚ DESPLEGABLE (mouseover / mouseout) ========== */
  function initDropdowns() {
    var items = document.querySelectorAll('.has-dropdown');

    items.forEach(function (item) {
      var trigger = item.querySelector('.dropdown-trigger');
      var menu = item.querySelector('.dropdown-menu');
      if (!trigger || !menu) return;

      // Desktop: mouseover / mouseout (requisito de la guía Fase 4)
      item.addEventListener('mouseover', function (e) {
        if (window.matchMedia('(min-width: 769px)').matches) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });

      item.addEventListener('mouseout', function (e) {
        if (window.matchMedia('(min-width: 769px)').matches) {
          // Solo cerrar si el puntero sale realmente del contenedor
          if (!item.contains(e.relatedTarget)) {
            item.classList.remove('is-open');
            trigger.setAttribute('aria-expanded', 'false');
          }
        }
      });

      // Clic: abre/cierra en móvil y teclado; evita navegación del href
      trigger.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        var open = item.classList.toggle('is-open');
        trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
      });

      // Cerrar al hacer clic fuera
      document.addEventListener('click', function (e) {
        if (!item.contains(e.target)) {
          item.classList.remove('is-open');
          trigger.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  /* ========== 2. SLIDER DE IMÁGENES ========== */
  function initSlider() {
    var slider = document.getElementById('image-slider');
    if (!slider) return;

    var track = slider.querySelector('.slider-track');
    var slides = slider.querySelectorAll('.slide');
    var prevBtn = slider.querySelector('.slider-prev');
    var nextBtn = slider.querySelector('.slider-next');
    var dotsContainer = slider.querySelector('.slider-dots');
    var current = 0;
    var total = slides.length;
    var intervalId = null;
    var autoplayDelay = 4500;

    if (total === 0) return;

    // Crear dots
    for (var i = 0; i < total; i++) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'slider-dot' + (i === 0 ? ' is-active' : '');
      dot.setAttribute('aria-label', 'Ir a la diapositiva ' + (i + 1));
      dot.dataset.index = i;
      dotsContainer.appendChild(dot);
    }

    var dots = dotsContainer.querySelectorAll('.slider-dot');

    function goTo(index) {
      current = (index + total) % total;
      track.style.transform = 'translateX(-' + current * 100 + '%)';
      slides.forEach(function (s, i) {
        s.setAttribute('aria-hidden', i !== current ? 'true' : 'false');
      });
      dots.forEach(function (d, i) {
        d.classList.toggle('is-active', i === current);
      });
    }

    function next() {
      goTo(current + 1);
    }

    function prev() {
      goTo(current - 1);
    }

    function startAutoplay() {
      stopAutoplay();
      intervalId = setInterval(next, autoplayDelay);
    }

    function stopAutoplay() {
      if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
      }
    }

    // Navegación manual
    if (nextBtn) nextBtn.addEventListener('click', function () {
      next();
      startAutoplay();
    });
    if (prevBtn) prevBtn.addEventListener('click', function () {
      prev();
      startAutoplay();
    });

    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        goTo(parseInt(dot.dataset.index, 10));
        startAutoplay();
      });
    });

    // Pausar al pasar el mouse (mejora UX)
    slider.addEventListener('mouseenter', stopAutoplay);
    slider.addEventListener('mouseleave', startAutoplay);

    // Inicializar
    goTo(0);
    startAutoplay();
  }

  /* ========== 3. MENSAJES PERSONALIZADOS (hora + idioma) ========== */
  var translations = {
    es: {
      welcomeMorning: 'Buenos días. Bienvenido a Colombia Raíces, donde la tierra y la cultura se encuentran.',
      welcomeAfternoon: 'Buenas tardes. Explora experiencias regenerativas con comunidades locales.',
      welcomeEvening: 'Buenas noches. Descubre el patrimonio biocultural de Colombia a tu ritmo.',
      heroTitle: 'Siente la Tierra Sagrada',
      heroTagline: 'Turismo biocultural, comunitario y regenerativo. Conecta con las comunidades locales y el patrimonio natural de Colombia de forma ética y respetuosa.',
      btnRegions: 'Explorar por Regiones',
      btnManifesto: 'Manifiesto Ético',
      navHome: 'Inicio',
      navRegions: 'Regiones',
      navExperiences: 'Experiencias',
      navManifesto: 'Manifiesto Ético',
      navExplore: 'Explorar',
      regionsTitle: 'Seis Regiones Bioculturales',
      regionsSubtitle: 'Descubre Colombia a través de sus ecosistemas y culturas vivas. Cada región ofrece experiencias guiadas por anfitriones locales.',
      expTitle: 'Experiencias Comunitarias Destacadas',
      expSubtitle: 'Cada experiencia es guiada por organizaciones comunitarias y resguardos locales. El 100 % de los ingresos beneficia directamente a las comunidades anfitrionas.',
      culturalNote: 'Navegación adaptada al contexto cultural colombiano: priorizamos el respeto a los territorios y saberes ancestrales.'
    },
    en: {
      welcomeMorning: 'Good morning. Welcome to Colombia Roots, where land and culture meet.',
      welcomeAfternoon: 'Good afternoon. Explore regenerative experiences with local communities.',
      welcomeEvening: 'Good evening. Discover Colombia’s biocultural heritage at your own pace.',
      heroTitle: 'Feel the Sacred Land',
      heroTagline: 'Biocultural, community-based and regenerative tourism. Connect with local communities and Colombia’s natural heritage in an ethical and respectful way.',
      btnRegions: 'Explore by Regions',
      btnManifesto: 'Ethical Manifesto',
      navHome: 'Home',
      navRegions: 'Regions',
      navExperiences: 'Experiences',
      navManifesto: 'Ethical Manifesto',
      navExplore: 'Explore',
      regionsTitle: 'Six Biocultural Regions',
      regionsSubtitle: 'Discover Colombia through its living ecosystems and cultures. Each region offers experiences guided by local hosts.',
      expTitle: 'Featured Community Experiences',
      expSubtitle: 'Every experience is led by community organizations and local reserves. 100 % of income goes directly to the host communities.',
      culturalNote: 'Navigation adapted to the Colombian cultural context: we prioritise respect for territories and ancestral knowledge.'
    }
  };

  var currentLang = 'es';

  function getGreetingKey() {
    var hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return 'welcomeMorning';
    if (hour >= 12 && hour < 19) return 'welcomeAfternoon';
    return 'welcomeEvening';
  }

  function applyLanguage(lang) {
    currentLang = lang;
    var t = translations[lang] || translations.es;
    document.documentElement.lang = lang;

    // Mensaje de bienvenida dinámico
    var welcomeEl = document.getElementById('welcome-message');
    if (welcomeEl) {
      welcomeEl.textContent = t[getGreetingKey()];
    }

    // Textos principales (data-i18n)
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (t[key]) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.placeholder = t[key];
        } else {
          el.textContent = t[key];
        }
      }
    });

    // Actualizar botones de idioma
    document.querySelectorAll('.lang-switcher button').forEach(function (btn) {
      var isActive = btn.getAttribute('data-lang') === lang;
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    // Nota cultural
    var note = document.getElementById('cultural-note');
    if (note) note.textContent = t.culturalNote;
  }

  function initLanguageSwitcher() {
    document.querySelectorAll('.lang-switcher button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var lang = btn.getAttribute('data-lang');
        if (lang) applyLanguage(lang);
      });
    });

    // Aplicar idioma inicial según atributo o preferencia
    var preferred = document.documentElement.lang || 'es';
    applyLanguage(preferred);
  }

  /* ========== 4. MENÚ MÓVIL (mantenido y mejorado) ========== */
  function initMobileMenu() {
    var toggle = document.querySelector('.nav-toggle');
    var nav = document.getElementById('main-menu');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', open ? 'false' : 'true');
      toggle.setAttribute('aria-label', open ? 'Abrir menú de navegación' : 'Cerrar menú de navegación');
      nav.classList.toggle('is-open', !open);
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.matchMedia('(max-width: 768px)').matches) {
          toggle.setAttribute('aria-expanded', 'false');
          toggle.setAttribute('aria-label', 'Abrir menú de navegación');
          nav.classList.remove('is-open');
        }
      });
    });
  }

  /* ========== INICIALIZACIÓN ========== */
  document.addEventListener('DOMContentLoaded', function () {
    initDropdowns();
    initSlider();
    initLanguageSwitcher();
    initMobileMenu();
  });
})();
