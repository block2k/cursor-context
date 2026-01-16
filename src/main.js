/**
 * Hope Nigeria Foundation - Main JavaScript File
 * Handles all interactive functionality for the non-profit website
 */

// ============================================
// DOM CONTENT LOADED
// ============================================
document.addEventListener('DOMContentLoaded', function() {
  initMobileNav();
  initSmoothScroll();
  initHeaderScroll();
  initCounterAnimation();
  initBackToTop();
  initScrollAnimations();
  initDonationForm();
  initContactForm();
  initNewsletterForm();
  initActiveNavLink();
});

// ============================================
// MOBILE NAVIGATION
// ============================================
function initMobileNav() {
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!hamburger || !navMenu) return;

  // Toggle mobile menu on hamburger click
  hamburger.addEventListener('click', function() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    // Prevent body scroll when menu is open
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
  });

  // Close mobile menu when a nav link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // Close mobile menu when clicking outside
  document.addEventListener('click', function(e) {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
}

// ============================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================
function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');
  
  links.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      
      // Skip if it's just "#"
      if (href === '#') return;
      
      const target = document.querySelector(href);
      
      if (target) {
        e.preventDefault();
        
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// ============================================
// HEADER SCROLL EFFECT
// ============================================
function initHeaderScroll() {
  const header = document.getElementById('header');
  
  if (!header) return;

  // Initial check for page refresh mid-scroll
  if (window.scrollY > 100) {
    header.classList.add('scrolled');
  }

  // Add scroll event listener
  window.addEventListener('scroll', function() {
    if (window.scrollY > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

// ============================================
// ANIMATED NUMBER COUNTER
// ============================================
function initCounterAnimation() {
  const counters = document.querySelectorAll('[data-count]');
  
  if (counters.length === 0) return;

  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.5
  };

  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        animateCounter(counter);
        observer.unobserve(counter);
      }
    });
  }, observerOptions);

  counters.forEach(counter => {
    counterObserver.observe(counter);
  });
}

/**
 * Animate a single counter element
 * @param {HTMLElement} counter - The counter element to animate
 */
function animateCounter(counter) {
  const target = parseInt(counter.getAttribute('data-count'));
  const duration = 2000; // 2 seconds
  const frameDuration = 1000 / 60; // 60fps
  const totalFrames = Math.round(duration / frameDuration);
  
  let frame = 0;
  
  const counterAnimation = setInterval(() => {
    frame++;
    const progress = easeOutQuart(frame / totalFrames);
    const currentValue = Math.round(target * progress);
    
    counter.textContent = formatNumber(currentValue);
    
    if (frame === totalFrames) {
      clearInterval(counterAnimation);
      counter.textContent = formatNumber(target);
    }
  }, frameDuration);
}

/**
 * Easing function for smooth animation
 * @param {number} x - Progress value between 0 and 1
 * @returns {number} - Eased value
 */
function easeOutQuart(x) {
  return 1 - Math.pow(1 - x, 4);
}

/**
 * Format number with commas for thousands
 * @param {number} num - Number to format
 * @returns {string} - Formatted number string
 */
function formatNumber(num) {
  if (num >= 1000) {
    return num.toLocaleString();
  }
  return num.toString();
}

// ============================================
// BACK TO TOP BUTTON
// ============================================
function initBackToTop() {
  const backToTopBtn = document.getElementById('backToTop');
  
  if (!backToTopBtn) return;

  // Show/hide button based on scroll position
  window.addEventListener('scroll', function() {
    if (window.scrollY > 500) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  // Scroll to top when clicked
  backToTopBtn.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
function initScrollAnimations() {
  // Add animation class to elements that should animate on scroll
  const animateElements = document.querySelectorAll(
    '.program-card, .team-card, .impact-card, .feature, .donation-item, .contact-item'
  );

  animateElements.forEach(el => {
    el.classList.add('animate-on-scroll');
  });

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -100px 0px',
    threshold: 0.1
  };

  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
      }
    });
  }, observerOptions);

  animateElements.forEach(el => {
    scrollObserver.observe(el);
  });
}

// ============================================
// ACTIVE NAVIGATION LINK
// ============================================
function initActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if (sections.length === 0 || navLinks.length === 0) return;

  window.addEventListener('scroll', function() {
    let current = '';
    const headerHeight = document.querySelector('.header').offsetHeight;

    sections.forEach(section => {
      const sectionTop = section.offsetTop - headerHeight - 100;
      const sectionHeight = section.offsetHeight;

      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

// ============================================
// DONATION FORM HANDLING
// ============================================
function initDonationForm() {
  const donateForm = document.getElementById('donateForm');
  const amountBtns = document.querySelectorAll('.amount-btn');
  const customAmountDiv = document.querySelector('.custom-amount');
  
  if (!donateForm) return;

  let selectedAmount = 25000; // Default amount

  // Handle amount button clicks
  amountBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      // Remove active class from all buttons
      amountBtns.forEach(b => b.classList.remove('active'));
      
      // Add active class to clicked button
      this.classList.add('active');
      
      const amount = this.getAttribute('data-amount');
      
      if (amount === 'custom') {
        // Show custom amount input
        if (customAmountDiv) {
          customAmountDiv.style.display = 'block';
        }
      } else {
        // Hide custom amount input
        if (customAmountDiv) {
          customAmountDiv.style.display = 'none';
        }
        selectedAmount = parseInt(amount);
      }
    });
  });

  // Handle form submission
  donateForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = {
      amount: selectedAmount,
      name: document.getElementById('donorName').value,
      email: document.getElementById('donorEmail').value,
      phone: document.getElementById('donorPhone').value,
      type: document.querySelector('input[name="donationType"]:checked').value
    };

    // Check for custom amount
    const customAmountInput = document.getElementById('customAmount');
    if (customAmountInput && customAmountInput.value) {
      formData.amount = parseInt(customAmountInput.value);
    }

    // Simulate form submission (replace with actual payment integration)
    showNotification('Thank you for your generous donation! You will be redirected to payment.', 'success');
    
    // Reset form after submission
    setTimeout(() => {
      donateForm.reset();
      amountBtns.forEach(b => b.classList.remove('active'));
      amountBtns[2].classList.add('active'); // Reset to default
      if (customAmountDiv) {
        customAmountDiv.style.display = 'none';
      }
    }, 2000);
  });
}

// ============================================
// CONTACT FORM HANDLING
// ============================================
function initContactForm() {
  const contactForm = document.getElementById('contactForm');
  
  if (!contactForm) return;

  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = {
      firstName: document.getElementById('firstName').value,
      lastName: document.getElementById('lastName').value,
      email: document.getElementById('email').value,
      subject: document.getElementById('subject').value,
      message: document.getElementById('message').value
    };

    // Validate form
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.subject || !formData.message) {
      showNotification('Please fill in all required fields.', 'error');
      return;
    }

    // Simulate form submission
    showNotification('Thank you for your message! We will get back to you soon.', 'success');
    
    // Reset form
    contactForm.reset();
  });
}

// ============================================
// NEWSLETTER FORM HANDLING
// ============================================
function initNewsletterForm() {
  const newsletterForm = document.getElementById('newsletterForm');
  
  if (!newsletterForm) return;

  newsletterForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const emailInput = newsletterForm.querySelector('input[type="email"]');
    const email = emailInput.value;

    // Basic email validation
    if (!email || !isValidEmail(email)) {
      showNotification('Please enter a valid email address.', 'error');
      return;
    }

    // Simulate subscription
    showNotification('Thank you for subscribing to our newsletter!', 'success');
    
    // Reset form
    emailInput.value = '';
  });
}

/**
 * Validate email format
 * @param {string} email - Email address to validate
 * @returns {boolean} - Whether email is valid
 */
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// ============================================
// NOTIFICATION SYSTEM
// ============================================
function showNotification(message, type = 'info') {
  // Remove existing notification if any
  const existingNotification = document.querySelector('.notification');
  if (existingNotification) {
    existingNotification.remove();
  }

  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
    <div class="notification-content">
      <i class="fas ${getNotificationIcon(type)}"></i>
      <span>${message}</span>
    </div>
    <button class="notification-close" onclick="this.parentElement.remove()">
      <i class="fas fa-times"></i>
    </button>
  `;

  // Add styles
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    max-width: 400px;
    padding: 16px 20px;
    background: ${type === 'success' ? '#008751' : type === 'error' ? '#dc3545' : '#0066cc'};
    color: white;
    border-radius: 8px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    z-index: 10000;
    animation: slideInRight 0.3s ease;
  `;

  // Add animation keyframes if not exists
  if (!document.getElementById('notification-styles')) {
    const style = document.createElement('style');
    style.id = 'notification-styles';
    style.textContent = `
      @keyframes slideInRight {
        from {
          opacity: 0;
          transform: translateX(100px);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }
      .notification-content {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .notification-close {
        background: transparent;
        border: none;
        color: white;
        cursor: pointer;
        padding: 4px;
        opacity: 0.8;
        transition: opacity 0.2s;
      }
      .notification-close:hover {
        opacity: 1;
      }
    `;
    document.head.appendChild(style);
  }

  // Add to DOM
  document.body.appendChild(notification);

  // Auto remove after 5 seconds
  setTimeout(() => {
    if (notification.parentElement) {
      notification.style.animation = 'slideInRight 0.3s ease reverse';
      setTimeout(() => notification.remove(), 300);
    }
  }, 5000);
}

/**
 * Get icon class for notification type
 * @param {string} type - Notification type
 * @returns {string} - Font Awesome icon class
 */
function getNotificationIcon(type) {
  const icons = {
    success: 'fa-check-circle',
    error: 'fa-exclamation-circle',
    warning: 'fa-exclamation-triangle',
    info: 'fa-info-circle'
  };
  return icons[type] || icons.info;
}

// ============================================
// PARALLAX EFFECT (Optional Enhancement)
// ============================================
function initParallax() {
  const hero = document.querySelector('.hero');
  
  if (!hero) return;

  window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const rate = scrolled * 0.5;
    
    if (scrolled < window.innerHeight) {
      hero.style.backgroundPositionY = `${rate}px`;
    }
  });
}

// ============================================
// LAZY LOADING IMAGES (Performance Optimization)
// ============================================
function initLazyLoading() {
  const images = document.querySelectorAll('img[data-src]');
  
  if (images.length === 0) return;

  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        observer.unobserve(img);
      }
    });
  }, { rootMargin: '100px' });

  images.forEach(img => {
    imageObserver.observe(img);
  });
}

// ============================================
// TYPING EFFECT FOR HERO (Optional Enhancement)
// ============================================
function initTypingEffect() {
  const typingElement = document.querySelector('.typing-text');
  
  if (!typingElement) return;

  const texts = ['Transforming Lives', 'Building Communities', 'Creating Hope'];
  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const currentText = texts[textIndex];
    
    if (isDeleting) {
      typingElement.textContent = currentText.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingElement.textContent = currentText.substring(0, charIndex + 1);
      charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentText.length) {
      typeSpeed = 2000; // Pause at end
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
      typeSpeed = 500; // Pause before next word
    }

    setTimeout(type, typeSpeed);
  }

  type();
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Debounce function for performance optimization
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} - Debounced function
 */
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Throttle function for scroll events
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {Function} - Throttled function
 */
function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// Log initialization
console.log('Hope Nigeria Foundation website initialized successfully.');
