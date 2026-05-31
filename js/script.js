/**
 * CAPITAL RESORT INN - LUXURY HOTEL WEBSITE
 * Premium Vanilla JavaScript
 * No frameworks, no external dependencies
 */

// ============================================
// 1. DOM READY INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all modules
    Preloader.init();
    Navigation.init();
    Parallax.init();
    ScrollReveal.init();
    Testimonials.init();
    Counters.init();
    BackToTop.init();
    Forms.init();
    ImageLoader.init();
});

// ============================================
// 2. PRELOADER MODULE - ENHANCED
// ============================================
const Preloader = {
    init() {
        const preloader = document.querySelector('.preloader');
        if (!preloader) return;
        
        // Prevent scrolling while preloader is active
        document.body.style.overflow = 'hidden';
        
        let preloaderReleased = false;
        let safetyTimeout = null;
        
        const releasePreloader = () => {
            if (preloaderReleased) return;
            preloaderReleased = true;
            
            // Clear safety fallback timer
            if (safetyTimeout) {
                clearTimeout(safetyTimeout);
            }
            
            preloader.classList.add('hidden');
            // Enable scrolling
            document.body.style.overflow = '';
            
            // Trigger hero animations after preloader
            setTimeout(() => {
                document.querySelectorAll('.hero-subtitle, .hero-title, .hero-description, .hero-cta, .hero-scroll').forEach(el => {
                    el.style.animationPlayState = 'running';
                });
            }, 300);
        };
        
        // Safety fallback: force hide preloader after 4 seconds max
        safetyTimeout = setTimeout(releasePreloader, 4000);
        
        // Hide preloader after 1.8 seconds to allow the progress bar to animate beautifully
        setTimeout(releasePreloader, 1800);
        
        // Also release on window load event if it fires
        window.addEventListener('load', releasePreloader);
    }
};

// ============================================
// 3. NAVIGATION MODULE - PREMIUM SCROLL EFFECT
// ============================================
const Navigation = {
    navbar: null,
    menuToggle: null,
    navbarNav: null,
    lastScroll: 0,
    
    init() {
        this.navbar = document.querySelector('.navbar');
        this.menuToggle = document.querySelector('.menu-toggle');
        this.navbarNav = document.querySelector('.navbar-nav');
        
        if (!this.navbar) return;
        
        this.handleScroll();
        this.handleMobileMenu();
        this.handleSmoothScroll();
        this.setActiveNavLink();
    },
    
    handleScroll() {
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            
            // Premium scroll effect - glassmorphism
            if (currentScroll > 100) {
                this.navbar.classList.add('scrolled');
            } else {
                this.navbar.classList.remove('scrolled');
            }
            
            this.lastScroll = currentScroll;
        });
    },
    
    handleMobileMenu() {
        if (!this.menuToggle || !this.navbarNav) return;
        
        this.menuToggle.addEventListener('click', () => {
            this.menuToggle.classList.toggle('active');
            this.navbarNav.classList.toggle('active');
            
            // Prevent body scroll when menu is open
            document.body.style.overflow = this.navbarNav.classList.contains('active') 
                ? 'hidden' : '';
        });
        
        // Close menu when clicking on a link
        const navLinks = this.navbarNav.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.menuToggle.classList.remove('active');
                this.navbarNav.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!this.navbar.contains(e.target) && this.navbarNav.classList.contains('active')) {
                this.menuToggle.classList.remove('active');
                this.navbarNav.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    },
    
    handleSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    e.preventDefault();
                    
                    const navbarHeight = document.querySelector('.navbar').offsetHeight;
                    const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    },
    
    setActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
        
        if (sections.length === 0 || navLinks.length === 0) return;
        
        window.addEventListener('scroll', () => {
            let current = '';
            const scrollPos = window.pageYOffset + 200;
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                
                if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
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
};

// ============================================
// 4. PARALLAX EFFECT MODULE
// ============================================
const Parallax = {
    heroBg: null,
    isTouchDevice: false,
    rafId: null,
    
    init() {
        this.heroBg = document.getElementById('hero-bg');
        if (!this.heroBg) return;
        
        this.isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
        
        // Use requestAnimationFrame for smooth parallax
        this.animate();
    },
    
    animate() {
        if (!this.heroBg) return;
        
        const scrollY = window.pageYOffset;
        const heroHeight = this.heroBg.parentElement.offsetHeight;
        
        // Only apply parallax when hero is in view
        if (scrollY < heroHeight) {
            // Parallax speed - background moves slower than scroll
            const parallaxSpeed = 0.4;
            const yPos = scrollY * parallaxSpeed;
            
            this.heroBg.style.transform = `translateY(${yPos}px)`;
        }
        
        this.rafId = requestAnimationFrame(() => this.animate());
    }
};

// ============================================
// 5. SCROLL REVEAL MODULE
// ============================================
const ScrollReveal = {
    init() {
        const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
        
        if (revealElements.length === 0) return;
        
        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -50px 0px',
            threshold: 0.1
        };
        
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        revealElements.forEach(el => observer.observe(el));
    }
};

// ============================================
// 6. IMAGE LOADER MODULE
// ============================================
const ImageLoader = {
    init() {
        const images = document.querySelectorAll('img[loading="lazy"]');
        
        images.forEach(img => {
            // Add loading class to parent
            const parent = img.closest('.img-loading');
            
            if (img.complete) {
                // Image already loaded
                if (parent) parent.classList.add('img-loaded');
            } else {
                // Wait for load event
                img.addEventListener('load', () => {
                    if (parent) parent.classList.add('img-loaded');
                });
                
                img.addEventListener('error', () => {
                    if (parent) parent.classList.add('img-loaded');
                });
            }
        });
    }
};

// ============================================
// 7. TESTIMONIALS SLIDER MODULE
// ============================================
const Testimonials = {
    slider: null,
    track: null,
    slides: [],
    dots: [],
    prevBtn: null,
    nextBtn: null,
    currentSlide: 0,
    slideCount: 0,
    autoplayInterval: null,
    autoplayDelay: 5000,
    
    init() {
        this.slider = document.querySelector('.testimonials-slider');
        if (!this.slider) return;
        
        this.track = this.slider.querySelector('.testimonials-track');
        this.slides = this.slider.querySelectorAll('.testimonial-slide');
        this.prevBtn = this.slider.querySelector('.testimonial-btn.prev');
        this.nextBtn = this.slider.querySelector('.testimonial-btn.next');
        this.dotsContainer = this.slider.querySelector('.testimonial-dots');
        
        this.slideCount = this.slides.length;
        if (this.slideCount === 0) return;
        
        this.createDots();
        this.addEventListeners();
        this.goToSlide(0);
        this.startAutoplay();
    },
    
    createDots() {
        if (!this.dotsContainer) return;
        
        for (let i = 0; i < this.slideCount; i++) {
            const dot = document.createElement('button');
            dot.classList.add('testimonial-dot');
            dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
            dot.addEventListener('click', () => this.goToSlide(i));
            this.dotsContainer.appendChild(dot);
            this.dots.push(dot);
        }
    },
    
    addEventListeners() {
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => {
                this.prevSlide();
                this.resetAutoplay();
            });
        }
        
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => {
                this.nextSlide();
                this.resetAutoplay();
            });
        }
        
        // Pause autoplay on hover
        this.slider.addEventListener('mouseenter', () => this.stopAutoplay());
        this.slider.addEventListener('mouseleave', () => this.startAutoplay());
        
        // Touch/swipe support
        let touchStartX = 0;
        let touchEndX = 0;
        
        this.slider.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        
        this.slider.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe(touchStartX, touchEndX);
        }, { passive: true });
    },
    
    handleSwipe(startX, endX) {
        const swipeThreshold = 50;
        const diff = startX - endX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                this.nextSlide();
            } else {
                this.prevSlide();
            }
            this.resetAutoplay();
        }
    },
    
    goToSlide(index) {
        if (index < 0) index = this.slideCount - 1;
        if (index >= this.slideCount) index = 0;
        
        this.currentSlide = index;
        
        if (this.track) {
            this.track.style.transform = `translateX(-${index * 100}%)`;
        }
        
        // Update dots
        this.dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
    },
    
    nextSlide() {
        this.goToSlide(this.currentSlide + 1);
    },
    
    prevSlide() {
        this.goToSlide(this.currentSlide - 1);
    },
    
    startAutoplay() {
        this.stopAutoplay();
        this.autoplayInterval = setInterval(() => {
            this.nextSlide();
        }, this.autoplayDelay);
    },
    
    stopAutoplay() {
        if (this.autoplayInterval) {
            clearInterval(this.autoplayInterval);
            this.autoplayInterval = null;
        }
    },
    
    resetAutoplay() {
        this.stopAutoplay();
        this.startAutoplay();
    }
};

// ============================================
// 8. ANIMATED COUNTERS MODULE
// ============================================
const Counters = {
    counters: [],
    animatedCounters: new Set(),
    
    init() {
        this.counters = document.querySelectorAll('[data-counter]');
        if (this.counters.length === 0) return;
        
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.5
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.animatedCounters.has(entry.target)) {
                    this.animatedCounters.add(entry.target);
                    this.animateCounter(entry.target);
                }
            });
        }, observerOptions);
        
        this.counters.forEach(counter => observer.observe(counter));
    },
    
    animateCounter(counter) {
        const target = parseInt(counter.getAttribute('data-counter'));
        const duration = parseInt(counter.getAttribute('data-duration')) || 2000;
        const suffix = counter.getAttribute('data-suffix') || '';
        const prefix = counter.getAttribute('data-prefix') || '';
        
        const startTime = performance.now();
        const startValue = 0;
        
        const updateCounter = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function (ease-out)
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const currentValue = Math.floor(startValue + (target - startValue) * easeOut);
            
            counter.textContent = `${prefix}${currentValue.toLocaleString()}${suffix}`;
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = `${prefix}${target.toLocaleString()}${suffix}`;
            }
        };
        
        requestAnimationFrame(updateCounter);
    }
};

// ============================================
// 9. BACK TO TOP MODULE
// ============================================
const BackToTop = {
    button: null,
    showThreshold: 500,
    
    init() {
        this.button = document.querySelector('.back-to-top');
        if (!this.button) return;
        
        window.addEventListener('scroll', () => this.toggleVisibility());
        this.button.addEventListener('click', () => this.scrollToTop());
    },
    
    toggleVisibility() {
        if (window.pageYOffset > this.showThreshold) {
            this.button.classList.add('visible');
        } else {
            this.button.classList.remove('visible');
        }
    },
    
    scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
};

// ============================================
// 10. FORMS MODULE
// ============================================
const Forms = {
    init() {
        this.handleContactForm();
        this.handleNewsletterForm();
        this.handleBookingForm();
    },
    
    handleContactForm() {
        const form = document.querySelector('.contact-form form');
        if (!form) return;
        
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            if (this.validateForm(form)) {
                this.showNotification('Thank you! Your message has been sent successfully.', 'success');
                form.reset();
            }
        });
    },
    
    handleNewsletterForm() {
        const form = document.querySelector('.newsletter-form');
        if (!form) return;
        
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const emailInput = form.querySelector('input[type="email"]');
            if (emailInput && this.validateEmail(emailInput.value)) {
                this.showNotification('Thank you for subscribing to our newsletter!', 'success');
                form.reset();
            } else {
                this.showNotification('Please enter a valid email address.', 'error');
            }
        });
    },
    
    handleBookingForm() {
        const form = document.querySelector('.booking-form');
        if (!form) return;
        
        // Set minimum date to today
        const dateInputs = form.querySelectorAll('input[type="date"]');
        const today = new Date().toISOString().split('T')[0];
        dateInputs.forEach(input => {
            input.setAttribute('min', today);
        });

        // Pre-select room type from URL query parameter
        const urlParams = new URLSearchParams(window.location.search);
        const roomParam = urlParams.get('room');
        const roomTypeSelect = form.querySelector('#roomType');
        if (roomParam && roomTypeSelect) {
            roomTypeSelect.value = roomParam;
        }
        
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            if (this.validateForm(form)) {
                // Get form values
                const firstName = form.querySelector('#firstName').value;
                const lastName = form.querySelector('#lastName').value;
                const email = form.querySelector('#email').value;
                const phone = form.querySelector('#phone').value;
                const checkIn = form.querySelector('#checkIn').value;
                const checkOut = form.querySelector('#checkOut').value;
                const roomTypeSelect = form.querySelector('#roomType');
                const roomTypeText = roomTypeSelect.options[roomTypeSelect.selectedIndex].text;
                const guestsSelect = form.querySelector('#guests');
                const guestsText = guestsSelect.options[guestsSelect.selectedIndex].text;
                const message = form.querySelector('#message').value;
                
                // Format the message for WhatsApp exactly as shown in the screenshots
                let waMessage = `Name - ${firstName} ${lastName}\n`;
                waMessage += `Email Address - ${email}\n`;
                waMessage += `Phone Number - ${phone}\n`;
                waMessage += `Check in Date - ${checkIn}\n`;
                waMessage += `Check out Date - ${checkOut}\n`;
                waMessage += `Room type - ${roomTypeText}\n`;
                waMessage += `Number of guests - ${guestsText}\n`;
                waMessage += `Special Note - ${message.trim()}`;
                
                // Encode the message
                const encodedMessage = encodeURIComponent(waMessage);
                
                // Construct the WhatsApp URL
                const waUrl = `https://wa.me/94766166222?text=${encodedMessage}`;
                
                // Open WhatsApp in a new tab
                window.open(waUrl, '_blank');
                
                this.showNotification('Redirecting to WhatsApp to complete your reservation...', 'success');
                form.reset();
            }
        });
    },
    
    validateForm(form) {
        let isValid = true;
        const requiredFields = form.querySelectorAll('[required]');
        
        requiredFields.forEach(field => {
            // Remove existing error states
            field.classList.remove('error');
            const existingError = field.parentElement.querySelector('.form-error');
            if (existingError) existingError.remove();
            
            if (!field.value.trim()) {
                isValid = false;
                this.showFieldError(field, 'This field is required');
            } else if (field.type === 'email' && !this.validateEmail(field.value)) {
                isValid = false;
                this.showFieldError(field, 'Please enter a valid email address');
            } else if (field.type === 'tel' && !this.validatePhone(field.value)) {
                isValid = false;
                this.showFieldError(field, 'Please enter a valid phone number');
            }
        });
        
        return isValid;
    },
    
    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    },
    
    validatePhone(phone) {
        const re = /^[\d\s\-\+\(\)]{8,}$/;
        return re.test(phone);
    },
    
    showFieldError(field, message) {
        field.classList.add('error');
        
        const errorElement = document.createElement('span');
        errorElement.classList.add('form-error');
        errorElement.textContent = message;
        errorElement.style.cssText = `
            color: #e74c3c;
            font-size: 0.8rem;
            margin-top: 0.25rem;
            display: block;
        `;
        
        field.parentElement.appendChild(errorElement);
    },
    
    showNotification(message, type = 'success') {
        // Remove existing notifications
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) existingNotification.remove();
        
        const notification = document.createElement('div');
        notification.classList.add('notification', type);
        notification.innerHTML = `
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        `;
        
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            display: flex;
            align-items: center;
            gap: 1rem;
            z-index: 10000;
            animation: slideInRight 0.3s ease;
            max-width: 400px;
            ${type === 'success' 
                ? 'background: #27ae60; color: white;' 
                : 'background: #e74c3c; color: white;'}
        `;
        
        document.body.appendChild(notification);
        
        // Close button
        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.remove();
        });
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease forwards';
            setTimeout(() => notification.remove(), 300);
        }, 5000);
    }
};

// ============================================
// 11. UTILITY FUNCTIONS
// ============================================

// Debounce function for performance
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

// Throttle function for scroll events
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

// Add CSS animations for notifications
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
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
    
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
    
    .form-input.error,
    .form-textarea.error,
    .form-select.error {
        border-color: #e74c3c !important;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: inherit;
        font-size: 1.5rem;
        cursor: pointer;
        opacity: 0.7;
        transition: opacity 0.2s;
    }
    
    .notification-close:hover {
        opacity: 1;
    }
`;
document.head.appendChild(notificationStyles);

// ============================================
// 12. ROOM DETAILS MODAL
// ============================================
const RoomModal = {
    init() {
        const roomCards = document.querySelectorAll('.room-card[data-room]');
        roomCards.forEach(card => {
            const viewBtn = card.querySelector('.btn-view-details');
            if (viewBtn) {
                viewBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    const roomId = card.getAttribute('data-room');
                    this.openModal(roomId);
                });
            }
        });
    },
    
    openModal(roomId) {
        const modal = document.createElement('div');
        modal.classList.add('room-modal');
        modal.innerHTML = `
            <div class="modal-overlay"></div>
            <div class="modal-content">
                <button class="modal-close">&times;</button>
                <div class="modal-body">
                    <h2>Room Details</h2>
                    <p>More information about this room will be displayed here.</p>
                </div>
            </div>
        `;
        
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: center;
        `;
        
        const overlay = modal.querySelector('.modal-overlay');
        overlay.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
        `;
        
        const content = modal.querySelector('.modal-content');
        content.style.cssText = `
            position: relative;
            background: white;
            padding: 2rem;
            border-radius: 8px;
            max-width: 800px;
            width: 90%;
            max-height: 90vh;
            overflow-y: auto;
            animation: modalFadeIn 0.3s ease;
        `;
        
        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';
        
        // Close handlers
        const closeModal = () => {
            modal.remove();
            document.body.style.overflow = '';
        };
        
        modal.querySelector('.modal-close').addEventListener('click', closeModal);
        overlay.addEventListener('click', closeModal);
        
        // Close on escape key
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', handleEscape);
            }
        };
        document.addEventListener('keydown', handleEscape);
    }
};

// Initialize room modal
document.addEventListener('DOMContentLoaded', () => {
    RoomModal.init();
});

// Add modal animation styles
const modalStyles = document.createElement('style');
modalStyles.textContent = `
    @keyframes modalFadeIn {
        from {
            opacity: 0;
            transform: scale(0.9);
        }
        to {
            opacity: 1;
            transform: scale(1);
        }
    }
    
    .modal-close {
        position: absolute;
        top: 1rem;
        right: 1rem;
        background: none;
        border: none;
        font-size: 2rem;
        cursor: pointer;
        color: #333;
        transition: color 0.2s;
    }
    
    .modal-close:hover {
        color: #000;
    }
`;
document.head.appendChild(modalStyles);
