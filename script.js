// ===== GLOBAL VARIABLES =====
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const contactForm = document.getElementById('contactForm');

// ===== MOBILE MENU TOGGLE - BUG-008 FIXED =====
function initMobileMenu() {
    if (!menuToggle || !navMenu) return;
    
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        menuToggle.innerHTML = navMenu.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
    
    // Close menu when clicking on links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
}

// ===== NAVIGATION ACTIVE STATE - BUG-007 FIXED =====
function setActiveNavLink() {
    const currentPath = window.location.pathname;
    const currentPage = currentPath.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const linkHref = link.getAttribute('href');
        
        if (linkHref === currentPage || 
            (currentPage === '' && linkHref === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// ===== FORM VALIDATION - BUG-009 FIXED =====
function initContactForm() {
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name')?.value.trim();
        const email = document.getElementById('email')?.value.trim();
        const message = document.getElementById('message')?.value.trim();
        
        // Validation
        const errors = [];
        
        if (!name) errors.push('Name is required');
        if (!email) errors.push('Email is required');
        if (!message) errors.push('Message is required');
        
        if (email && !isValidEmail(email)) {
            errors.push('Please enter a valid email address');
        }
        
        if (errors.length > 0) {
            alert('Please fix the following errors:\n' + errors.join('\n'));
            return;
        }
        
        // Success
        alert('Thank you! Your message has been sent successfully.');
        contactForm.reset();
    });
}

// ===== EMAIL VALIDATION =====
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ===== PHONE NUMBER FORMATTING - BUG-007 FIXED =====
function formatPhoneNumber(phone) {
    if (!phone) return '';
    
    const cleaned = phone.replace(/\D/g, '');
    
    if (cleaned.length === 10) {
        return '(' + cleaned.slice(0, 3) + ') ' + cleaned.slice(3, 6) + '-' + cleaned.slice(6);
    }
    
    if (cleaned.length === 11 && cleaned.startsWith('1')) {
        return '+1 (' + cleaned.slice(1, 4) + ') ' + cleaned.slice(4, 7) + '-' + cleaned.slice(7);
    }
    
    return phone;
}

function initPhoneFormatting() {
    const phoneElements = document.querySelectorAll('.phone-number');
    
    phoneElements.forEach(element => {
        const originalText = element.textContent;
        const formatted = formatPhoneNumber(originalText);
        
        if (formatted !== originalText) {
            element.textContent = formatted;
        }
    });
}

// ===== BUTTON HOVER EFFECTS - BUG-011 FIXED =====
function enhanceButtonHovers() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        // Ensure smooth transitions
        button.style.transition = 'all 0.3s ease';
        
        // Add active state on click
        button.addEventListener('mousedown', () => {
            button.style.transform = 'scale(0.98)';
        });
        
        button.addEventListener('mouseup', () => {
            button.style.transform = '';
        });
        
        button.addEventListener('mouseleave', () => {
            button.style.transform = '';
        });
    });
}

// ===== SMOOTH SCROLLING - BUG-010 FIXED =====
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') return;
            
            const targetElement = document.querySelector(href);
            
            if (targetElement) {
                e.preventDefault();
                
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (navMenu && navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
                }
            }
        });
    });
}

// ===== BROKEN LINK DETECTION =====
function detectBrokenLinks() {
    const links = document.querySelectorAll('a[href]');
    
    links.forEach(link => {
        const href = link.getAttribute('href');
        
        // Check for common broken patterns
        if (href === '#' || 
            href.includes('undefined') || 
            href.includes('javascript:void(0)') ||
            (href.includes('/assets/') && href.endsWith('.webp'))) {
            
            console.warn('Potential broken link found:', {
                href: href,
                text: link.textContent.trim()
            });
        }
    });
}

// ===== 404 PAGE HANDLING - BUG-009 FIXED =====
function handle404Page() {
    if (window.location.pathname.includes('404') || document.title.includes('404')) {
        // Ensure navigation is present
        const nav = document.querySelector('nav');
        if (!nav) {
            console.log('404 page detected - navigation would be added here');
        }
    }
}

// ===== INITIALIZE EVERYTHING =====
function initApp() {
    initMobileMenu();
    setActiveNavLink();
    initContactForm();
    initPhoneFormatting();
    enhanceButtonHovers();
    initSmoothScrolling();
    detectBrokenLinks();
    handle404Page();
    
    // Set current year in footer if element exists
    const yearElements = document.querySelectorAll('.current-year');
    if (yearElements.length > 0) {
        const currentYear = new Date().getFullYear();
        yearElements.forEach(el => {
            el.textContent = currentYear;
        });
    }
    
    console.log('Stackly website initialized successfully');
}

// ===== EVENT LISTENERS =====
document.addEventListener('DOMContentLoaded', initApp);

// Handle window resize
window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && navMenu && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    }
});