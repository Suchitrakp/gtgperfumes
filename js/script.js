/* =====================================================
   GTG PERFUMES — MAIN JAVASCRIPT
   ===================================================== */

document.addEventListener('DOMContentLoaded', function () {

  /* =================== HAMBURGER MENU =================== */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  // Close menu on link click
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });

  /* =================== IMAGE GALLERY =================== */
  const images = [
    'assets/product-1.svg',
    'assets/product-2.svg',
    'assets/product-3.svg',
    'assets/product-4.svg',
    'assets/product-5.svg',
    'assets/product-6.svg',
    'assets/product-7.svg',
    'assets/product-8.svg'
  ];

  let currentIndex = 0;
  const mainImage = document.getElementById('mainImage');
  const galleryDots = document.getElementById('galleryDots');
  const galleryThumbs = document.getElementById('galleryThumbs');
  const prevBtn = document.getElementById('galleryPrev');
  const nextBtn = document.getElementById('galleryNext');

  // Build dots
  images.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'gallery-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Go to image ${i + 1}`);
    dot.addEventListener('click', () => goToImage(i));
    galleryDots.appendChild(dot);
  });

  function goToImage(index) {
    currentIndex = (index + images.length) % images.length;
    mainImage.style.opacity = '0';
    setTimeout(() => {
      mainImage.src = images[currentIndex];
      mainImage.style.opacity = '1';
    }, 200);

    // Update dots
    galleryDots.querySelectorAll('.gallery-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === currentIndex);
    });

    // Update thumbs
    galleryThumbs.querySelectorAll('.thumb').forEach((thumb, i) => {
      thumb.classList.toggle('active', i === currentIndex);
    });
  }

  prevBtn.addEventListener('click', () => goToImage(currentIndex - 1));
  nextBtn.addEventListener('click', () => goToImage(currentIndex + 1));

  // Thumb clicks
  galleryThumbs.querySelectorAll('.thumb').forEach(thumb => {
    thumb.addEventListener('click', () => {
      const index = parseInt(thumb.dataset.index);
      goToImage(index);
    });
  });

  // Keyboard navigation
  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') goToImage(currentIndex - 1);
    if (e.key === 'ArrowRight') goToImage(currentIndex + 1);
  });

  // Swipe support
  let touchStartX = 0;
  mainImage.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; });
  mainImage.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      diff > 0 ? goToImage(currentIndex + 1) : goToImage(currentIndex - 1);
    }
  });

  /* =================== SUBSCRIPTION EXPAND =================== */
  const subTypeInputs = document.querySelectorAll('input[name="subscriptionType"]');
  const expandedSingle = document.getElementById('expandedSingle');
  const expandedDouble = document.getElementById('expandedDouble');

  subTypeInputs.forEach(input => {
    input.addEventListener('change', function () {
      if (this.value === 'single') {
        expandedSingle.classList.remove('hidden');
        expandedDouble.classList.add('hidden');
      } else {
        expandedDouble.classList.remove('hidden');
        expandedSingle.classList.add('hidden');
      }
      updateAddToCart();
    });
  });

  /* =================== ADD TO CART DYNAMIC LINK =================== */
  // 9 variations:
  // subscriptionType: single | double
  // fragrance: original | lily | rose
  // (double has 2 fragrances — we combine them)

  const cartLinks = {
    // Single subscription
    'single-original': 'https://shop.gtgperfumes.com/cart?sku=single-original',
    'single-lily':     'https://shop.gtgperfumes.com/cart?sku=single-lily',
    'single-rose':     'https://shop.gtgperfumes.com/cart?sku=single-rose',
    // Double subscription (fragrance1 is primary key)
    'double-original': 'https://shop.gtgperfumes.com/cart?sku=double-original',
    'double-lily':     'https://shop.gtgperfumes.com/cart?sku=double-lily',
    'double-rose':     'https://shop.gtgperfumes.com/cart?sku=double-rose',
    'double-original-lily':  'https://shop.gtgperfumes.com/cart?sku=double-original-lily',
    'double-original-rose':  'https://shop.gtgperfumes.com/cart?sku=double-original-rose',
    'double-lily-rose':      'https://shop.gtgperfumes.com/cart?sku=double-lily-rose',
  };

  function updateAddToCart() {
    const subType = document.querySelector('input[name="subscriptionType"]:checked')?.value || 'single';
    const addToCartBtn = document.getElementById('addToCartBtn');

    if (subType === 'single') {
      const frag = document.querySelector('input[name="fragranceSingle"]:checked')?.value || 'original';
      const key = `single-${frag}`;
      addToCartBtn.href = cartLinks[key] || '#';
    } else {
      const frag1 = document.querySelector('input[name="fragranceDouble1"]:checked')?.value || 'original';
      const frag2 = document.querySelector('input[name="fragranceDouble2"]:checked')?.value || 'original';

      let key;
      if (frag1 === frag2) {
        key = `double-${frag1}`;
      } else {
        // Canonical order: original > lily > rose
        const order = ['original', 'lily', 'rose'];
        const sorted = [frag1, frag2].sort((a, b) => order.indexOf(a) - order.indexOf(b));
        key = `double-${sorted[0]}-${sorted[1]}`;
      }
      addToCartBtn.href = cartLinks[key] || '#';
    }
  }

  // Listen to fragrance changes
  document.querySelectorAll('input[name="fragranceSingle"], input[name="fragranceDouble1"], input[name="fragranceDouble2"]').forEach(input => {
    input.addEventListener('change', updateAddToCart);
  });

  updateAddToCart(); // init

  /* =================== ACCORDION =================== */
  const accordionItems = document.querySelectorAll('.accordion-item');

  accordionItems.forEach(item => {
    const header = item.querySelector('.accordion-header');
    const icon = item.querySelector('.acc-icon');

    header.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all
      accordionItems.forEach(i => {
        i.classList.remove('active');
        i.querySelector('.acc-icon').textContent = '+';
      });

      // Open clicked if it was closed
      if (!isActive) {
        item.classList.add('active');
        icon.textContent = '−';
      }
    });
  });

  /* =================== STATS COUNTUP =================== */
  const statNums = document.querySelectorAll('.stat-num[data-target]');
  let statsAnimated = false;

  function animateStats() {
    statNums.forEach(el => {
      const target = parseInt(el.dataset.target);
      const duration = 1600;
      const step = 16;
      const steps = duration / step;
      const increment = target / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        el.textContent = Math.floor(current) + '%';
      }, step);
    });
  }

  const statsBar = document.getElementById('statsBar');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !statsAnimated) {
        statsAnimated = true;
        animateStats();
      }
    });
  }, { threshold: 0.3 });

  if (statsBar) observer.observe(statsBar);

  /* =================== NAVBAR SCROLL EFFECT =================== */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.style.boxShadow = '0 4px 24px rgba(0,0,0,0.18)';
    } else {
      navbar.style.boxShadow = 'none';
    }
  });

  /* =================== LAZY LOAD IMAGES =================== */
  if ('IntersectionObserver' in window) {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
          }
          imageObserver.unobserve(img);
        }
      });
    });
    lazyImages.forEach(img => imageObserver.observe(img));
  }

});