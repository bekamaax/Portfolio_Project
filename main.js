
/**
 * Portfolio Website JavaScript
 * Handles interactivity and dynamic behavior
 */

// DOM Elements
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');
const sections = document.querySelectorAll('section');
const navLinksItems = document.querySelectorAll('.nav-links a');


/**
 * Toggle mobile navigation menu
 */
function toggleMobileMenu() {
    navLinks.classList.toggle('active');
    const isExpanded = navLinks.classList.contains('active');
    menuBtn.setAttribute('aria-expanded', isExpanded);
}

/**
 * Close mobile menu when clicking on a link
 */
function closeMobileMenuOnClick() {
    navLinks.classList.remove('active');
    menuBtn.setAttribute('aria-expanded', 'false');
}


/**
 * Smooth scrolling for navigation links
 * @param {Event} e - Click event
 */
function smoothScroll(e) {
    e.preventDefault();
    
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
        const headerOffset = 100;
        const elementPosition = targetElement.offsetTop;
        const offsetPosition = elementPosition - headerOffset;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}

/**
 * Add active class to navigation links on scroll
 */
function setActiveNavLinkOnScroll() {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinksItems.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
}


/**
 * Animate elements on scroll
 */
function animateOnScroll() {
    const elements = document.querySelectorAll('.timeline-item, .project-card, .skill-category');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (elementPosition < screenPosition) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
    

}

/**
 * Initialize animations for elements
 */
function initAnimations() {
    const elements = document.querySelectorAll('.timeline-item, .project-card, .skill-category');
    
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(1.25rem)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
}

/**
 * Initialize all event listeners
 */
function initEventListeners() {
    // Mobile menu toggle
    if (menuBtn) {
        menuBtn.addEventListener('click', toggleMobileMenu);
    }
    
    // Close mobile menu when clicking on links
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', closeMobileMenuOnClick);
    });
    
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', smoothScroll);
    });
    
    // Scroll events
    window.addEventListener('scroll', setActiveNavLinkOnScroll);
    window.addEventListener('scroll', animateOnScroll);
}

/**
 * Initialize the application when DOM is fully loaded
 */
function init() {
    console.log('Portfolio website initialized');
    
    // Set initial state for animations
    initAnimations();
    
    // Initialize event listeners
    initEventListeners();
    
    // Trigger once on load in case elements are already in view
    animateOnScroll();
}

// Initialize when DOM is fully loaded
document.addEventListener('DOMContentLoaded', init);