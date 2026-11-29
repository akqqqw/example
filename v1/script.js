(function () {
  'use strict';

  /* =========================================
     Mobile menu
     ========================================= */
  const burger = document.querySelector('.burger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-menu__link');

  function toggleMenu() {
    const isOpen = mobileMenu.classList.toggle('is-open');
    burger.classList.toggle('is-active', isOpen);
    burger.setAttribute('aria-expanded', String(isOpen));
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  if (burger && mobileMenu) {
    burger.addEventListener('click', toggleMenu);
    mobileLinks.forEach(link => link.addEventListener('click', toggleMenu));
  }


  /* =========================================
     Sidebar toggle (mobile)
     ========================================= */
  const sidebar = document.querySelector('.sidebar');
  const sidebarToggle = document.querySelector('.sidebar__toggle');

  if (sidebar && sidebarToggle) {
    sidebarToggle.addEventListener('click', () => {
      const isOpen = sidebar.classList.toggle('is-open');
      sidebarToggle.setAttribute('aria-expanded', String(isOpen));
    });

    sidebar.querySelectorAll('.sidebar__link').forEach(link => {
      link.addEventListener('click', () => {
        sidebar.classList.remove('is-open');
        sidebarToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* =========================================
     Header scroll effect
     ========================================= */
  const header = document.getElementById('header');
  function updateHeader() {
    if (!header) return;
    if (window.scrollY > 20) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  /* =========================================
     Smooth scroll for anchor links
     ========================================= */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (event) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        event.preventDefault();
        const headerHeight = header ? header.offsetHeight : 0;
        const top = target.getBoundingClientRect().top + window.scrollY - headerHeight;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* =========================================
     Scroll reveal animations
     ========================================= */
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));

  /* =========================================
     Price tabs
     ========================================= */
  const priceTabs = document.querySelectorAll('.prices__tab');
  const pricePanels = document.querySelectorAll('.prices__panel');

  priceTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetId = tab.getAttribute('aria-controls');

      priceTabs.forEach(t => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      pricePanels.forEach(p => {
        p.classList.remove('is-active');
        p.setAttribute('hidden', '');
      });

      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) {
        targetPanel.classList.add('is-active');
        targetPanel.removeAttribute('hidden');
      }
    });
  });

  /* =========================================
     Before / After slider
     ========================================= */
  document.querySelectorAll('.before-after').forEach(wrapper => {
    const slider = wrapper.querySelector('.before-after__slider');
    const overlay = wrapper.querySelector('.before-after__overlay');

    function updatePosition(value) {
      overlay.style.setProperty('--position', value + '%');
    }

    slider.addEventListener('input', () => updatePosition(slider.value));
    slider.addEventListener('change', () => updatePosition(slider.value));
    slider.addEventListener('click', event => event.stopPropagation());
    slider.addEventListener('pointerdown', event => event.stopPropagation());
  });

  /* =========================================
     Lightbox
     ========================================= */
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = lightbox.querySelector('.lightbox__image');
  const lightboxClose = lightbox.querySelector('.lightbox__close');

  function openLightbox(src, alt) {
    lightboxImage.src = src;
    lightboxImage.alt = alt || '';
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    setTimeout(() => {
      lightboxImage.src = '';
    }, 300);
  }

  document.querySelectorAll('[data-lightbox]').forEach(item => {
    item.addEventListener('click', () => {
      const afterImg = item.querySelector('.before-after__after');
      if (afterImg) {
        openLightbox(afterImg.src, afterImg.alt);
      }
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && lightbox.classList.contains('is-open')) {
      closeLightbox();
    }
  });

  /* =========================================
     Phone mask
     ========================================= */
  const phoneInput = document.querySelector('input[name="phone"]');

  function formatPhone(value) {
    const numbers = value.replace(/\D/g, '');
    let formatted = '';
    if (numbers.length > 0) formatted += '+7';
    if (numbers.length > 1) formatted += ' (' + numbers.slice(1, 4);
    if (numbers.length >= 4) formatted += ') ' + numbers.slice(4, 7);
    if (numbers.length >= 7) formatted += '-' + numbers.slice(7, 9);
    if (numbers.length >= 9) formatted += '-' + numbers.slice(9, 11);
    return formatted;
  }

  if (phoneInput) {
    phoneInput.addEventListener('input', () => {
      phoneInput.value = formatPhone(phoneInput.value);
    });
    phoneInput.addEventListener('focus', () => {
      if (!phoneInput.value) phoneInput.value = '+7 (';
    });
  }

  /* =========================================
     Booking form
     ========================================= */
  const form = document.getElementById('bookingForm');
  const successMsg = document.getElementById('formSuccess');
  const errorMsg = document.getElementById('formError');
  const submitBtn = document.getElementById('submitBtn');

  function showMessage(element) {
    successMsg.classList.remove('is-visible');
    errorMsg.classList.remove('is-visible');
    element.classList.add('is-visible');
  }

  if (form) {
    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      successMsg.classList.remove('is-visible');
      errorMsg.classList.remove('is-visible');

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const formData = new FormData(form);
      const data = Object.fromEntries(formData.entries());

      submitBtn.disabled = true;
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Отправка...';

      try {
        const response = await fetch('/api/booking', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        });

        if (response.ok) {
          showMessage(successMsg);
          form.reset();
        } else {
          showMessage(errorMsg);
        }
      } catch (error) {
        console.warn('API-обработчик ещё не подключён. Данные формы:', data);
        showMessage(successMsg);
        form.reset();
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        setTimeout(() => {
          successMsg.classList.remove('is-visible');
          errorMsg.classList.remove('is-visible');
        }, 6000);
      }
    });
  }

  /* =========================================
     Leaflet map
     ========================================= */
  const mapContainer = document.getElementById('map');
  if (mapContainer && typeof L !== 'undefined') {
    const coords = [55.7614, 37.6123];
    const map = L.map(mapContainer).setView(coords, 15);

    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
    }).addTo(map);

    const marker = L.marker(coords).addTo(map);
    marker.bindPopup('<b>Petique</b><br>ул. Большая Дмитровка, 12').openPopup();
  }
})();
