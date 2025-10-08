/**
 * Future Automation Palette Theme JavaScript
 * 
 * @package FutureAutomationPalette
 * @version 1.0.0
 */

(function($) {
    'use strict';

    // Initialize when document is ready
    $(document).ready(function() {
        initMobileMenu();
        initScrollProgress();
        initCursorFollower();
        initSmoothScrolling();
        initNewsletterForm();
        initAnimations();
        initTrustTicker();
    });

    /**
     * Mobile Menu Toggle
     */
    function initMobileMenu() {
        const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
        const mobileMenu = document.getElementById('mobile-menu');
        
        if (mobileMenuToggle && mobileMenu) {
            mobileMenuToggle.addEventListener('click', function() {
                const isOpen = mobileMenu.classList.contains('hidden');
                
                if (isOpen) {
                    mobileMenu.classList.remove('hidden');
                    mobileMenuToggle.classList.add('active');
                } else {
                    mobileMenu.classList.add('hidden');
                    mobileMenuToggle.classList.remove('active');
                }
            });

            // Close mobile menu when clicking outside
            document.addEventListener('click', function(e) {
                if (!mobileMenuToggle.contains(e.target) && !mobileMenu.contains(e.target)) {
                    mobileMenu.classList.add('hidden');
                    mobileMenuToggle.classList.remove('active');
                }
            });
        }
    }

    /**
     * Scroll Progress Bar
     */
    function initScrollProgress() {
        const progressBar = document.getElementById('scroll-progress');
        
        if (progressBar) {
            window.addEventListener('scroll', function() {
                const scrollTop = window.pageYOffset;
                const docHeight = document.body.scrollHeight - window.innerHeight;
                const scrollPercent = (scrollTop / docHeight) * 100;
                
                progressBar.style.width = scrollPercent + '%';
            });
        }
    }

    /**
     * Cursor Follower
     */
    function initCursorFollower() {
        const cursorFollower = document.getElementById('cursor-follower');
        
        if (cursorFollower) {
            let mouseX = 0;
            let mouseY = 0;
            let followerX = 0;
            let followerY = 0;

            document.addEventListener('mousemove', function(e) {
                mouseX = e.clientX;
                mouseY = e.clientY;
            });

            function animateFollower() {
                followerX += (mouseX - followerX) * 0.1;
                followerY += (mouseY - followerY) * 0.1;
                
                cursorFollower.style.left = followerX - 12 + 'px';
                cursorFollower.style.top = followerY - 12 + 'px';
                
                requestAnimationFrame(animateFollower);
            }
            
            animateFollower();

            // Show/hide cursor follower on hover
            const interactiveElements = document.querySelectorAll('a, button, input, textarea, select');
            
            interactiveElements.forEach(element => {
                element.addEventListener('mouseenter', function() {
                    cursorFollower.style.transform = 'scale(1.5)';
                    cursorFollower.style.backgroundColor = 'rgba(57, 255, 20, 0.3)';
                });
                
                element.addEventListener('mouseleave', function() {
                    cursorFollower.style.transform = 'scale(1)';
                    cursorFollower.style.backgroundColor = 'rgba(57, 255, 20, 0.2)';
                });
            });
        }
    }

    /**
     * Smooth Scrolling for Anchor Links
     */
    function initSmoothScrolling() {
        const anchorLinks = document.querySelectorAll('a[href^="#"]');
        
        anchorLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                
                if (href === '#') return;
                
                const target = document.querySelector(href);
                
                if (target) {
                    e.preventDefault();
                    
                    const headerHeight = document.querySelector('.crystal-header-wrapper')?.offsetHeight || 0;
                    const targetPosition = target.offsetTop - headerHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    /**
     * Newsletter Form Submission
     */
    function initNewsletterForm() {
        const newsletterForm = document.getElementById('newsletter-form');
        
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const email = this.querySelector('input[name="email"]').value;
                const submitButton = this.querySelector('button[type="submit"]');
                const originalText = submitButton.textContent;
                
                // Show loading state
                submitButton.textContent = 'Subscribing...';
                submitButton.disabled = true;
                
                // AJAX request
                $.ajax({
                    url: ajax_object.ajax_url,
                    type: 'POST',
                    data: {
                        action: 'newsletter_signup',
                        email: email,
                        nonce: ajax_object.nonce
                    },
                    success: function(response) {
                        if (response.success) {
                            submitButton.textContent = 'Subscribed!';
                            submitButton.classList.add('bg-green-500');
                            newsletterForm.reset();
                            
                            setTimeout(() => {
                                submitButton.textContent = originalText;
                                submitButton.classList.remove('bg-green-500');
                                submitButton.disabled = false;
                            }, 3000);
                        } else {
                            alert('Error: ' + response.data);
                            submitButton.textContent = originalText;
                            submitButton.disabled = false;
                        }
                    },
                    error: function() {
                        alert('An error occurred. Please try again.');
                        submitButton.textContent = originalText;
                        submitButton.disabled = false;
                    }
                });
            });
        }
    }

    /**
     * Scroll Animations
     */
    function initAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                }
            });
        }, observerOptions);

        // Observe elements for animation
        const animatedElements = document.querySelectorAll('.glass-effect, .text-gradient, h1, h2, h3');
        animatedElements.forEach(el => observer.observe(el));
    }

    /**
     * Trust Ticker Animation
     */
    function initTrustTicker() {
        const ticker = document.querySelector('.animate-scroll');
        
        if (ticker) {
            // Clone the content for seamless scrolling
            const content = ticker.innerHTML;
            ticker.innerHTML = content + content;
            
            // Add CSS animation
            const style = document.createElement('style');
            style.textContent = `
                @keyframes scroll {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .animate-scroll {
                    animation: scroll 20s linear infinite;
                }
            `;
            document.head.appendChild(style);
        }
    }

    /**
     * Parallax Effect for Hero Section
     */
    function initParallax() {
        const heroSection = document.querySelector('section:first-of-type');
        
        if (heroSection) {
            window.addEventListener('scroll', function() {
                const scrolled = window.pageYOffset;
                const rate = scrolled * -0.5;
                
                heroSection.style.transform = `translateY(${rate}px)`;
            });
        }
    }

    /**
     * Lazy Loading for Images
     */
    function initLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }

    /**
     * Form Validation
     */
    function initFormValidation() {
        const forms = document.querySelectorAll('form');
        
        forms.forEach(form => {
            form.addEventListener('submit', function(e) {
                const requiredFields = form.querySelectorAll('[required]');
                let isValid = true;
                
                requiredFields.forEach(field => {
                    if (!field.value.trim()) {
                        isValid = false;
                        field.classList.add('border-red-500');
                        
                        // Remove error class after user starts typing
                        field.addEventListener('input', function() {
                            this.classList.remove('border-red-500');
                        });
                    }
                });
                
                if (!isValid) {
                    e.preventDefault();
                    alert('Please fill in all required fields.');
                }
            });
        });
    }

    /**
     * Initialize Lucide Icons
     */
    function initLucideIcons() {
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }

    // Initialize additional features
    $(window).on('load', function() {
        initParallax();
        initLazyLoading();
        initFormValidation();
        initLucideIcons();
    });

    /**
     * Utility Functions
     */
    
    // Debounce function for performance
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Throttle function for scroll events
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    // Optimize scroll events
    const optimizedScrollHandler = throttle(function() {
        // Scroll-based animations and effects
        const scrollTop = window.pageYOffset;
        
        // Header background opacity based on scroll
        const header = document.querySelector('.crystal-header');
        if (header) {
            const opacity = Math.min(scrollTop / 100, 1);
            header.style.background = `rgba(255, 255, 255, ${0.08 + (opacity * 0.02)})`;
        }
    }, 16); // ~60fps

    window.addEventListener('scroll', optimizedScrollHandler);

    // Handle window resize
    const optimizedResizeHandler = debounce(function() {
        // Recalculate layouts and positions
        initTrustTicker();
    }, 250);

    window.addEventListener('resize', optimizedResizeHandler);

})(jQuery);
