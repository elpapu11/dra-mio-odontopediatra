/**
 * DRA. MIO — Landing Demo JavaScript
 * Smooth scroll, mobile menu, FAQ animations, scroll reveal
 */

// ---- Mobile Menu Toggle ----
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  menu.classList.toggle('active');
  document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : '';
}

// ---- Smooth Scroll for Anchor Links ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const headerHeight = document.querySelector('.header').offsetHeight;
      const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// ---- Scroll Reveal Animation ----
const revealElements = document.querySelectorAll(
  '.card, .split-layout, .guide-card, .faq-item, .section-header, .cta-box, .hero-content, .hero-visual'
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      // Add stagger delay for grouped elements
      const delay = index * 60;
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -40px 0px'
});

revealElements.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  revealObserver.observe(el);
});

// ---- FAQ Smooth Animation ----
document.querySelectorAll('.faq-item').forEach(item => {
  const summary = item.querySelector('.faq-question');
  const answer = item.querySelector('.faq-answer');
  
  // Set initial closed state
  if (!item.hasAttribute('open')) {
    answer.style.maxHeight = '0';
    answer.style.overflow = 'hidden';
    answer.style.paddingBottom = '0';
    answer.style.opacity = '0';
    answer.style.transition = 'max-height 0.3s ease, opacity 0.3s ease, padding 0.3s ease';
  }
  
  summary.addEventListener('click', (e) => {
    e.preventDefault();
    const isOpen = item.hasAttribute('open');
    
    // Close all other FAQ items
    document.querySelectorAll('.faq-item[open]').forEach(openItem => {
      if (openItem !== item) {
        const openAnswer = openItem.querySelector('.faq-answer');
        openAnswer.style.maxHeight = '0';
        openAnswer.style.paddingBottom = '0';
        openAnswer.style.opacity = '0';
        openItem.removeAttribute('open');
      }
    });
    
    if (isOpen) {
      // Close this item
      answer.style.maxHeight = '0';
      answer.style.paddingBottom = '0';
      answer.style.opacity = '0';
      item.removeAttribute('open');
    } else {
      // Open this item
      item.setAttribute('open', '');
      answer.style.maxHeight = answer.scrollHeight + 30 + 'px';
      answer.style.paddingBottom = '1.25rem';
      answer.style.opacity = '1';
    }
  });
});

// ---- Header Shadow on Scroll ----
const header = document.querySelector('.header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 10) {
    header.style.boxShadow = '0 2px 16px rgba(47, 47, 47, 0.08)';
  } else {
    header.style.boxShadow = 'none';
  }
  
  lastScroll = currentScroll;
});

// ---- WhatsApp Button Visibility ----
const whatsappBtn = document.querySelector('.whatsapp-sticky');
let whatsappVisible = false;

const whatsappObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      whatsappBtn.style.opacity = '0';
      whatsappBtn.style.pointerEvents = 'none';
      whatsappVisible = false;
    } else {
      whatsappBtn.style.opacity = '1';
      whatsappBtn.style.pointerEvents = 'all';
      whatsappVisible = true;
    }
  });
}, {
  threshold: 0.1
});

// Observe the footer to hide WhatsApp button when at bottom
const footer = document.querySelector('.footer');
if (footer) {
  whatsappObserver.observe(footer);
}

// ---- Hero Entrance Animation ----
window.addEventListener('load', () => {
  const heroContent = document.querySelector('.hero-content');
  const heroVisual = document.querySelector('.hero-visual');
  
  if (heroContent) {
    heroContent.style.opacity = '0';
    heroContent.style.transform = 'translateY(30px)';
    heroContent.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    
    setTimeout(() => {
      heroContent.style.opacity = '1';
      heroContent.style.transform = 'translateY(0)';
    }, 100);
  }
  
  if (heroVisual) {
    heroVisual.style.opacity = '0';
    heroVisual.style.transform = 'translateY(30px) scale(0.98)';
    heroVisual.style.transition = 'opacity 1s ease 0.2s, transform 1s ease 0.2s';
    
    setTimeout(() => {
      heroVisual.style.opacity = '1';
      heroVisual.style.transform = 'translateY(0) scale(1)';
    }, 200);
  }
});

// ---- Card Hover Sound Effect (optional, visual feedback) ----
document.querySelectorAll('.card, .guide-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
  });
});

// ---- Close mobile menu on escape key ----
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const menu = document.getElementById('mobileMenu');
    if (menu.classList.contains('active')) {
      toggleMenu();
    }
  }
});
