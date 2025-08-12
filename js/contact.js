// ===== CONTACT JAVASCRIPT =====

class ContactForm {
    constructor() {
        this.form = document.getElementById('contactForm');
        this.formGroups = document.querySelectorAll('.form-group');
        this.submitButton = this.form?.querySelector('button[type="submit"]');
        
        this.init();
    }

    init() {
        if (this.form) {
            this.setupFormValidation();
            this.setupFormSubmission();
            this.setupFormInteractions();
        }
    }

    setupFormValidation() {
        const inputs = this.form.querySelectorAll('input, textarea');
        
        inputs.forEach(input => {
            // Real-time validation
            input.addEventListener('blur', () => {
                this.validateField(input);
            });
            
            input.addEventListener('input', () => {
                this.clearFieldError(input);
            });
            
            // Enter key to submit
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' && e.ctrlKey) {
                    e.preventDefault();
                    this.submitForm();
                }
            });
        });
    }

    setupFormSubmission() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.submitForm();
        });
    }

    setupFormInteractions() {
        // Auto-resize textarea
        const textarea = this.form.querySelector('textarea');
        if (textarea) {
            textarea.addEventListener('input', () => {
                this.autoResizeTextarea(textarea);
            });
        }

        // Focus effects
        const inputs = this.form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('focus', () => {
                this.handleInputFocus(input);
            });
            
            input.addEventListener('blur', () => {
                this.handleInputBlur(input);
            });
        });
    }

    validateField(field) {
        const value = field.value.trim();
        const fieldType = field.type;
        const fieldName = field.name;
        
        // Clear previous errors
        this.clearFieldError(field);
        
        // Validation rules
        let isValid = true;
        let errorMessage = '';
        
        // Required field validation
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = `${this.getFieldLabel(field)} is required.`;
        }
        
        // Email validation
        if (fieldType === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address.';
            }
        }
        
        // Name validation
        if (fieldName === 'name' && value) {
            if (value.length < 2) {
                isValid = false;
                errorMessage = 'Name must be at least 2 characters long.';
            }
        }
        
        // Subject validation
        if (fieldName === 'subject' && value) {
            if (value.length < 5) {
                isValid = false;
                errorMessage = 'Subject must be at least 5 characters long.';
            }
        }
        
        // Message validation
        if (fieldName === 'message' && value) {
            if (value.length < 10) {
                isValid = false;
                errorMessage = 'Message must be at least 10 characters long.';
            }
        }
        
        // Apply validation result
        if (!isValid) {
            this.showFieldError(field, errorMessage);
        } else {
            this.showFieldSuccess(field);
        }
        
        return isValid;
    }

    validateForm() {
        const inputs = this.form.querySelectorAll('input, textarea');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });
        
        return isValid;
    }

    showFieldError(field, message) {
        const formGroup = field.closest('.form-group');
        formGroup.classList.add('error');
        
        // Create or update error message
        let errorElement = formGroup.querySelector('.error-message');
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'error-message';
            formGroup.appendChild(errorElement);
        }
        
        errorElement.textContent = message;
        errorElement.style.display = 'block';
        
        // Add shake animation
        formGroup.style.animation = 'formError 0.5s ease';
        setTimeout(() => {
            formGroup.style.animation = '';
        }, 500);
    }

    showFieldSuccess(field) {
        const formGroup = field.closest('.form-group');
        formGroup.classList.remove('error');
        formGroup.classList.add('success');
        
        // Clear error message
        const errorElement = formGroup.querySelector('.error-message');
        if (errorElement) {
            errorElement.style.display = 'none';
        }
        
        // Show success message
        let successElement = formGroup.querySelector('.success-message');
        if (!successElement) {
            successElement = document.createElement('div');
            successElement.className = 'success-message';
            formGroup.appendChild(successElement);
        }
        
        successElement.textContent = '✓ Valid';
        successElement.style.display = 'block';
    }

    clearFieldError(field) {
        const formGroup = field.closest('.form-group');
        formGroup.classList.remove('error', 'success');
        
        const errorElement = formGroup.querySelector('.error-message');
        const successElement = formGroup.querySelector('.success-message');
        
        if (errorElement) errorElement.style.display = 'none';
        if (successElement) successElement.style.display = 'none';
    }

    getFieldLabel(field) {
        const label = field.closest('.form-group').querySelector('label');
        return label ? label.textContent.replace(':', '') : 'This field';
    }

    handleInputFocus(field) {
        const formGroup = field.closest('.form-group');
        formGroup.classList.add('focused');
    }

    handleInputBlur(field) {
        const formGroup = field.closest('.form-group');
        formGroup.classList.remove('focused');
    }

    autoResizeTextarea(textarea) {
        textarea.style.height = 'auto';
        textarea.style.height = textarea.scrollHeight + 'px';
    }

    async submitForm() {
        if (!this.validateForm()) {
            return false;
        }
        
        // Get form data
        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData.entries());
        
        // Show loading state
        this.showLoadingState();
        
        try {
            // Simulate API call (replace with actual endpoint)
            const response = await this.sendFormData(data);
            
            if (response.success) {
                this.showSuccessState();
                this.resetForm();
            } else {
                this.showErrorState(response.message || 'Something went wrong. Please try again.');
            }
        } catch (error) {
            console.error('Form submission error:', error);
            this.showErrorState('Network error. Please check your connection and try again.');
        }
    }

    async sendFormData(data) {
        // Simulate API call
        return new Promise((resolve) => {
            setTimeout(() => {
                // Simulate success response
                resolve({
                    success: true,
                    message: 'Message sent successfully!'
                });
                
                // Uncomment below for actual API integration
                /*
                fetch('/api/contact', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(data)
                })
                .then(response => response.json())
                .then(resolve)
                .catch(reject);
                */
            }, 2000);
        });
    }

    showLoadingState() {
        this.form.classList.add('submitting');
        this.submitButton.textContent = 'Sending...';
        this.submitButton.disabled = true;
    }

    showSuccessState() {
        this.form.classList.remove('submitting');
        this.form.classList.add('success');
        this.submitButton.textContent = 'Message Sent!';
        this.submitButton.disabled = false;
        
        // Reset after 3 seconds
        setTimeout(() => {
            this.resetForm();
        }, 3000);
    }

    showErrorState(message) {
        this.form.classList.remove('submitting');
        this.form.classList.add('error');
        this.submitButton.textContent = 'Try Again';
        this.submitButton.disabled = false;
        
        // Show error message
        this.showFormError(message);
    }

    showFormError(message) {
        let errorElement = this.form.querySelector('.form-error');
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'form-error';
            this.form.insertBefore(errorElement, this.submitButton);
        }
        
        errorElement.textContent = message;
        errorElement.style.display = 'block';
        
        // Hide after 5 seconds
        setTimeout(() => {
            errorElement.style.display = 'none';
        }, 5000);
    }

    resetForm() {
        this.form.reset();
        this.form.classList.remove('submitting', 'success', 'error');
        this.submitButton.textContent = 'Send Message';
        this.submitButton.disabled = false;
        
        // Clear all field states
        this.formGroups.forEach(group => {
            group.classList.remove('error', 'success', 'focused');
        });
        
        // Clear error messages
        const errorElements = this.form.querySelectorAll('.error-message, .success-message, .form-error');
        errorElements.forEach(element => {
            element.style.display = 'none';
        });
        
        // Reset textarea height
        const textarea = this.form.querySelector('textarea');
        if (textarea) {
            textarea.style.height = 'auto';
        }
    }

    // Public method to get form data
    getFormData() {
        const formData = new FormData(this.form);
        return Object.fromEntries(formData.entries());
    }

    // Public method to set form data
    setFormData(data) {
        Object.keys(data).forEach(key => {
            const field = this.form.querySelector(`[name="${key}"]`);
            if (field) {
                field.value = data[key];
            }
        });
    }
}

// ===== CONTACT METHODS =====

class ContactMethods {
    constructor() {
        this.contactMethods = document.querySelectorAll('.contact-method');
        this.init();
    }

    init() {
        this.setupContactInteractions();
        this.setupCopyToClipboard();
    }

    setupContactInteractions() {
        this.contactMethods.forEach(method => {
            method.addEventListener('click', () => {
                this.handleContactMethodClick(method);
            });
            
            method.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.handleContactMethodClick(method);
                }
            });
        });
    }

    handleContactMethodClick(method) {
        const link = method.querySelector('a');
        const type = this.getContactType(method);
        
        if (link && link.href) {
            // Add click animation
            method.style.animation = 'contactMethodClick 0.3s ease';
            setTimeout(() => {
                method.style.animation = '';
            }, 300);
            
            // Open link
            if (type === 'email') {
                window.location.href = link.href;
            } else {
                window.open(link.href, '_blank');
            }
        }
    }

    getContactType(method) {
        const icon = method.querySelector('i');
        if (icon.classList.contains('fa-envelope')) return 'email';
        if (icon.classList.contains('fa-linkedin')) return 'linkedin';
        if (icon.classList.contains('fa-github')) return 'github';
        return 'other';
    }

    setupCopyToClipboard() {
        // Add copy functionality for email
        const emailMethod = document.querySelector('.contact-method:has(.fa-envelope)');
        if (emailMethod) {
            const copyButton = document.createElement('button');
            copyButton.className = 'copy-email-btn';
            copyButton.innerHTML = '<i class="fas fa-copy"></i>';
            copyButton.title = 'Copy email address';
            
            copyButton.addEventListener('click', (e) => {
                e.stopPropagation();
                this.copyEmailToClipboard();
            });
            
            emailMethod.appendChild(copyButton);
        }
    }

    async copyEmailToClipboard() {
        const emailLink = document.querySelector('.contact-method .fa-envelope').closest('.contact-method').querySelector('a');
        const email = emailLink.href.replace('mailto:', '');
        
        try {
            await navigator.clipboard.writeText(email);
            this.showCopySuccess();
        } catch (error) {
            console.error('Failed to copy email:', error);
            this.showCopyError();
        }
    }

    showCopySuccess() {
        const button = document.querySelector('.copy-email-btn');
        const originalHTML = button.innerHTML;
        
        button.innerHTML = '<i class="fas fa-check"></i>';
        button.style.color = '#51cf66';
        
        setTimeout(() => {
            button.innerHTML = originalHTML;
            button.style.color = '';
        }, 2000);
    }

    showCopyError() {
        const button = document.querySelector('.copy-email-btn');
        const originalHTML = button.innerHTML;
        
        button.innerHTML = '<i class="fas fa-times"></i>';
        button.style.color = '#ff6b6b';
        
        setTimeout(() => {
            button.innerHTML = originalHTML;
            button.style.color = '';
        }, 2000);
    }
}

// ===== CONTACT ANIMATIONS =====

// Add CSS animations
const contactStyles = `
    @keyframes contactMethodClick {
        0% { transform: scale(1); }
        50% { transform: scale(0.95); }
        100% { transform: scale(1); }
    }

    .copy-email-btn {
        background: none;
        border: none;
        color: #4f9da6;
        cursor: pointer;
        padding: 0.5rem;
        border-radius: 50%;
        transition: all 0.3s ease;
        margin-left: 0.5rem;
    }

    .copy-email-btn:hover {
        background: rgba(79, 157, 166, 0.1);
        transform: scale(1.1);
    }

    .form-error {
        background: rgba(255, 107, 107, 0.1);
        border: 1px solid #ff6b6b;
        color: #ff6b6b;
        padding: 1rem;
        border-radius: 8px;
        margin-bottom: 1rem;
        display: none;
    }

    .form-group.focused {
        transform: translateY(-2px);
    }

    .form-group.focused input,
    .form-group.focused textarea {
        border-color: #4f9da6;
        box-shadow: 0 0 20px rgba(79, 157, 166, 0.2);
    }
`;

// Inject styles
const styleSheet = document.createElement('style');
styleSheet.textContent = contactStyles;
document.head.appendChild(styleSheet);

// ===== INITIALIZATION =====

// Initialize contact functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.contactForm = new ContactForm();
    window.contactMethods = new ContactMethods();
});

// ===== UTILITY FUNCTIONS =====

// Validate email format
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Format phone number
function formatPhoneNumber(phone) {
    const cleaned = phone.replace(/\D/g, '');
    const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
    if (match) {
        return '(' + match[1] + ') ' + match[2] + '-' + match[3];
    }
    return phone;
}

// Sanitize form input
function sanitizeInput(input) {
    return input.replace(/[<>]/g, '');
}

// ===== EXPORT FOR MODULES =====

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        ContactForm,
        ContactMethods,
        isValidEmail,
        formatPhoneNumber,
        sanitizeInput
    };
}
