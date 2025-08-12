// ===== TIMELINE JAVASCRIPT =====

class Timeline {
    constructor() {
        this.timelineItems = document.querySelectorAll('.timeline-item');
        this.educationItems = document.querySelectorAll('.education-item');
        this.publicationItems = document.querySelectorAll('.publication-item');
        
        this.init();
    }

    init() {
        this.setupTimelineAnimations();
        this.setupTimelineInteractions();
        this.setupEducationTimeline();
        this.setupPublicationsTimeline();
    }

    setupTimelineAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateTimelineItem(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        this.timelineItems.forEach(item => {
            observer.observe(item);
        });
    }

    animateTimelineItem(item) {
        // Add animation class
        item.classList.add('animate');
        
        // Animate marker
        const marker = item.querySelector('.marker-circle');
        if (marker) {
            marker.style.animation = 'timelineMarkerPulse 0.6s ease';
        }

        // Animate content
        const content = item.querySelector('.timeline-content');
        if (content) {
            content.style.animation = 'timelineContentSlide 0.8s ease';
        }

        // Add staggered animation for child elements
        const childElements = item.querySelectorAll('.job-title, .company, .duration, .job-description, .job-technologies');
        childElements.forEach((element, index) => {
            element.style.animationDelay = `${0.2 + (index * 0.1)}s`;
            element.style.animation = 'timelineElementFade 0.5s ease forwards';
        });
    }

    setupTimelineInteractions() {
        this.timelineItems.forEach(item => {
            // Hover effects
            item.addEventListener('mouseenter', () => {
                this.handleTimelineHover(item, true);
            });

            item.addEventListener('mouseleave', () => {
                this.handleTimelineHover(item, false);
            });

            // Click to expand details
            item.addEventListener('click', () => {
                this.toggleTimelineDetails(item);
            });

            // Keyboard navigation
            item.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.toggleTimelineDetails(item);
                }
            });
        });
    }

    handleTimelineHover(item, isHovering) {
        const marker = item.querySelector('.marker-circle');
        const content = item.querySelector('.timeline-content');
        
        if (isHovering) {
            marker.style.transform = 'translateX(-50%) scale(1.3)';
            marker.style.boxShadow = '0 0 25px rgba(79, 157, 166, 0.8)';
            content.style.transform = 'translateY(-5px)';
        } else {
            marker.style.transform = 'translateX(-50%) scale(1)';
            marker.style.boxShadow = '0 0 15px rgba(79, 157, 166, 0.5)';
            content.style.transform = 'translateY(0)';
        }
    }

    toggleTimelineDetails(item) {
        const content = item.querySelector('.timeline-content');
        const isExpanded = content.classList.contains('expanded');
        
        if (isExpanded) {
            this.collapseTimelineDetails(item);
        } else {
            this.expandTimelineDetails(item);
        }
    }

    expandTimelineDetails(item) {
        const content = item.querySelector('.timeline-content');
        const description = item.querySelector('.job-description');
        const technologies = item.querySelector('.job-technologies');
        
        content.classList.add('expanded');
        
        // Show full description
        if (description) {
            description.style.maxHeight = description.scrollHeight + 'px';
        }
        
        // Animate technologies
        if (technologies) {
            const techTags = technologies.querySelectorAll('.tech-tag');
            techTags.forEach((tag, index) => {
                tag.style.animationDelay = `${index * 0.1}s`;
                tag.style.animation = 'techTagSlide 0.3s ease forwards';
            });
        }
    }

    collapseTimelineDetails(item) {
        const content = item.querySelector('.timeline-content');
        const description = item.querySelector('.job-description');
        
        content.classList.remove('expanded');
        
        if (description) {
            description.style.maxHeight = '3.2em'; // Show only 2 lines
        }
    }

    setupEducationTimeline() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateEducationItem(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        this.educationItems.forEach(item => {
            observer.observe(item);
        });
    }

    animateEducationItem(item) {
        item.classList.add('animate');
        
        const marker = item.querySelector('.marker-circle');
        if (marker) {
            marker.style.animation = 'educationMarkerPulse 0.6s ease';
        }

        const content = item.querySelector('.education-content');
        if (content) {
            const elements = content.querySelectorAll('h4, p');
            elements.forEach((element, index) => {
                element.style.animationDelay = `${index * 0.1}s`;
                element.style.animation = 'educationElementFade 0.5s ease forwards';
            });
        }
    }

    setupPublicationsTimeline() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animatePublicationItem(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        this.publicationItems.forEach(item => {
            observer.observe(item);
        });
    }

    animatePublicationItem(item) {
        item.classList.add('animate');
        
        const marker = item.querySelector('.marker-circle');
        if (marker) {
            marker.style.animation = 'publicationMarkerPulse 0.6s ease';
        }

        const content = item.querySelector('.publication-content');
        if (content) {
            const elements = content.querySelectorAll('h4, p');
            elements.forEach((element, index) => {
                element.style.animationDelay = `${index * 0.1}s`;
                element.style.animation = 'publicationElementFade 0.5s ease forwards';
            });
        }
    }

    // Public method to add new timeline item
    addTimelineItem(data) {
        const timeline = document.querySelector('.timeline');
        const newItem = this.createTimelineItem(data);
        timeline.appendChild(newItem);
        
        // Animate the new item
        setTimeout(() => {
            this.animateTimelineItem(newItem);
        }, 100);
    }

    createTimelineItem(data) {
        const item = document.createElement('div');
        item.className = 'timeline-item';
        item.setAttribute('data-year', data.year);
        
        item.innerHTML = `
            <div class="timeline-marker">
                <div class="marker-circle"></div>
                <div class="marker-line"></div>
            </div>
            <div class="timeline-content">
                <div class="timeline-header">
                    <h3 class="job-title">${data.title}</h3>
                    <span class="company">${data.company}</span>
                    <span class="duration">${data.duration}</span>
                </div>
                <p class="job-description">${data.description}</p>
                <div class="job-technologies">
                    ${data.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                </div>
            </div>
        `;
        
        return item;
    }

    // Public method to get timeline data
    getTimelineData() {
        const data = [];
        this.timelineItems.forEach(item => {
            const year = item.getAttribute('data-year');
            const title = item.querySelector('.job-title')?.textContent;
            const company = item.querySelector('.company')?.textContent;
            const duration = item.querySelector('.duration')?.textContent;
            const description = item.querySelector('.job-description')?.textContent;
            const technologies = Array.from(item.querySelectorAll('.tech-tag')).map(tag => tag.textContent);
            
            data.push({
                year,
                title,
                company,
                duration,
                description,
                technologies
            });
        });
        return data;
    }
}

// ===== TIMELINE ANIMATIONS =====

// Add CSS animations
const timelineStyles = `
    @keyframes timelineMarkerPulse {
        0% { transform: translateX(-50%) scale(1); }
        50% { transform: translateX(-50%) scale(1.2); }
        100% { transform: translateX(-50%) scale(1); }
    }

    @keyframes timelineContentSlide {
        0% { 
            opacity: 0;
            transform: translateY(20px);
        }
        100% { 
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes timelineElementFade {
        0% { 
            opacity: 0;
            transform: translateX(-10px);
        }
        100% { 
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes techTagSlide {
        0% { 
            opacity: 0;
            transform: translateY(10px);
        }
        100% { 
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes educationMarkerPulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.3); }
        100% { transform: scale(1); }
    }

    @keyframes educationElementFade {
        0% { 
            opacity: 0;
            transform: translateX(-10px);
        }
        100% { 
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes publicationMarkerPulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.2); }
        100% { transform: scale(1); }
    }

    @keyframes publicationElementFade {
        0% { 
            opacity: 0;
            transform: translateX(-10px);
        }
        100% { 
            opacity: 1;
            transform: translateX(0);
        }
    }

    .timeline-content.expanded .job-description {
        max-height: none !important;
        overflow: visible;
    }

    .timeline-item {
        cursor: pointer;
    }

    .timeline-item:focus {
        outline: 2px solid #4f9da6;
        outline-offset: 2px;
    }
`;

// Inject styles
const styleSheet = document.createElement('style');
styleSheet.textContent = timelineStyles;
document.head.appendChild(styleSheet);

// ===== INITIALIZATION =====

// Initialize timeline when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.timeline = new Timeline();
});

// ===== UTILITY FUNCTIONS =====

// Sort timeline items by year
function sortTimelineByYear() {
    const timeline = document.querySelector('.timeline');
    const items = Array.from(timeline.children);
    
    items.sort((a, b) => {
        const yearA = parseInt(a.getAttribute('data-year'));
        const yearB = parseInt(b.getAttribute('data-year'));
        return yearB - yearA; // Descending order (newest first)
    });
    
    items.forEach(item => timeline.appendChild(item));
}

// Filter timeline by year range
function filterTimelineByYear(startYear, endYear) {
    const items = document.querySelectorAll('.timeline-item');
    
    items.forEach(item => {
        const year = parseInt(item.getAttribute('data-year'));
        if (year >= startYear && year <= endYear) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

// Search timeline items
function searchTimeline(query) {
    const items = document.querySelectorAll('.timeline-item');
    const searchTerm = query.toLowerCase();
    
    items.forEach(item => {
        const title = item.querySelector('.job-title')?.textContent.toLowerCase();
        const company = item.querySelector('.company')?.textContent.toLowerCase();
        const description = item.querySelector('.job-description')?.textContent.toLowerCase();
        const technologies = Array.from(item.querySelectorAll('.tech-tag'))
            .map(tag => tag.textContent.toLowerCase())
            .join(' ');
        
        const matches = title?.includes(searchTerm) || 
                       company?.includes(searchTerm) || 
                       description?.includes(searchTerm) || 
                       technologies.includes(searchTerm);
        
        if (matches) {
            item.style.display = 'block';
            item.style.animation = 'timelineSearchHighlight 0.5s ease';
        } else {
            item.style.display = 'none';
        }
    });
}

// Add search highlight animation
const searchStyles = `
    @keyframes timelineSearchHighlight {
        0% { background-color: rgba(79, 157, 166, 0.3); }
        100% { background-color: transparent; }
    }
`;

const searchStyleSheet = document.createElement('style');
searchStyleSheet.textContent = searchStyles;
document.head.appendChild(searchStyleSheet);

// ===== EXPORT FOR MODULES =====

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        Timeline,
        sortTimelineByYear,
        filterTimelineByYear,
        searchTimeline
    };
}
