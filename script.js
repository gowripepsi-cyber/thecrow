// =============================================
// NAVIGATION
// =============================================

// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger?.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// Active navigation link on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveLink() {
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveLink);

// =============================================
// SMOOTH SCROLLING
// =============================================

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// =============================================
// SCROLL TO TOP BUTTON
// =============================================

const scrollTopBtn = document.getElementById('scrollTopBtn');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// =============================================
// MODALS
// =============================================

const donationModal = document.getElementById('donationModal');
const volunteerModal = document.getElementById('volunteerModal');

function openDonationForm() {
    donationModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeDonationForm() {
    donationModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function openVolunteerForm() {
    volunteerModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeVolunteerForm() {
    volunteerModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === donationModal) {
        closeDonationForm();
    }
    if (e.target === volunteerModal) {
        closeVolunteerForm();
    }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeDonationForm();
        closeVolunteerForm();
    }
});

// =============================================
// FORM SUBMISSIONS
// =============================================

// Contact Form
const contactForm = document.getElementById('contactForm');
contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);
    
    // Here you would normally send data to a server
    console.log('Contact Form Data:', data);
    
    // Show success message
    alert('Thank you for your message! We will get back to you soon.');
    contactForm.reset();
});

// Donation Form
const donationForm = document.getElementById('donationForm');
donationForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(donationForm);
    const data = Object.fromEntries(formData);
    
    // Here you would normally send data to a server
    console.log('Donation Form Data:', data);
    
    // Show success message
    alert('Thank you for your generous donation! We will contact you with payment details and confirmation.');
    donationForm.reset();
    closeDonationForm();
});

// Volunteer Form
const volunteerForm = document.getElementById('volunteerForm');
volunteerForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(volunteerForm);
    const data = Object.fromEntries(formData);
    
    // Here you would normally send data to a server
    console.log('Volunteer Form Data:', data);
    
    // Show success message
    alert('Thank you for your interest in volunteering! We will contact you soon with more details.');
    volunteerForm.reset();
    closeVolunteerForm();
});

// =============================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// =============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and sections
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.focus-card, .beneficiary-card, .involvement-card, .activity-item, .goal-item, .transparency-card');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// =============================================
// GENERATE PLACEHOLDER IMAGE
// =============================================

// Create a placeholder for the about image if needed
window.addEventListener('load', () => {
    const aboutImage = document.getElementById('aboutImage');
    if (aboutImage && !aboutImage.src) {
        // This will be replaced with generated image
        aboutImage.style.width = '100%';
        aboutImage.style.height = '400px';
        aboutImage.style.background = 'var(--gradient-primary)';
        aboutImage.style.display = 'flex';
        aboutImage.style.alignItems = 'center';
        aboutImage.style.justifyContent = 'center';
        aboutImage.innerHTML = '<i class="fas fa-leaf" style="font-size: 8rem; color: rgba(255,255,255,0.3);"></i>';
    }
});

// =============================================
// PERFORMANCE OPTIMIZATION
// =============================================

// Lazy load images
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.dataset.src;
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// =============================================
// CONSOLE MESSAGE
// =============================================

console.log('%c The Thirsty Crow Foundation ', 'background: linear-gradient(135deg, #22c55e, #0ea5e9); color: white; padding: 10px 20px; font-size: 20px; font-weight: bold; border-radius: 8px;');
console.log('%c Restoring Water, Supporting Farmers, Growing Green for a Sustainable Future ', 'color: #22c55e; font-size: 14px; font-weight: bold;');
console.log('%c Website developed with ❤️ for environmental conservation ', 'color: #666; font-size: 12px;');
