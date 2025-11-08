// Interactive Grid Points in Hero Section
function initInteractiveGrid() {
    const hero = document.querySelector('.hero');
    const gridOverlay = document.getElementById('gridOverlay');
    
    if (!hero || !gridOverlay) return;
    
    // Create grid points at intersections
    const gridSize = 60;
    const heroWidth = hero.offsetWidth;
    const heroHeight = hero.offsetHeight;
    const cols = Math.ceil(heroWidth / gridSize);
    const rows = Math.ceil(heroHeight / gridSize);
    
    // Create grid points
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            const point = document.createElement('div');
            point.className = 'grid-point';
            point.style.left = `${j * gridSize}px`;
            point.style.top = `${i * gridSize}px`;
            point.style.animationDelay = `${(i + j) * 0.1}s`;
            gridOverlay.appendChild(point);
        }
    }
    
    // Interactive mouse movement effect
    let mouseX = 0;
    let mouseY = 0;
    
    hero.addEventListener('mousemove', (e) => {
        mouseX = e.clientX - hero.getBoundingClientRect().left;
        mouseY = e.clientY - hero.getBoundingClientRect().top;
        
        const points = gridOverlay.querySelectorAll('.grid-point');
        points.forEach(point => {
            const pointX = parseFloat(point.style.left);
            const pointY = parseFloat(point.style.top);
            const distance = Math.sqrt(
                Math.pow(mouseX - pointX, 2) + Math.pow(mouseY - pointY, 2)
            );
            
            if (distance < 150) {
                const intensity = 1 - (distance / 150);
                point.style.transform = `translate(-50%, -50%) scale(${1 + intensity * 1.5})`;
                point.style.opacity = 0.4 + intensity * 0.6;
                point.style.boxShadow = `0 0 ${intensity * 15}px rgba(255, 255, 255, ${intensity * 0.8})`;
            } else {
                point.style.transform = 'translate(-50%, -50%) scale(1)';
                point.style.opacity = '0.4';
                point.style.boxShadow = 'none';
            }
        });
    });
    
    hero.addEventListener('mouseleave', () => {
        const points = gridOverlay.querySelectorAll('.grid-point');
        points.forEach(point => {
            point.style.transform = 'translate(-50%, -50%) scale(1)';
            point.style.opacity = '0.4';
            point.style.boxShadow = 'none';
        });
    });
}

// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Active Navigation Link on Scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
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

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar Background on Scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 30px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Contact Form Handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Here you would typically send the data to a server
        // For now, we'll just show an alert
        alert('Thank you for your message! I\'ll get back to you soon.\n\nNote: This is a demo. In production, this would send an email.');
        
        // Reset form
        contactForm.reset();
    });
}

// Intersection Observer for Fade-in Animations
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

// Observe all sections and cards
document.querySelectorAll('section, .project-card, .skill-category').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Add typing effect to hero title (optional enhancement)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Uncomment below to enable typing effect on hero title
// window.addEventListener('load', () => {
//     const heroTitle = document.querySelector('.hero-title');
//     const originalText = heroTitle.textContent;
//     typeWriter(heroTitle, originalText, 50);
// });

// Lightbox Modal for Images
function createLightbox() {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
        <div class="lightbox-content">
            <span class="lightbox-close">&times;</span>
            <img src="" alt="" class="lightbox-image">
            <div class="lightbox-caption"></div>
        </div>
    `;
    document.body.appendChild(lightbox);
    return lightbox;
}

const lightbox = createLightbox();
const lightboxImage = lightbox.querySelector('.lightbox-image');
const lightboxCaption = lightbox.querySelector('.lightbox-caption');
const lightboxClose = lightbox.querySelector('.lightbox-close');

// Open lightbox
function openLightbox(img, alt) {
    lightboxImage.src = img.src;
    lightboxImage.alt = alt;
    lightboxCaption.textContent = alt;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close lightbox
function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

// Event listeners for lightbox
lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
    }
});

// Project Tabs Functionality
function initProjectTabs() {
    const tabs = document.querySelectorAll('.project-tab');
    const contents = document.querySelectorAll('.project-content');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const projectId = tab.getAttribute('data-project');
            
            // Remove active class from all tabs
            tabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            tab.classList.add('active');
            
            // Hide all content
            contents.forEach(content => {
                content.classList.remove('active');
            });
            
            // Show selected content
            const targetContent = document.querySelector(`[data-content="${projectId}"]`);
            if (targetContent) {
                setTimeout(() => {
                    targetContent.classList.add('active');
                }, 50);
            }
        });
    });
}

// Gallery Image Lightbox Functionality
function initGallery() {
    // Add click handlers to all gallery images
    document.querySelectorAll('.gallery-image').forEach(img => {
        img.addEventListener('click', () => {
            if (img.style.display !== 'none' && img.complete && img.naturalHeight !== 0) {
                openLightbox(img, img.alt);
            }
        });
    });
    
    // Also make gallery items clickable
    document.querySelectorAll('.gallery-item').forEach(item => {
        const img = item.querySelector('.gallery-image');
        if (img) {
            item.addEventListener('click', () => {
                if (img.style.display !== 'none' && img.complete && img.naturalHeight !== 0) {
                    openLightbox(img, img.alt);
                }
            });
        }
    });
}

// Initialize everything when DOM is ready
function initProjects() {
    initProjectTabs();
    initGallery();
}

// Scroll Reveal Animation
function initScrollReveal() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, observerOptions);

    // Observe section titles
    document.querySelectorAll('.section-title').forEach(title => {
        observer.observe(title);
    });

    // Observe all reveal elements
    document.querySelectorAll('.reveal').forEach(el => {
        observer.observe(el);
    });

    // Observe experience items, fact items, skill categories, etc.
    document.querySelectorAll('.experience-item, .fact-item, .skill-category, .stat-card, .contact-item, .project-content, .award-item').forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });
}

// Floating Particles Effect
function initFloatingParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    const particleCount = 20;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'floating-particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 2}px;
            height: ${Math.random() * 4 + 2}px;
            background: rgba(255, 255, 255, ${Math.random() * 0.5 + 0.2});
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            pointer-events: none;
            animation: float ${Math.random() * 10 + 10}s infinite ease-in-out;
            animation-delay: ${Math.random() * 5}s;
        `;
        hero.appendChild(particle);
    }
}

// Add floating animation to CSS via style tag
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0%, 100% {
            transform: translate(0, 0) rotate(0deg);
            opacity: 0.2;
        }
        25% {
            transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) rotate(90deg);
            opacity: 0.5;
        }
        50% {
            transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) rotate(180deg);
            opacity: 0.3;
        }
        75% {
            transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) rotate(270deg);
            opacity: 0.4;
        }
    }
`;
document.head.appendChild(style);

// Initialize all features
function initAll() {
    initInteractiveGrid();
    initProjects();
    initScrollReveal();
    initFloatingParticles();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
} else {
    initAll();
}

// Add click handlers to certificate images
document.querySelectorAll('.certificate-image').forEach(img => {
    img.addEventListener('click', () => {
        if (img.style.display !== 'none') {
            openLightbox(img, img.alt);
        }
    });
});

