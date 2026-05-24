// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    removeLoader();
    initializePage();
});

// Remove loader after page loads
function removeLoader() {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.classList.add('hidden');
    }, 2000);
}

// Initialize all page features
function initializePage() {
    setupTypingAnimation();
    setupNavigation();
    setupScrollEffects();
    setupThemeToggle();
    setupProjectFilter();
    setupContactForm();
    setupBackToTop();
    setupSmoothScroll();
    setupScrollReveal();
}

// ============================================
// TYPING ANIMATION
// ============================================

function setupTypingAnimation() {
    const roles = ['Full Stack Developer', 'Web Designer', 'Problem Solver', 'Tech Enthusiast'];
    const typingText = document.querySelector('.typing-text');
    let currentRole = 0;
    let currentChar = 0;
    let isDeleting = false;

    function type() {
        const role = roles[currentRole];
        
        if (isDeleting) {
            typingText.textContent = role.substring(0, currentChar - 1);
            currentChar--;

            if (currentChar === 0) {
                isDeleting = false;
                currentRole = (currentRole + 1) % roles.length;
            }
        } else {
            typingText.textContent = role.substring(0, currentChar + 1);
            currentChar++;

            if (currentChar === role.length) {
                isDeleting = true;
                // Pause before deleting
                setTimeout(type, 2000);
                return;
            }
        }

        setTimeout(type, isDeleting ? 50 : 100);
    }

    type();
}

// ============================================
// NAVIGATION
// ============================================

function setupNavigation() {
    const menuIcon = document.getElementById('menu-icon');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.getElementById('navbar');

    // Mobile menu toggle
    menuIcon.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        menuIcon.classList.toggle('active');
    });

    // Close mobile menu when link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuIcon.classList.remove('active');
        });
    });

    // Navbar shadow on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ============================================
// SMOOTH SCROLLING
// ============================================

function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ============================================
// SCROLL EFFECTS & ANIMATIONS
// ============================================

function setupScrollEffects() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('scroll-reveal');
                // Add animation delay based on position
                const delay = Array.from(entry.target.parentElement.children).indexOf(entry.target) * 0.1;
                entry.target.style.animationDelay = `${delay}s`;
            }
        });
    }, observerOptions);

    // Observe skill cards, project cards, etc.
    document.querySelectorAll('.skill-card, .project-card').forEach(el => {
        observer.observe(el);
    });
}

function setupScrollReveal() {
    const revealElements = document.querySelectorAll('section > .container > *:not(.section-title):not(.section-subtitle)');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('revealed')) {
                entry.target.classList.add('scroll-reveal');
                entry.target.classList.add('revealed');
            }
        });
    }, revealOptions);

    revealElements.forEach(el => revealObserver.observe(el));
}

// ============================================
// THEME TOGGLE (DARK/LIGHT MODE)
// ============================================

function setupThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Check for saved theme preference or default to light mode
    const currentTheme = localStorage.getItem('theme') || 'light';
    if (currentTheme === 'dark') {
        body.classList.add('dark-theme');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-theme');
        
        // Update icon
        if (body.classList.contains('dark-theme')) {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            localStorage.setItem('theme', 'dark');
        } else {
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            localStorage.setItem('theme', 'light');
        }
    });
}

// ============================================
// PROJECT FILTERING
// ============================================

function setupProjectFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');

            const filter = button.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');

                if (filter === 'all' || category === filter) {
                    card.classList.remove('hidden');
                    // Trigger animation
                    card.style.animation = 'none';
                    setTimeout(() => {
                        card.style.animation = '';
                        card.classList.add('scroll-reveal');
                    }, 10);
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });
}

// ============================================
// CONTACT FORM
// ============================================

function setupContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Get form data
            const formData = new FormData(contactForm);
            const name = contactForm.querySelector('input[placeholder="Your Name"]').value;
            const email = contactForm.querySelector('input[placeholder="Your Email"]').value;
            const subject = contactForm.querySelector('input[placeholder="Subject"]').value;
            const message = contactForm.querySelector('textarea').value;

            // Validate form
            if (!name || !email || !subject || !message) {
                showNotification('Please fill in all fields', 'error');
                return;
            }

            // Validate email
            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email', 'error');
                return;
            }

            // Here you would typically send the data to a server
            // For now, we'll just show a success message
            showNotification('Message sent successfully! I will get back to you soon.', 'success');

            // Reset form
            contactForm.reset();
        });
    }
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 20px 30px;
        border-radius: 10px;
        font-weight: 600;
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        ${type === 'success' ? 'background: linear-gradient(135deg, #48bb78, #38a169); color: white;' : 'background: #f56565; color: white;'}
    `;

    document.body.appendChild(notification);

    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideInLeft 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ============================================
// BACK TO TOP BUTTON
// ============================================

function setupBackToTop() {
    const backToTop = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ============================================
// SKILL PROGRESS ANIMATION
// ============================================

function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-bar');
    
    const barOptions = {
        threshold: 0.5
    };

    const barObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progress = entry.target.querySelector('.skill-progress');
                const width = progress.style.width;
                progress.style.width = '0';
                setTimeout(() => {
                    progress.style.width = width;
                }, 100);
                barObserver.unobserve(entry.target);
            }
        });
    }, barOptions);

    skillBars.forEach(bar => barObserver.observe(bar));
}

// Animate skill bars when section is visible
document.addEventListener('scroll', () => {
    const skillsSection = document.getElementById('skills');
    if (skillsSection && !skillsSection.classList.contains('animated')) {
        const rect = skillsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
            animateSkillBars();
            skillsSection.classList.add('animated');
        }
    }
}, { once: false });

// ============================================
// PARALLAX EFFECT (OPTIONAL)
// ============================================

function setupParallax() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');

    window.addEventListener('scroll', () => {
        parallaxElements.forEach(el => {
            const scrollPosition = window.pageYOffset;
            const elementOffset = el.offsetTop;
            const distance = scrollPosition - elementOffset;
            const parallaxSpeed = el.getAttribute('data-parallax') || 0.5;

            el.style.backgroundPosition = `0 ${distance * parallaxSpeed}px`;
        });
    });
}

// ============================================
// UTILITIES
// ============================================

// Debounce function for performance optimization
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

// Throttle function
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

// ============================================
// PERFORMANCE OPTIMIZATIONS
// ============================================

// Lazy load images
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.getAttribute('data-src');
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// ============================================
// MOUSE TRACKING EFFECT (ADVANCED)
// ============================================

function setupMouseTrackingEffect() {
    const heroSection = document.querySelector('.hero');
    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Optional: Add subtle mouse tracking effects
    // This can be extended based on design needs
}

// ============================================
// RESPONSIVE MENU ANIMATION
// ============================================

function setupResponsiveMenu() {
    const menuIcon = document.getElementById('menu-icon');
    const navMenu = document.getElementById('nav-menu');

    // Enhance menu toggle animation
    menuIcon.addEventListener('click', function() {
        this.classList.toggle('active');
    });
}

// ============================================
// CALL INITIALIZATION FUNCTIONS
// ============================================

// Setup additional features after page load
window.addEventListener('load', () => {
    setupParallax();
    lazyLoadImages();
    setupMouseTrackingEffect();
    animateSkillBars();
});

// ============================================
// ERROR HANDLING
// ============================================

// Global error handler
window.addEventListener('error', (event) => {
    console.error('Error:', event.error);
});

// Unhandled promise rejection handler
window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled Promise Rejection:', event.reason);
});

// ============================================
// KEYBOARD SHORTCUTS
// ============================================

document.addEventListener('keydown', (e) => {
    // ESC to close mobile menu
    if (e.key === 'Escape') {
        const navMenu = document.getElementById('nav-menu');
        const menuIcon = document.getElementById('menu-icon');
        navMenu.classList.remove('active');
        menuIcon.classList.remove('active');
    }

    // Ctrl+K or Cmd+K to scroll to top
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
});

// ============================================
// ACCESSIBILITY IMPROVEMENTS
// ============================================

// Enhanced focus management for keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// ============================================
// SOCIAL MEDIA LINKS VALIDATION
// ============================================

function validateSocialLinks() {
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === '#') {
            link.style.cursor = 'not-allowed';
            link.style.opacity = '0.5';
            link.addEventListener('click', (e) => e.preventDefault());
        }
    });
}

// Call validation on load
window.addEventListener('load', validateSocialLinks);

// ============================================
// STATS COUNTER ANIMATION
// ============================================

function animateCounters() {
    const counters = document.querySelectorAll('[data-count]');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        const increment = target / 20;
        let current = 0;

        const updateCount = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current);
                requestAnimationFrame(updateCount);
            } else {
                counter.textContent = target;
            }
        };

        const counterObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                updateCount();
                counterObserver.unobserve(counter);
            }
        });

        counterObserver.observe(counter);
    });
}

// ============================================
// PRINT STYLES
// ============================================

// Add print stylesheet
const style = document.createElement('style');
style.textContent = `
    @media print {
        body {
            background: white;
        }
        .navbar,
        .back-to-top,
        .hero-buttons,
        .contact-form,
        .footer {
            display: none;
        }
    }
`;
document.head.appendChild(style);

// ============================================
// EXPORT FUNCTIONS FOR TESTING
// ============================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        setupTypingAnimation,
        setupNavigation,
        setupThemeToggle,
        setupProjectFilter,
        setupContactForm,
        setupBackToTop
    };
}
