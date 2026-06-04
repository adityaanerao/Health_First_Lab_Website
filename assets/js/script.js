document.addEventListener('DOMContentLoaded', () => {

  // ===================================
  // ELEMENTS
  // ===================================

  const pageLoader = document.getElementById('pageLoader');

  const navToggle = document.getElementById('navToggle');

  const navMenu = document.getElementById('navMenu');

  const navLinks = document.querySelectorAll('.nav-link');

  const revealItems = document.querySelectorAll('.reveal');

  const form = document.querySelector('.contact-form');

  const formStatus = document.getElementById('formStatus');

  const sections = document.querySelectorAll('section[id], header[id]');


  // ===================================
  // PAGE LOADER
  // ===================================

  window.addEventListener('load', () => {

    setTimeout(() => {

      if (pageLoader) {
        pageLoader.classList.add('hidden');
      }

    }, 500);

  });


  // ===================================
  // MOBILE NAVBAR
  // ===================================

  if (navToggle && navMenu) {

    navToggle.addEventListener('click', () => {

      navMenu.classList.toggle('open');

      navToggle.setAttribute(
        'aria-expanded',
        navMenu.classList.contains('open')
      );

    });

  }


  // ===================================
  // CLOSE MENU ON LINK CLICK
  // ===================================

  navLinks.forEach(link => {

    link.addEventListener('click', () => {

      if (navMenu) {
        navMenu.classList.remove('open');
      }

      if (navToggle) {
        navToggle.setAttribute('aria-expanded', 'false');
      }

    });

  });


  // ===================================
  // ACTIVE NAV MENU
  // ===================================

  function setActiveMenu() {

    let current = '';

    sections.forEach(section => {

      const top = section.offsetTop - 120;
      const height = section.offsetHeight;

      if (scrollY >= top && scrollY < top + height) {

        current = section.getAttribute('id');

      }

    });

    navLinks.forEach(link => {

      link.classList.remove('active');

      if (link.getAttribute('href') === `#${current}`) {

        link.classList.add('active');

      }

    });

  }

  window.addEventListener('scroll', setActiveMenu);

  setActiveMenu();


  // ===================================
  // SCROLL REVEAL ANIMATION
  // ===================================

  if ('IntersectionObserver' in window) {

    const observer = new IntersectionObserver((entries) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add('visible');

        }

      });

    }, {
      threshold: 0.15
    });

    revealItems.forEach(item => observer.observe(item));

  } else {

    revealItems.forEach(item => item.classList.add('visible'));

  }


  // ===================================
  // CONTACT FORM TO WHATSAPP
  // ===================================

  if (form) {

    form.addEventListener('submit', (e) => {

      e.preventDefault();

      // =========================
      // GET FORM VALUES
      // =========================

      const name =
        document.getElementById('name').value.trim();

      const phone =
        document.getElementById('phone').value.trim();

      const email =
        document.getElementById('email').value.trim();

      const testType =
        document.getElementById('testType').value;

      const message =
        document.getElementById('message').value.trim();

      // =========================
      // VALIDATION
      // =========================

      if (!name || !phone || !email || !testType) {

        if (formStatus) {

          formStatus.textContent =
            'Please fill all required fields.';

          formStatus.style.color = 'red';

        }

        return;
      }

      // =========================
      // WHATSAPP MESSAGE
      // =========================

const whatsappMessage = `
🩺 Health First Pathology Lab Appointment

👤 Name: ${name}

📞 Phone: ${phone}

📧 Email: ${email}

🧪 Test Type: ${testType}

📝 Message:
${message}
`;

      // =========================
      // WHATSAPP NUMBER
      // =========================

      const whatsappNumber = '917972867279';

      // =========================
      // CREATE URL
      // =========================

      const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

      // =========================
      // STATUS MESSAGE
      // =========================

      if (formStatus) {

        formStatus.textContent =
          'Redirecting to WhatsApp...';

        formStatus.style.color = 'green';

      }

      // =========================
      // OPEN WHATSAPP
      // =========================

      window.open(whatsappURL, '_blank');

      // =========================
      // RESET FORM
      // =========================

      form.reset();

    });

  }


  // ===================================
  // GALLERY FILTER
  // ===================================

  const filterButtons =
    document.querySelectorAll('.gallery-filter-btn');

  const galleryCards =
    document.querySelectorAll('.gallery-card');

  if (filterButtons.length && galleryCards.length) {

    filterButtons.forEach(button => {

      button.addEventListener('click', () => {

        const filter = button.dataset.filter;

        filterButtons.forEach(btn =>
          btn.classList.remove('active')
        );

        button.classList.add('active');

        galleryCards.forEach(card => {

          const category = card.dataset.category;

          if (filter === 'all' || category === filter) {

            card.classList.remove('hidden');

          } else {

            card.classList.add('hidden');

          }

        });

      });

    });

  }


  // ===================================
  // GALLERY LIGHTBOX
  // ===================================

  const galleryItems =
    Array.from(document.querySelectorAll('.gallery-item'));

  const lightbox =
    document.getElementById('galleryLightbox');

  const lightboxImage =
    document.getElementById('lightboxImage');

  const lightboxTitle =
    document.getElementById('lightboxTitle');

  const lightboxDescription =
    document.getElementById('lightboxDescription');

  const lightboxClose =
    document.getElementById('lightboxClose');

  const lightboxPrev =
    document.getElementById('lightboxPrev');

  const lightboxNext =
    document.getElementById('lightboxNext');

  let currentIndex = 0;


  function getVisibleItems() {

    return galleryItems.filter(item => {

      const card = item.closest('.gallery-card');

      return card && !card.classList.contains('hidden');

    });

  }


  function openLightbox(item) {

    const visibleItems = getVisibleItems();

    currentIndex = visibleItems.indexOf(item);

    lightboxImage.src = item.dataset.image;

    lightboxImage.alt = item.dataset.title;

    lightboxTitle.textContent = item.dataset.title;

    lightboxDescription.textContent =
      item.dataset.description;

    lightbox.classList.add('active');

    lightbox.setAttribute('aria-hidden', 'false');

    document.body.style.overflow = 'hidden';

  }


  function closeLightbox() {

    if (!lightbox) return;

    lightbox.classList.remove('active');

    lightbox.setAttribute('aria-hidden', 'true');

    document.body.style.overflow = '';

  }


  function showLightboxItem(direction) {

    const visibleItems = getVisibleItems();

    if (!visibleItems.length) return;

    currentIndex += direction;

    if (currentIndex < 0) {

      currentIndex = visibleItems.length - 1;

    }

    if (currentIndex >= visibleItems.length) {

      currentIndex = 0;

    }

    const item = visibleItems[currentIndex];

    lightboxImage.src = item.dataset.image;

    lightboxImage.alt = item.dataset.title;

    lightboxTitle.textContent = item.dataset.title;

    lightboxDescription.textContent =
      item.dataset.description;

  }


  if (galleryItems.length && lightbox) {

    galleryItems.forEach(item => {

      item.addEventListener('click', () => {

        openLightbox(item);

      });

    });

    if (lightboxClose) {

      lightboxClose.addEventListener(
        'click',
        closeLightbox
      );

    }

    if (lightboxPrev) {

      lightboxPrev.addEventListener('click', () => {

        showLightboxItem(-1);

      });

    }

    if (lightboxNext) {

      lightboxNext.addEventListener('click', () => {

        showLightboxItem(1);

      });

    }

    lightbox.addEventListener('click', (e) => {

      if (e.target === lightbox) {

        closeLightbox();

      }

    });

    document.addEventListener('keydown', (e) => {

      if (!lightbox.classList.contains('active')) return;

      if (e.key === 'Escape') closeLightbox();

      if (e.key === 'ArrowLeft') showLightboxItem(-1);

      if (e.key === 'ArrowRight') showLightboxItem(1);

    });

  }

});
