// ===== NAVIGATION JAVASCRIPT =====

// Navigation functionality
class Navigation {
    constructor() {
        this.navbar = document.querySelector('.navbar');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.hamburger = document.querySelector('.hamburger');
        this.navMenu = document.querySelector('.nav-menu');
        this.sections = document.querySelectorAll('.section');
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupPageNavigation();
        this.setupMobileMenu();
    }

    setupEventListeners() {
        // Nav link clicks
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const href = link.getAttribute('href');
                const targetSection = href.substring(1); // Remove the # from href
                this.navigateToSection(targetSection);
            });
        });

        // Hamburger menu
        if (this.hamburger) {
            this.hamburger.addEventListener('click', () => {
                this.toggleMobileMenu();
            });
        }

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!this.navbar.contains(e.target) && this.navMenu.classList.contains('active')) {
                this.closeMobileMenu();
            }
        });

        // Close mobile menu on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.navMenu.classList.contains('active')) {
                this.closeMobileMenu();
            }
        });
    }

    setupPageNavigation() {
        // Handle page navigation
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const targetSection = this.getAttribute('href').substring(1);
                window.navigation.navigateToSection(targetSection);
            });
        });
    }



    setupMobileMenu() {
        // Add touch support for mobile
        let touchStartY = 0;
        let touchEndY = 0;

        document.addEventListener('touchstart', (e) => {
            touchStartY = e.changedTouches[0].screenY;
        });

        document.addEventListener('touchend', (e) => {
            touchEndY = e.changedTouches[0].screenY;
            this.handleSwipe();
        });
    }

    handleSwipe() {
        const swipeThreshold = 50;
        const swipeDistance = touchStartY - touchEndY;

        if (Math.abs(swipeDistance) > swipeThreshold) {
            if (swipeDistance > 0 && this.navMenu.classList.contains('active')) {
                // Swipe up - close menu
                this.closeMobileMenu();
            } else if (swipeDistance < 0 && !this.navMenu.classList.contains('active')) {
                // Swipe down - open menu
                this.openMobileMenu();
            }
        }
    }

    navigateToSection(sectionId) {
        // Close mobile menu if open
        this.closeMobileMenu();

        // Hide all sections
        this.sections.forEach(section => {
            section.classList.remove('active');
        });

        // Show target section
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
            
            // Scroll to top of the page
            window.scrollTo(0, 0);
            
            // Update active nav link
            this.updateActiveNavLink(sectionId);
        }
    }

    updateActiveNavLink(sectionId) {
        // Remove active class from all nav links
        this.navLinks.forEach(link => {
            link.classList.remove('active');
        });

        // Add active class to corresponding nav link
        const activeLink = document.querySelector(`[href="#${sectionId}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }

    toggleMobileMenu() {
        if (this.navMenu.classList.contains('active')) {
            this.closeMobileMenu();
        } else {
            this.openMobileMenu();
        }
    }

    openMobileMenu() {
        this.navMenu.classList.add('active');
        this.hamburger.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scroll
    }

    closeMobileMenu() {
        this.navMenu.classList.remove('active');
        this.hamburger.classList.remove('active');
        document.body.style.overflow = ''; // Restore scroll
    }

    // Public method to programmatically navigate
    goToSection(sectionId) {
        this.navigateToSection(sectionId);
    }

    // Public method to check if mobile menu is open
    isMobileMenuOpen() {
        return this.navMenu.classList.contains('active');
    }
}

// ===== SECTION MANAGEMENT =====

class SectionManager {
    constructor() {
        this.sections = document.querySelectorAll('.section');
        this.currentSection = 'about';
        
        this.init();
    }

    init() {
        this.setupSectionAnimations();
    }

    setupSectionAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                }
            });
        }, { threshold: 0.1 });

        this.sections.forEach(section => {
            observer.observe(section);
        });
    }

    getCurrentSection() {
        return this.currentSection;
    }
}



// ===== INITIALIZATION =====

// Initialize navigation when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize navigation
    window.navigation = new Navigation();
});

// ===== UTILITY FUNCTIONS =====

// Check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Get section by ID
function getSectionById(id) {
    return document.getElementById(id);
}

// Scroll to top
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ===== EXPORT FOR MODULES =====

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        Navigation,
        SectionManager,
        ScrollIndicator,
        isInViewport,
        getSectionById,
        scrollToTop
    };
}
