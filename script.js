// Smooth scroll reveal animations
const revealElements = document.querySelectorAll('.reveal');

const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const revealPoint = 100;

    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - revealPoint) {
            element.classList.add('active');
        }
    });
};

// Initial check on page load
window.addEventListener('load', revealOnScroll);

// Check on scroll
window.addEventListener('scroll', revealOnScroll);

// Navbar background change on scroll
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 25px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Form submission handler
const contactForm = document.querySelector('.contact-form form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Show success message
        const button = contactForm.querySelector('.submit-button');
        const originalText = button.textContent;

        button.textContent = '✓ Message Sent!';
        button.style.background = '#52b788';

        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = '';
            contactForm.reset();
        }, 3000);
    });
}

// Parallax effect for hero section
const hero = document.querySelector('.hero');

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add hover effect sound-like animation to activity cards
const activityCards = document.querySelectorAll('.activity-card');

activityCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
});

// Animate numbers if we had any counters
const animateValue = (element, start, end, duration) => {
    let startTimestamp = null;

    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        element.textContent = Math.floor(progress * (end - start) + start);

        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };

    window.requestAnimationFrame(step);
};

// Gallery item stagger animation
const galleryItems = document.querySelectorAll('.gallery-item');

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const galleryObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
            galleryObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

galleryItems.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(30px)';
    item.style.transition = 'all 0.6s ease';
    galleryObserver.observe(item);
});

// Add floating animation to feature items on hover
const featureItems = document.querySelectorAll('.feature-item');

featureItems.forEach(item => {
    const icon = item.querySelector('.feature-icon');

    item.addEventListener('mouseenter', () => {
        icon.style.animation = 'float 2s ease-in-out infinite';
    });

    item.addEventListener('mouseleave', () => {
        icon.style.animation = '';
    });
});

// Easter egg: Click on logo to add fun animation
const logo = document.querySelector('.logo');
let clickCount = 0;

logo.addEventListener('click', () => {
    clickCount++;
    logo.style.animation = 'none';

    setTimeout(() => {
        logo.style.animation = 'pulse 0.5s ease';
    }, 10);

    if (clickCount === 5) {
        document.body.style.animation = 'rainbow 3s ease';
        setTimeout(() => {
            document.body.style.animation = '';
            clickCount = 0;
        }, 3000);
    }
});

// Add CSS for rainbow effect
const style = document.createElement('style');
style.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(style);

console.log('🌾 Welcome to Green Valley Agrotourism! Enjoy your stay! 🏡');
