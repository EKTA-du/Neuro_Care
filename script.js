// DOM Elements
const hamburger = document.querySelector('.hamburger');
const nav = document.querySelector('nav');
const navLinks = document.querySelectorAll('nav ul li a');
const header = document.querySelector('header');
const sections = document.querySelectorAll('.section');
const viewServicesBtn = document.getElementById('view-services-btn');
const getInTouchBtn = document.getElementById('get-in-touch-btn');
const animateElements = document.querySelectorAll('.animate-on-scroll');

// Toggle mobile menu
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    nav.classList.toggle('active');
});

// Close mobile menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        nav.classList.remove('active');
    });
});

// Navigation functionality
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Remove active class from all links
        navLinks.forEach(link => link.classList.remove('active'));
        
        // Add active class to clicked link
        this.classList.add('active');
        
        // Get the target section
        const targetId = this.getAttribute('href').substring(1);
        
        // Hide all sections
        sections.forEach(section => {
            section.classList.remove('active');
        });
        
        // Show target section with animation
        const targetSection = document.getElementById(targetId);
        setTimeout(() => {
            targetSection.classList.add('active');
            window.scrollTo(0, 0);
        }, 100);
    });
});

// View Services button
viewServicesBtn.addEventListener('click', () => {
    // Update active navigation link
    navLinks.forEach(link => link.classList.remove('active'));
    document.querySelector('a[href="#service"]').classList.add('active');
    
    // Show services section
    sections.forEach(section => section.classList.remove('active'));
    document.getElementById('service').classList.add('active');
    window.scrollTo(0, 0);
});

// Get In Touch button
getInTouchBtn.addEventListener('click', () => {
    // Update active navigation link
    navLinks.forEach(link => link.classList.remove('active'));
    document.querySelector('a[href="#contact"]').classList.add('active');
    
    // Show contact section
    sections.forEach(section => section.classList.remove('active'));
    document.getElementById('contact').classList.add('active');
    window.scrollTo(0, 0);
});

// Scroll animations
function checkScroll() {
    // Change header background on scroll
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    // Animate elements when they come into view
    animateElements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementPosition < windowHeight - 100) {
            element.classList.add('visible');
        }
    });
}

// Initial check for elements in view
window.addEventListener('load', () => {
    checkScroll();
    // Show home section by default
    document.getElementById('home').classList.add('active');
});

// Check for scroll animations on scroll
window.addEventListener('scroll', checkScroll);

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        if (this.getAttribute('href').length > 1) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        }
    });
});
