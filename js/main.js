/**
 * 喵汪萌盒 Miaowang Box — Brand Website
 * Scroll animations, navigation, form handling
 */

document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initNavScroll();
  initMobileMenu();
  initSmoothScroll();
  initContactForm();
});

/* ==========================================
   SCROLL REVEAL — Intersection Observer
   ========================================== */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  reveals.forEach((el) => observer.observe(el));
}

/* ==========================================
   NAVIGATION — background on scroll
   ========================================== */
function initNavScroll() {
  const nav = document.getElementById('nav');

  const onScroll = () => {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // initial check
}

/* ==========================================
   MOBILE MENU
   ========================================== */
function initMobileMenu() {
  const toggle = document.getElementById('menuToggle');
  const links = document.querySelector('.nav-links');

  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    links.classList.toggle('open');
    toggle.classList.toggle('active');
  });

  // Close menu when a link is clicked
  links.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.classList.remove('active');
    });
  });
}

/* ==========================================
   SMOOTH SCROLL — offset for fixed nav
   ========================================== */
function initSmoothScroll() {
  // Smooth scrolling for all anchor links is handled by CSS `scroll-behavior: smooth`
  // This adds offset for the fixed navigation
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const navHeight = document.getElementById('nav').offsetHeight;
      const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = targetPosition - navHeight - 16;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    });
  });
}

/* ==========================================
   CONTACT FORM — submit handler
   ========================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    // Simple validation
    if (!data.name || !data.email) {
      showFormMessage('请填写姓名和联系方式', 'error');
      return;
    }

    // Show loading state
    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = '发送中...';
    btn.disabled = true;

    // Submit to FormSubmit.co
    fetch(form.action, {
      method: 'POST',
      body: formData
    })
    .then(response => {
      if (response.ok) {
        showFormMessage('咨询已发送！我们会在 24 小时内回复你', 'success');
        form.reset();
      } else {
        showFormMessage('发送失败，请稍后重试或直接发送邮件至 18239579975@163.com', 'error');
      }
    })
    .catch(() => {
      showFormMessage('网络错误，请稍后重试或直接发送邮件至 18239579975@163.com', 'error');
    })
    .finally(() => {
      btn.textContent = originalText;
      btn.disabled = false;
    });
  });
}

function showFormMessage(message, type) {
  // Remove existing message
  const existing = document.querySelector('.form-message');
  if (existing) existing.remove();

  const msg = document.createElement('div');
  msg.className = `form-message form-message--${type}`;
  msg.textContent = message;

  const form = document.getElementById('contactForm');
  form.appendChild(msg);

  // Auto-dismiss
  setTimeout(() => {
    msg.style.opacity = '0';
    msg.style.transform = 'translateY(-8px)';
    setTimeout(() => msg.remove(), 400);
  }, 4000);
}

/* ==========================================
   PRODUCT IMAGE HOVER — subtle parallax
   ========================================== */
(function initProductHover() {
  const cards = document.querySelectorAll('.product-card');
  cards.forEach((card) => {
    const visual = card.querySelector('.product-visual, .product-visual-sm');
    if (!visual) return;

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      const img = visual.querySelector('.product-img');
      if (img) {
        img.style.transform = `scale(1.04) translate(${x * 8}px, ${y * 8}px)`;
        img.style.transition = 'transform 0.1s ease-out';
      }
    });

    card.addEventListener('mouseleave', () => {
      const img = visual.querySelector('.product-img');
      if (img) {
        img.style.transform = 'scale(1) translate(0, 0)';
        img.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
      }
    });
  });
})();

/* ==========================================
   PARALLAX — hero background subtle movement
   ========================================== */
(function initHeroParallax() {
  const hero = document.querySelector('.hero');
  const bg = document.querySelector('.hero-bg');
  if (!hero || !bg) return;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const heroHeight = hero.offsetHeight;

    if (scrollY < heroHeight) {
      const offset = scrollY * 0.4;
      bg.style.transform = `translateY(${offset}px)`;
    }
  }, { passive: true });
})();
