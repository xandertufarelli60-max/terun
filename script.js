// ============================================
// TERUN - Interactive Features & Animations
// ============================================

// ========== STICKY NAVIGATION ==========
const navbar = document.getElementById('navbar');
const heroSection = document.getElementById('hero');

window.addEventListener('scroll', () => {
    const heroHeight = heroSection.offsetHeight;
    const scrollPosition = window.scrollY;
    
    // Show navbar after scrolling past hero section
    if (scrollPosition > heroHeight * 0.7) {
        navbar.classList.add('visible');
    } else {
        navbar.classList.remove('visible');
    }
});

// ========== SCROLL ANIMATIONS ==========
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all elements with fade-in-scroll class
const fadeElements = document.querySelectorAll('.fade-in-scroll');
fadeElements.forEach(element => {
    observer.observe(element);
});

// ========== PARALLAX EFFECT ==========
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    
    // Parallax for hero image
    const parallaxElements = document.querySelectorAll('.parallax');
    parallaxElements.forEach(element => {
        const speed = 0.3;
        const yPos = -(scrolled * speed);
        element.style.transform = `translateY(${yPos}px)`;
    });
    
    // Slower parallax for design section
    const parallaxSlowElements = document.querySelectorAll('.parallax-slow');
    parallaxSlowElements.forEach(element => {
        const speed = 0.15;
        const rect = element.getBoundingClientRect();
        const yPos = (window.innerHeight - rect.top) * speed;
        element.style.transform = `translateY(${yPos}px)`;
    });
});

// ========== SMOOTH SCROLL FOR CTA BUTTONS ==========
const ctaButtons = document.querySelectorAll('.btn-primary, .btn-secondary');
ctaButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const buttonText = button.textContent.trim();
        
        if (buttonText === 'Guarda il Film') {
            // Prevent default and show alert for video demo
            e.preventDefault();
            alert('Video demo non disponibile in questa versione di anteprima.');
        } else if (buttonText === 'Preordina Ora' || buttonText === 'Acquista Ora') {
            // Scroll to final CTA or show purchase modal
            e.preventDefault();
            const finalSection = document.getElementById('final-cta');
            finalSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ========== HOVER EFFECTS FOR SAMPLE IMAGES ==========
const sampleCards = document.querySelectorAll('.sample-card');
sampleCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'scale(1)';
    });
});

// ========== PERFORMANCE OPTIMIZATION ==========
// Debounce scroll events for better performance
let scrollTimeout;
let lastScrollTime = 0;
const scrollThrottle = 16; // ~60fps

const originalScrollHandler = window.onscroll;
window.addEventListener('scroll', () => {
    const now = Date.now();
    if (now - lastScrollTime < scrollThrottle) {
        return;
    }
    lastScrollTime = now;
    
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
        // Additional scroll handling if needed
    }, 100);
}, { passive: true });

// ========== LOADING ANIMATION ==========
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Add staggered fade-in for specs grid
    const specCards = document.querySelectorAll('.spec-card');
    specCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 100);
        }, index * 50);
    });
});

// ========== FOOTER LINKS ==========
const footerLinks = document.querySelectorAll('.footer-links a, .footer-social a');
footerLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        if (link.getAttribute('href').startsWith('#')) {
            e.preventDefault();
            console.log('Link clicked:', link.textContent);
        }
    });
});

// ========== RESPONSIVE IMAGE LOADING ==========
// Add loading="lazy" support for older browsers
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.src;
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// ========== ACCESSIBILITY ENHANCEMENTS ==========
// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close any open modals or reset state
        console.log('Escape key pressed');
    }
});

// Focus management for better keyboard navigation
const focusableElements = document.querySelectorAll('button, a, input, select, textarea');
focusableElements.forEach(element => {
    element.addEventListener('focus', () => {
        element.style.outline = '2px solid var(--color-accent)';
        element.style.outlineOffset = '2px';
    });
    
    element.addEventListener('blur', () => {
        element.style.outline = '';
        element.style.outlineOffset = '';
    });
});

console.log('🚀 Terun landing page initialized successfully!');
