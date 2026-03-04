// ===== LOVING HOMES - JavaScript محسّن بالكامل =====

document.addEventListener('DOMContentLoaded', function() {
  // Initialize all functions
  initLoader();
  initMobileMenu();
  initScrollTop();
  initScrollReveal();
  initFormValidation();
  initSmoothScroll();
  initCardInteractions();
  initGalleryCards();
  initThemeToggle();
  initLightbox();
  initNewsletterForm();
  initTooltips();
  initCounters();
  initImageLazyLoading();
  initFormValidation();
  
  // تحديث سنة حقوق النشر تلقائياً
  updateCopyrightYear();
});

// ===== Loader Animation =====
function initLoader() {
  const loader = document.querySelector('.loader');
  if (loader) {
    setTimeout(() => {
      loader.classList.add('hide');
    }, 1500);
  }
}

// ===== Mobile Menu Toggle =====
function initMobileMenu() {
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const navbar = document.querySelector('.navbar');
  
  if (menuBtn && navbar) {
    menuBtn.addEventListener('click', function() {
      navbar.classList.toggle('active');
      
      const icon = menuBtn.querySelector('i');
      if (navbar.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
      } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    });
    
    document.addEventListener('click', function(e) {
      if (!menuBtn.contains(e.target) && !navbar.contains(e.target)) {
        navbar.classList.remove('active');
        const icon = menuBtn.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      }
    });
    
    const navLinks = navbar.querySelectorAll('a');
    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        navbar.classList.remove('active');
        const icon = menuBtn.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      });
    });
  }
}

// ===== Scroll to Top Button =====
function initScrollTop() {
  const scrollTopBtn = document.querySelector('.scroll-top');
  
  if (scrollTopBtn) {
    window.addEventListener('scroll', function() {
      if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('show');
      } else {
        scrollTopBtn.classList.remove('show');
      }
    });
    
    scrollTopBtn.addEventListener('click', function() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
}

// ===== Scroll Reveal Animation =====
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  
  if (revealElements.length > 0) {
    const revealOnScroll = function() {
      const windowHeight = window.innerHeight;
      const revealPoint = 150;
      
      revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        
        if (elementTop < windowHeight - revealPoint) {
          element.classList.add('active');
        }
      });
    };
    
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();
  }
}

// ===== Form Validation =====
function initFormValidation() {
  const form = document.querySelector('.form-bath form');
  const successMessage = document.querySelector('.form-success');
  
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const nameInput = form.querySelector('input[type="text"]');
      const petTypeSelect = form.querySelector('select');
      const dateInput = form.querySelector('input[type="date"]');
      const messageTextarea = form.querySelector('textarea');
      
      const name = nameInput ? nameInput.value.trim() : '';
      const petType = petTypeSelect ? petTypeSelect.value : '';
      const date = dateInput ? dateInput.value : '';
      const message = messageTextarea ? messageTextarea.value.trim() : '';
      
      let isValid = true;
      let errors = [];
      
      if (!name) {
        isValid = false;
        errors.push('الرجاء إدخال اسمك');
      }
      
      if (!petType || petType === '') {
        isValid = false;
        errors.push('الرجاء اختيار نوع الحيوان الأليف');
      }
      
      if (!date) {
        isValid = false;
        errors.push('الرجاء اختيار تاريخ الإقامة');
      }
      
      if (isValid) {
        if (successMessage) {
          successMessage.classList.add('show');
          form.reset();
          
          setTimeout(() => {
            successMessage.classList.remove('show');
          }, 5000);
        }
        
        console.log('Form Submitted:', { name, petType, date, message });
        showNotification('success', 'تم إرسال طلبك بنجاح! سنتواصل معك قريباً.');
      } else {
        showNotification('error', 'الرجاء ملء جميع الحقول المطلوبة:\n' + errors.join('\n'));
      }
    });
    
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
      input.addEventListener('blur', function() {
        if (this.value.trim() === '' || (this.tagName === 'SELECT' && (this.value === '' || this.value === 'نوع الحيوان الأليف'))) {
          this.style.borderColor = '#e74c3c';
        } else {
          this.style.borderColor = '';
        }
      });
      
      input.addEventListener('focus', function() {
        this.style.borderColor = '#f7b731';
      });
    });
  }
}

// ===== Smooth Scroll for Navigation =====
function initSmoothScroll() {
  const navLinks = document.querySelectorAll('.navbar a[href^="#"]');
  
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      
      if (targetId !== '#') {
        e.preventDefault();
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
          const header = document.querySelector('.header');
          const headerHeight = header ? header.offsetHeight : 0;
          const targetPosition = targetElement.offsetTop - headerHeight - 20;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });
}

// ===== Card Hover Interactions =====
function initCardInteractions() {
  const facilityCards = document.querySelectorAll('.facility-card');
  facilityCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translate(-4px, -4px)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = '';
    });
  });
  
  const pricingCards = document.querySelectorAll('.pricing-card');
  pricingCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      if (!this.classList.contains('premium-card')) {
        this.style.transform = 'translateY(-10px)';
      }
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = '';
    });
  });
  
  const extraFeatures = document.querySelectorAll('.extra-feature');
  extraFeatures.forEach(feature => {
    feature.addEventListener('click', function() {
      extraFeatures.forEach(f => f.classList.remove('active'));
      this.classList.add('active');
      console.log('Feature selected:', this.textContent.trim());
    });
  });
  
  const customBtn = document.querySelector('.btn-custom');
  if (customBtn) {
    customBtn.addEventListener('click', function(e) {
      e.preventDefault();
      
      this.style.transform = 'translateY(4px)';
      setTimeout(() => {
        this.style.transform = '';
      }, 150);
      
      const contactSection = document.querySelector('.contact-block, #contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.location.href = 'contact.html';
      }
    });
  }
}

// ===== Gallery Cards Interactive =====
function initGalleryCards() {
  const galleryCards = document.querySelectorAll('.bath-image-card');
  
  galleryCards.forEach(card => {
    card.addEventListener('click', function() {
      const titleElement = this.querySelector('p');
      const pathElement = this.querySelector('.bath-path');
      
      const title = titleElement ? titleElement.textContent : 'صورة';
      const path = pathElement ? pathElement.textContent : 'BATH: /images/';
      
      console.log('Gallery item clicked:', title, path);
      showImageModal(title, path);
    });
  });
}

// ===== Image Modal =====
function showImageModal(title, path) {
  const existingModal = document.querySelector('.modal');
  if (existingModal) {
    existingModal.remove();
  }
  
  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-labelledby', 'modal-title');
  
  modal.innerHTML = `
    <div class="modal-content">
      <span class="modal-close" aria-label="إغلاق">&times;</span>
      <h3 id="modal-title">${title}</h3>
      <p style="text-align: center; color: #666; margin-bottom: 20px;">
        <i class="fas fa-image" style="font-size: 4rem; color: #ccc; margin-bottom: 15px; display: block;"></i>
        مسار الصورة: ${path}
      </p>
      <p style="text-align: center; color: #888; font-size: 0.9rem;">
        قم بوضع صورتك في المسار المحدد أعلاه
      </p>
    </div>
  `;
  
  document.body.appendChild(modal);
  
  const closeBtn = modal.querySelector('.modal-close');
  closeBtn.addEventListener('click', function() {
    modal.classList.remove('active');
    setTimeout(() => modal.remove(), 300);
  });
  
  modal.addEventListener('click', function(e) {
    if (e.target === modal) {
      modal.classList.remove('active');
      setTimeout(() => modal.remove(), 300);
    }
  });
  
  setTimeout(() => modal.classList.add('active'), 10);
}

// ===== Navbar scroll effect =====
window.addEventListener('scroll', function() {
  const header = document.querySelector('.header');
  if (header) {
    if (window.pageYOffset > 100) {
      header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
    } else {
      header.style.boxShadow = 'none';
    }
  }
});

// ===== Feature tags animation =====
const featureTags = document.querySelectorAll('.feature-tags span');
featureTags.forEach((tag, index) => {
  tag.style.animationDelay = `${index * 0.1}s`;
  tag.classList.add('reveal');
});

// ===== Date input min =====
const dateInput = document.querySelector('input[type="date"]');
if (dateInput) {
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);
}

// ===== Keyboard navigation =====
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    const modal = document.querySelector('.modal.active');
    if (modal) {
      modal.classList.remove('active');
      setTimeout(() => modal.remove(), 300);
    }
    
    const lightbox = document.getElementById('lightbox');
    if (lightbox && lightbox.classList.contains('active')) {
      closeLightbox();
    }
    
    const navbar = document.querySelector('.navbar.active');
    if (navbar) {
      navbar.classList.remove('active');
      const menuBtn = document.querySelector('.mobile-menu-btn');
      if (menuBtn) {
        const icon = menuBtn.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      }
    }
  }
  
  // التنقل بين الصور في الـ Lightbox
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    const lightbox = document.getElementById('lightbox');
    if (lightbox && lightbox.classList.contains('active')) {
      e.preventDefault();
      if (e.key === 'ArrowLeft') {
        navigateLightbox(-1);
      } else {
        navigateLightbox(1);
      }
    }
  }
});

// ===== ✅ دالة الثيم الرئيسية (محسّنة وبسيطة) =====
function initThemeToggle() {
  // البحث عن زر الثيم أو إنشاؤه
  let themeToggle = document.getElementById('themeToggle');
  
  if (!themeToggle) {
    const header = document.querySelector('.header');
    if (header) {
      themeToggle = document.createElement('button');
      themeToggle.className = 'theme-toggle';
      themeToggle.id = 'themeToggle';
      themeToggle.setAttribute('aria-label', 'تبديل الوضع الداكن/الفاتح');
      
      const mobileMenuBtn = header.querySelector('.mobile-menu-btn');
      if (mobileMenuBtn) {
        mobileMenuBtn.insertAdjacentElement('afterend', themeToggle);
      } else {
        header.insertBefore(themeToggle, header.firstChild);
      }
    }
  }
  
  if (!themeToggle) return;
  
  // التحقق من التفضيل المخزن
  const savedTheme = localStorage.getItem('theme');
  
  // تطبيق الثيم المحفوظ
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    themeToggle.setAttribute('aria-label', 'التبديل إلى الوضع الفاتح');
  } else {
    // الوضع الافتراضي فاتح
    document.body.classList.remove('dark-mode');
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    themeToggle.setAttribute('aria-label', 'التبديل إلى الوضع الغامق');
  }
  
  // عند الضغط على الزر
  themeToggle.addEventListener('click', function() {
    // التبديل بين الكلاس
    document.body.classList.toggle('dark-mode');
    
    // التحقق من الوضع الحالي
    const isDark = document.body.classList.contains('dark-mode');
    
    if (isDark) {
      // أصبح غامق
      themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
      themeToggle.setAttribute('aria-label', 'التبديل إلى الوضع الفاتح');
      localStorage.setItem('theme', 'dark');
      console.log('✓ تم التبديل إلى الوضع الغامق');
    } else {
      // أصبح فاتح
      themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
      themeToggle.setAttribute('aria-label', 'التبديل إلى الوضع الغامق');
      localStorage.setItem('theme', 'light');
      console.log('✓ تم التبديل إلى الوضع الفاتح');
    }
    
    // تأثير بسيط على الزر
    themeToggle.style.transform = 'scale(0.9)';
    setTimeout(() => {
      themeToggle.style.transform = '';
    }, 150);
  });
}

// ===== Lightbox for Images =====
let currentImageIndex = 0;
let galleryImages = [];

function initLightbox() {
  // جمع جميع الصور في المعرض
  const galleryItems = document.querySelectorAll('.gallery-item img, .service-image img, .bath-slot img, .map-bath img, .facility-card img, .bath-image-card img');
  
  galleryItems.forEach((img, index) => {
    img.addEventListener('click', function(e) {
      e.stopPropagation();
      openLightbox(index);
    });
  });
  
  // إضافة أزرار التنقل للـ Lightbox
  createLightboxNavigation();
}

function createLightboxNavigation() {
  // التحقق من وجود الـ Lightbox أصلاً
  let lightbox = document.getElementById('lightbox');
  
  if (!lightbox) {
    lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.id = 'lightbox';
    lightbox.setAttribute('onclick', 'closeLightbox()');
    
    lightbox.innerHTML = `
      <span class="lightbox-close" onclick="closeLightbox()">&times;</span>
      <img class="lightbox-content" id="lightbox-img">
      <div class="lightbox-caption" id="lightbox-caption"></div>
      <div class="lightbox-nav">
        <button class="lightbox-nav-btn prev" onclick="navigateLightbox(-1)" aria-label="الصورة السابقة">
          <i class="fas fa-chevron-right"></i>
        </button>
        <button class="lightbox-nav-btn next" onclick="navigateLightbox(1)" aria-label="الصورة التالية">
          <i class="fas fa-chevron-left"></i>
        </button>
      </div>
    `;
    
    document.body.appendChild(lightbox);
  }
}

function openLightbox(index) {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  
  if (!lightbox) return;
  
  // جمع جميع الصور في الصفحة
  galleryImages = [];
  document.querySelectorAll('.gallery-item img, .service-image img, .bath-slot img, .map-bath img, .facility-card img, .bath-image-card img').forEach(img => {
    galleryImages.push({
      src: img.src,
      alt: img.alt || 'صورة من الفندق'
    });
  });
  
  if (galleryImages.length > 0) {
    currentImageIndex = Math.min(index, galleryImages.length - 1);
    lightboxImg.src = galleryImages[currentImageIndex].src;
    lightboxCaption.textContent = galleryImages[currentImageIndex].alt;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function navigateLightbox(direction) {
  if (galleryImages.length === 0) return;
  
  currentImageIndex = (currentImageIndex + direction + galleryImages.length) % galleryImages.length;
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  
  if (lightboxImg && galleryImages[currentImageIndex]) {
    lightboxImg.src = galleryImages[currentImageIndex].src;
    lightboxCaption.textContent = galleryImages[currentImageIndex].alt;
  }
}

// ===== Newsletter Form =====
function initNewsletterForm() {
  const newsletterForms = document.querySelectorAll('.newsletter-form');
  
  newsletterForms.forEach(form => {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const emailInput = this.querySelector('input[type="email"]');
      const email = emailInput ? emailInput.value.trim() : '';
      
      if (email && isValidEmail(email)) {
        showNotification('success', 'تم اشتراكك بنجاح في النشرة البريدية!');
        emailInput.value = '';
      } else {
        showNotification('error', 'الرجاء إدخال بريد إلكتروني صحيح');
      }
    });
  });
}

// ===== Validate Email =====
function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// ===== Show Notification =====
function showNotification(type, message) {
  // إنشاء عنصر الإشعار
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  
  const icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';
  
  notification.innerHTML = `
    <i class="fas ${icon}"></i>
    <p>${message}</p>
  `;
  
  document.body.appendChild(notification);
  
  // إظهار الإشعار
  setTimeout(() => {
    notification.classList.add('show');
  }, 10);
  
  // إخفاء الإشعار بعد 3 ثوان
  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 3000);
}

// ===== Tooltips =====
function initTooltips() {
  const tooltipElements = document.querySelectorAll('[data-tooltip]');
  
  tooltipElements.forEach(element => {
    element.addEventListener('mouseenter', function(e) {
      const tooltipText = this.getAttribute('data-tooltip');
      
      const tooltip = document.createElement('div');
      tooltip.className = 'tooltip';
      tooltip.textContent = tooltipText;
      
      document.body.appendChild(tooltip);
      
      const rect = this.getBoundingClientRect();
      tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
      tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
      
      this.tooltip = tooltip;
    });
    
    element.addEventListener('mouseleave', function() {
      if (this.tooltip) {
        this.tooltip.remove();
        this.tooltip = null;
      }
    });
  });
}

// ===== Counters Animation =====
function initCounters() {
  const counters = document.querySelectorAll('.counter');
  
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target') || counter.textContent);
    const duration = 2000; // 2 seconds
    const step = target / (duration / 16); // 60fps
    let current = 0;
    
    const updateCounter = () => {
      current += step;
      if (current < target) {
        counter.textContent = Math.round(current);
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target;
      }
    };
    
    // بدء العد عند ظهور العنصر
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          updateCounter();
          observer.unobserve(entry.target);
        }
      });
    });
    
    observer.observe(counter);
  });
}

// ===== Image Lazy Loading =====
function initImageLazyLoading() {
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          const src = img.getAttribute('data-src');
          
          if (src) {
            img.src = src;
            img.removeAttribute('data-src');
          }
          
          observer.unobserve(img);
        }
      });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
      imageObserver.observe(img);
    });
  } else {
    // Fallback للمتصفحات القديمة
    document.querySelectorAll('img[data-src]').forEach(img => {
      img.src = img.getAttribute('data-src');
      img.removeAttribute('data-src');
    });
  }
}

// ===== Update Copyright Year =====
function updateCopyrightYear() {
  const yearElements = document.querySelectorAll('.current-year');
  const currentYear = new Date().getFullYear();
  
  yearElements.forEach(element => {
    element.textContent = currentYear;
  });
}

// ===== ترحيب في الكونسول =====
console.log('%c🐕 LOVING HOMES - فندق الكلاب الفاخر', 'font-size: 20px; font-weight: bold; color: #24433d;');
console.log('%c✓ تم تحميل JavaScript بنجاح', 'font-size: 14px; color: #27ae60;');
console.log('%c✓ خاصية تغيير الثيم مفعلة', 'font-size: 14px; color: #27ae60;');
console.log('%c✓ خاصية Lightbox مفعلة', 'font-size: 14px; color: #27ae60;');
console.log('%c✓ جميع التحسينات تم تطبيقها', 'font-size: 14px; color: #27ae60;');