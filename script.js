// ========================================
// DrawToEdit Landing Page - Interactive Features
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all features
    initMobileMenu();
    initPricingToggle();
    initFAQ();
    initScrollAnimations();
    initSmoothScroll();
    initNavbarScroll();
});

// ========================================
// Mobile Menu Toggle
// ========================================
function initMobileMenu() {
    const toggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navCta = document.querySelector('.nav-cta');

    if (!toggle) return;

    toggle.addEventListener('click', function() {
        toggle.classList.toggle('active');
        navLinks?.classList.toggle('active');
        navCta?.classList.toggle('active');

        // Animate hamburger icon
        const spans = toggle.querySelectorAll('span');
        if (toggle.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translateY(7px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translateY(-7px)';
        } else {
            spans[0].style.transform = '';
            spans[1].style.opacity = '';
            spans[2].style.transform = '';
        }
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            toggle.classList.remove('active');
            navLinks?.classList.remove('active');
            navCta?.classList.remove('active');

            const spans = toggle.querySelectorAll('span');
            spans[0].style.transform = '';
            spans[1].style.opacity = '';
            spans[2].style.transform = '';
        });
    });
}

// ========================================
// Pricing Toggle (Monthly/Annual)
// ========================================
function initPricingToggle() {
    const toggleSwitch = document.getElementById('pricing-toggle');
    const prices = document.querySelectorAll('.price');

    if (!toggleSwitch) return;

    let isAnnual = false;

    toggleSwitch.addEventListener('click', function() {
        isAnnual = !isAnnual;
        toggleSwitch.classList.toggle('active');

        prices.forEach(price => {
            const monthlyPrice = price.getAttribute('data-monthly');
            const annualPrice = price.getAttribute('data-annual');

            if (monthlyPrice && annualPrice) {
                // Animate price change
                price.style.transform = 'scale(0.95)';
                price.style.opacity = '0.5';

                setTimeout(() => {
                    price.textContent = '$' + (isAnnual ? annualPrice : monthlyPrice);
                    price.style.transform = 'scale(1)';
                    price.style.opacity = '1';
                }, 150);
            }
        });
    });
}

// ========================================
// FAQ Accordion
// ========================================
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
            });

            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

// ========================================
// Scroll Animations
// ========================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Animate elements on scroll
    const animateElements = document.querySelectorAll(`
        .feature-card,
        .step,
        .pricing-card,
        .testimonial-card,
        .faq-item
    `);

    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
}

// ========================================
// Smooth Scroll
// ========================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');

            // Skip empty anchors or just "#"
            if (!href || href === '#') {
                e.preventDefault();
                return;
            }

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const offsetTop = target.offsetTop - 80; // Account for fixed navbar

                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========================================
// Navbar Scroll Effect
// ========================================
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
            navbar.style.padding = '0.5rem 0';
        } else {
            navbar.style.boxShadow = '';
            navbar.style.padding = '';
        }

        lastScroll = currentScroll;
    });
}

// ========================================
// Pricing Card Hover Effect
// ========================================
document.querySelectorAll('.pricing-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.zIndex = '10';
    });

    card.addEventListener('mouseleave', function() {
        this.style.zIndex = '';
    });
});

// ========================================
// Feature Card Animation on Hover
// ========================================
document.querySelectorAll('.feature-card').forEach(card => {
    const icon = card.querySelector('.feature-icon');

    card.addEventListener('mouseenter', function() {
        if (icon) {
            icon.style.transform = 'scale(1.1) rotate(5deg)';
            icon.style.transition = 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        }
    });

    card.addEventListener('mouseleave', function() {
        if (icon) {
            icon.style.transform = '';
        }
    });
});

// ========================================
// Testimonial Card Tilt Effect (Optional)
// ========================================
document.querySelectorAll('.testimonial-card').forEach(card => {
    card.addEventListener('mousemove', function(e) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });

    card.addEventListener('mouseleave', function() {
        card.style.transform = '';
    });
});

// ========================================
// CTA Button Ripple Effect
// ========================================
document.querySelectorAll('.btn-primary').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        // Add ripple styles dynamically
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 255, 255, 0.5)';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple-effect 0.6s ease-out';
        ripple.style.pointerEvents = 'none';

        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple-effect {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }

    @media (max-width: 767px) {
        .nav-links.active,
        .nav-cta.active {
            display: flex !important;
            flex-direction: column;
            position: absolute;
            top: 72px;
            left: 0;
            right: 0;
            background: white;
            padding: 1.5rem;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
            animation: slideDown 0.3s ease-out;
        }

        .nav-cta.active {
            top: auto;
            position: relative;
            padding-top: 0;
            box-shadow: none;
        }

        @keyframes slideDown {
            from {
                opacity: 0;
                transform: translateY(-10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    }
`;
document.head.appendChild(style);

// ========================================
// Stats Counter Animation
// ========================================
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current).toLocaleString();
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target.toLocaleString();
        }
    };

    updateCounter();
}

// Observe stats section and animate when visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const text = stat.textContent;
                if (text.includes('K')) {
                    const value = parseFloat(text) * 1000;
                    animateCounter(stat, value, 2000);
                    stat.textContent = text; // Keep original format with K
                } else if (text.includes('M')) {
                    const value = parseFloat(text) * 1000000;
                    animateCounter(stat, value, 2000);
                    stat.textContent = text; // Keep original format with M
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    statsObserver.observe(heroStats);
}

// ========================================
// Form Validation (if forms are added later)
// ========================================
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// ========================================
// Performance Optimization
// ========================================

// Lazy load images if any are added
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ========================================
// Accessibility Enhancements
// ========================================

// Add keyboard navigation for custom elements
document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            button.click();
        }
    });
});

// Focus trap for mobile menu when open
const focusableElements = 'a[href], button, textarea, input, select';
const mobileToggle = document.querySelector('.mobile-menu-toggle');

if (mobileToggle) {
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileToggle.classList.contains('active')) {
            mobileToggle.click();
        }
    });
}

// ========================================
// Console Art (Fun Easter Egg)
// ========================================
console.log('%c DrawToEdit ', 'background: linear-gradient(135deg, #FF9A8B 0%, #FF6A88 100%); color: white; padding: 10px 20px; font-size: 20px; font-weight: bold;');
console.log('%c Transform your images with AI-powered drawing! ', 'color: #FF6A88; font-size: 14px;');
console.log('%c Interested in working with us? Check out our careers page! ', 'color: #999; font-size: 12px;');
