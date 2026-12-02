// TDK Cleaning Solutions - Main JavaScript File

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Initializing TDK Cleaning Solutions...');
    
    initializeNavigation();  // Must be FIRST!
    initializeAnimations();
    initializeSliders();
    initializePricingCalculator();
    initializeReferralCalculator();
    initializeFAQ();
    initializeForms();
    initializeTestimonialFilters();
    initializeScrollAnimations();
    initializeModals();
    initializeStickyNav();
    initializeContactForm(); // Added initialization for contact form
    initializeQuoteForm();   // Added initialization for quote form
    
    // Initial fade-in animations
    triggerInitialAnimations();
    
    // Initialize WhatsApp widget
    if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
        createWhatsAppWidget();
    }
    
    // Also show on desktop after 15 seconds
    setTimeout(() => {
        if (!document.getElementById('whatsapp-widget')) {
            createWhatsAppWidget();
        }
    }, 15000);
});

// ===== NAVIGATION FUNCTIONS =====
function initializeNavigation() {
    console.log('Initializing navigation...');
    
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        console.log('Mobile menu elements found');
        
        // UGF-style mobile menu toggle
        mobileMenuBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            console.log('Mobile menu button clicked');
            
            // Toggle mobile menu
            mobileMenu.classList.toggle('active');
            
            // Toggle icon
            const icon = mobileMenuBtn.querySelector('i');
            if (mobileMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
                console.log('Menu opened');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
                console.log('Menu closed');
            }
            
            // Update aria attributes
            const expanded = mobileMenu.classList.contains('active');
            mobileMenuBtn.setAttribute('aria-expanded', expanded);
        });
        
        // Close mobile menu when clicking on links
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                console.log('Mobile link clicked, closing menu');
                mobileMenu.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (mobileMenu.classList.contains('active') && 
                !mobileMenu.contains(e.target) && 
                !mobileMenuBtn.contains(e.target)) {
                console.log('Clicked outside, closing menu');
                mobileMenu.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            }
        });
        
        // Close on Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
                console.log('Escape pressed, closing menu');
                mobileMenu.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            }
        });
    } else {
        console.warn('Mobile menu elements not found:', { mobileMenuBtn, mobileMenu });
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// UGF-style sticky navigation
function initializeStickyNav() {
    const nav = document.getElementById('main-nav');
    if (!nav) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });
}

// ===== ANIMATIONS =====
function initializeAnimations() {
    console.log('Initializing animations...');
    
    // Typewriter effect for hero text
    if (document.getElementById('typed-text') && typeof Typed !== 'undefined') {
        try {
            new Typed('#typed-text', {
                strings: [
                    'Professional Home & Housekeeping Services in Kampala',
                    'Cleaning You Can Trust',
                    'Reliable & Affordable Cleaning Services'
                ],
                typeSpeed: 50,
                backSpeed: 30,
                backDelay: 2000,
                loop: true,
                showCursor: true,
                cursorChar: '|'
            });
            console.log('Typed.js initialized');
        } catch (error) {
            console.error('Typed.js error:', error);
        }
    }
}

function triggerInitialAnimations() {
    // Trigger initial fade-in animations
    const fadeElements = document.querySelectorAll('.animate-fade-in-up');
    fadeElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
            el.style.transition = 'all 0.6s ease-out';
        }, 100 + (index * 100));
    });
}

// ===== SLIDERS =====
function initializeSliders() {
    console.log('Initializing sliders...');
    
    // Testimonial slider
    if (document.getElementById('testimonial-slider') && typeof Splide !== 'undefined') {
        try {
            new Splide('#testimonial-slider', {
                type: 'loop',
                perPage: 1,
                perMove: 1,
                gap: '2rem',
                autoplay: true,
                interval: 5000,
                pauseOnHover: true,
                breakpoints: {
                    768: {
                        perPage: 1,
                    }
                }
            }).mount();
            console.log('Testimonial slider initialized');
        } catch (error) {
            console.error('Splide slider error:', error);
        }
    }
    
    // Gallery slider
    if (document.getElementById('gallery-slider') && typeof Splide !== 'undefined') {
        try {
            new Splide('#gallery-slider', {
                type: 'slide',
                perPage: 1,
                perMove: 1,
                gap: '1rem',
                autoplay: true,
                interval: 4000,
                pauseOnHover: true,
                arrows: true,
                pagination: true,
                breakpoints: {
                    1024: { perPage: 1 },
                    768: { perPage: 1 },
                    640: { perPage: 1 }
                }
            }).mount();
            console.log('Gallery slider initialized');
        } catch (error) {
            console.error('Gallery slider error:', error);
        }
    }
    
    // Mobile gallery slider
    if (document.getElementById('mobile-gallery-slider') && typeof Splide !== 'undefined') {
        try {
            new Splide('#mobile-gallery-slider', {
                type: 'loop',
                perPage: 1,
                perMove: 1,
                gap: '1rem',
                autoplay: true,
                interval: 3000,
                pauseOnHover: true,
                breakpoints: {
                    768: { perPage: 1 }
                }
            }).mount();
            console.log('Mobile gallery slider initialized');
        } catch (error) {
            console.error('Mobile gallery slider error:', error);
        }
    }
}

// ===== PRICING CALCULATOR =====
function initializePricingCalculator() {
    const serviceType = document.getElementById('service-type');
    const propertySize = document.getElementById('property-size');
    const frequency = document.getElementById('frequency');
    const calculatedPrice = document.getElementById('calculated-price');
    
    if (!serviceType || !propertySize || !frequency || !calculatedPrice) return;
    
    const pricingMatrix = {
        daily: {
            bedsitter: 30000,
            '1bedroom': 35000,
            '2bedroom': 45000,
            '3bedroom': 55000,
            '4bedroom': 65000
        },
        weekly: {
            bedsitter: 150000,
            '1bedroom': 170000,
            '2bedroom': 220000,
            '3bedroom': 270000,
            '4bedroom': 320000
        },
        monthly: {
            bedsitter: 600000,
            '1bedroom': 700000,
            '2bedroom': 900000,
            '3bedroom': 1100000,
            '4bedroom': 1300000
        },
        fullday: {
            bedsitter: 1200000,
            '1bedroom': 1300000,
            '2bedroom': 1400000,
            '3bedroom': 1500000,
            '4bedroom': 1600000
        },
        livein: {
            bedsitter: 700000,
            '1bedroom': 750000,
            '2bedroom': 800000,
            '3bedroom': 850000,
            '4bedroom': 1000000
        }
    };
    
    function updatePrice() {
        const service = serviceType.value;
        const size = propertySize.value;
        const freq = frequency.value;
        
        if (!pricingMatrix[service] || !pricingMatrix[service][size]) {
            calculatedPrice.textContent = 'UGX 0';
            return;
        }
        
        let basePrice = pricingMatrix[service][size];
        calculatedPrice.textContent = `UGX ${basePrice.toLocaleString()}`;
    }
    
    serviceType.addEventListener('change', updatePrice);
    propertySize.addEventListener('change', updatePrice);
    frequency.addEventListener('change', updatePrice);
    
    // Initial calculation
    updatePrice();
}

// ===== REFERRAL CALCULATOR =====
function initializeReferralCalculator() {
    const dailyReferrals = document.getElementById('daily-referrals');
    const weeklyReferrals = document.getElementById('weekly-referrals');
    const monthlyReferrals = document.getElementById('monthly-referrals');
    const fulldayReferrals = document.getElementById('fullday-referrals');
    const liveinReferrals = document.getElementById('livein-referrals');
    
    const dailyCount = document.getElementById('daily-count');
    const weeklyCount = document.getElementById('weekly-count');
    const monthlyCount = document.getElementById('monthly-count');
    const fulldayCount = document.getElementById('fullday-count');
    const liveinCount = document.getElementById('livein-count');
    
    const dailyEarnings = document.getElementById('daily-earnings');
    const weeklyEarnings = document.getElementById('weekly-earnings');
    const monthlyEarnings = document.getElementById('monthly-earnings');
    const fulldayEarnings = document.getElementById('fullday-earnings');
    const liveinEarnings = document.getElementById('livein-earnings');
    
    const totalEarnings = document.getElementById('total-earnings');
    const annualEarnings = document.getElementById('annual-earnings');
    
    if (!dailyReferrals || !totalEarnings) return;
    
    const commissionRates = {
        daily: 5000,
        weekly: 15000,
        monthly: 25000,
        fullday: 50000,
        livein: 75000
    };
    
    function updateReferralEarnings() {
        const daily = parseInt(dailyReferrals.value) || 0;
        const weekly = parseInt(weeklyReferrals.value) || 0;
        const monthly = parseInt(monthlyReferrals.value) || 0;
        const fullday = parseInt(fulldayReferrals.value) || 0;
        const livein = parseInt(liveinReferrals.value) || 0;
        
        // Update counts
        if (dailyCount) dailyCount.textContent = daily;
        if (weeklyCount) weeklyCount.textContent = weekly;
        if (monthlyCount) monthlyCount.textContent = monthly;
        if (fulldayCount) fulldayCount.textContent = fullday;
        if (liveinCount) liveinCount.textContent = livein;
        
        // Calculate earnings
        const dailyEarn = daily * commissionRates.daily;
        const weeklyEarn = weekly * commissionRates.weekly;
        const monthlyEarn = monthly * commissionRates.monthly;
        const fulldayEarn = fullday * commissionRates.fullday;
        const liveinEarn = livein * commissionRates.livein;
        
        const total = dailyEarn + weeklyEarn + monthlyEarn + fulldayEarn + liveinEarn;
        
        // Update earnings display
        if (dailyEarnings) dailyEarnings.textContent = `UGX ${dailyEarn.toLocaleString()}`;
        if (weeklyEarnings) weeklyEarnings.textContent = `UGX ${weeklyEarn.toLocaleString()}`;
        if (monthlyEarnings) monthlyEarnings.textContent = `UGX ${monthlyEarn.toLocaleString()}`;
        if (fulldayEarnings) fulldayEarnings.textContent = `UGX ${fulldayEarn.toLocaleString()}`;
        if (liveinEarnings) liveinEarnings.textContent = `UGX ${liveinEarn.toLocaleString()}`;
        
        if (totalEarnings) totalEarnings.textContent = `UGX ${total.toLocaleString()}`;
        if (annualEarnings) annualEarnings.textContent = `UGX ${(total * 12).toLocaleString()}`;
    }
    
    dailyReferrals.addEventListener('input', updateReferralEarnings);
    weeklyReferrals.addEventListener('input', updateReferralEarnings);
    monthlyReferrals.addEventListener('input', updateReferralEarnings);
    fulldayReferrals.addEventListener('input', updateReferralEarnings);
    liveinReferrals.addEventListener('input', updateReferralEarnings);
    
    // Initial calculation
    updateReferralEarnings();
}

// ===== FAQ FUNCTIONS =====
function initializeFAQ() {
    // FAQ search functionality
    const searchInput = document.getElementById('faq-search');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const faqItems = document.querySelectorAll('.faq-item');
            
            faqItems.forEach(item => {
                const questionElement = item.querySelector('.faq-question span');
                const answerElement = item.querySelector('.faq-content p');
                
                if (!questionElement || !answerElement) return;
                
                const question = questionElement.textContent.toLowerCase();
                const answer = answerElement.textContent.toLowerCase();
                
                if (question.includes(searchTerm) || answer.includes(searchTerm)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    }
    
    // Initialize FAQ toggles
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.parentElement;
            const content = faqItem.querySelector('.faq-content');
            const icon = this.querySelector('.faq-icon');
            
            if (content && icon) {
                // Close all other FAQ items
                document.querySelectorAll('.faq-item').forEach(item => {
                    if (item !== faqItem) {
                        item.querySelector('.faq-content')?.classList.remove('active');
                        item.querySelector('.faq-icon')?.classList.remove('active');
                    }
                });
                
                // Toggle current FAQ item
                content.classList.toggle('active');
                icon.classList.toggle('active');
            }
        });
    });
}

function filterFAQ(category) {
    const filterBtns = document.querySelectorAll('.faq-filter-btn');
    const faqItems = document.querySelectorAll('.faq-item');
    
    // Update active button
    filterBtns.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // Filter FAQ items
    faqItems.forEach(item => {
        if (category === 'all' || item.dataset.category === category) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

// ===== FORM FUNCTIONS =====
function initializeForms() {
    // Initialize review form
    const reviewForm = document.getElementById('review-form');
    if (reviewForm) {
        reviewForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmission(this, 'review');
        });
        
        // Star rating
        const starBtns = document.querySelectorAll('.star-btn');
        starBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const rating = parseInt(this.dataset.rating);
                starBtns.forEach((star, index) => {
                    if (index < rating) {
                        star.style.color = '#fbbf24';
                    } else {
                        star.style.color = '#d1d5db';
                    }
                });
            });
        });
    }
    
    // Job application form
    const jobForm = document.getElementById('job-form');
    if (jobForm) {
        jobForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmission(this, 'job');
        });
    }
}

// Initialize quote form separately
function initializeQuoteForm() {
    const quoteForm = document.getElementById('quote-form');
    if (quoteForm) {
        quoteForm.addEventListener('submit', submitQuoteForm);
    }
}

// Initialize contact form
function initializeContactForm() {
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', submitContactForm);
    }
}

function handleFormSubmission(form, type) {
    // Collect form data
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Show success message
    showNotification(`${type.charAt(0).toUpperCase() + type.slice(1)} submitted successfully! We'll contact you within 2 hours.`, 'success');
    
    // Reset form
    form.reset();
    
    // Close modal if open
    closeQuoteModal();
    closeJobModal();
}

// ===== TESTIMONIAL FILTERS =====
function initializeTestimonialFilters() {
    // Initialize filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const location = this.dataset.filter || 'all';
            filterTestimonials(location);
        });
    });
}

function filterTestimonials(location) {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    
    // Update active button
    filterBtns.forEach(btn => btn.classList.remove('active'));
    
    // Find and activate the clicked button
    filterBtns.forEach(btn => {
        if (btn.dataset.filter === location) {
            btn.classList.add('active');
        }
    });
    
    // Filter testimonials
    testimonialCards.forEach(card => {
        if (location === 'all' || card.dataset.location === location) {
            card.style.display = 'block';
            if (typeof anime !== 'undefined') {
                anime({
                    targets: card,
                    opacity: [0, 1],
                    translateY: [20, 0],
                    duration: 500,
                    easing: 'easeOutQuad'
                });
            } else {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
                card.style.transition = 'all 0.3s ease-out';
            }
        } else {
            if (typeof anime !== 'undefined') {
                anime({
                    targets: card,
                    opacity: 0,
                    translateY: 20,
                    duration: 300,
                    easing: 'easeInQuad',
                    complete: function() {
                        card.style.display = 'none';
                    }
                });
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                card.style.transition = 'all 0.3s ease-out';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        }
    });
}

// ===== SCROLL ANIMATIONS =====
function initializeScrollAnimations() {
    if (!('IntersectionObserver' in window)) return;
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe all fade-in elements
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}

// ===== MODAL FUNCTIONS =====
function initializeModals() {
    // Close modals when clicking outside
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            e.target.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
    
    // Handle escape key for modals
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const activeModal = document.querySelector('.modal.active');
            if (activeModal) {
                activeModal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        }
    });
}

function openQuoteModal() {
    const modal = document.getElementById('quote-modal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeQuoteModal() {
    const modal = document.getElementById('quote-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

function openJobModal() {
    const modal = document.getElementById('job-modal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeJobModal() {
    const modal = document.getElementById('job-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// ===== UTILITY FUNCTIONS =====
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg max-w-sm ${
        type === 'success' ? 'bg-green-500 text-white' : 
        type === 'error' ? 'bg-red-500 text-white' : 
        'bg-blue-500 text-white'
    }`;
    notification.textContent = message;
    notification.style.opacity = '0';
    notification.style.transform = 'translateX(300px)';
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(0)';
        notification.style.transition = 'all 0.3s ease-out';
    }, 10);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(300px)';
        setTimeout(() => {
            if (notification.parentNode) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// Quote request function
function requestQuote() {
    openQuoteModal();
}

// Join referral program function
function joinReferralProgram() {
    showNotification('Thank you for your interest! We will contact you with referral program details.', 'success');
}

// Smooth scroll to top function
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Add scroll to top button when page is scrolled
let scrollToTopBtn = null;

document.addEventListener('scroll', function() {
    if (!scrollToTopBtn) {
        scrollToTopBtn = document.createElement('button');
        scrollToTopBtn.id = 'scroll-to-top';
        scrollToTopBtn.innerHTML = '↑';
        scrollToTopBtn.className = 'fixed bottom-24 right-4 w-12 h-12 bg-blue-600 text-white rounded-full shadow-lg opacity-0 transition-opacity duration-300 hover:bg-blue-700 z-40';
        scrollToTopBtn.onclick = scrollToTop;
        scrollToTopBtn.setAttribute('aria-label', 'Scroll to top');
        document.body.appendChild(scrollToTopBtn);
    }
    
    if (window.pageYOffset > 300) {
        scrollToTopBtn.style.opacity = '1';
    } else {
        scrollToTopBtn.style.opacity = '0';
    }
});

// Enhanced Form Handler with WhatsApp Integration
async function submitQuoteForm(event) {
    event.preventDefault();
    
    const form = event.target;
    const submitBtn = form.querySelector('#submit-btn');
    const submitText = form.querySelector('#submit-text');
    const loadingSpinner = form.querySelector('#loading-spinner');
    const formMessage = form.querySelector('#form-message');
    
    if (!submitBtn || !submitText || !loadingSpinner || !formMessage) return;
    
    // Show loading state
    submitBtn.disabled = true;
    submitText.classList.add('hidden');
    loadingSpinner.classList.remove('hidden');
    formMessage.classList.add('hidden');
    
    // Collect form data
    const formData = new FormData(form);
    
    try {
        // In a real implementation, you would send this to your server
        // For now, we'll simulate a successful response
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const result = {
            success: true,
            message: 'Quote request submitted successfully!',
            whatsapp_link: 'https://wa.me/256776991365?text=' + encodeURIComponent(buildWhatsAppMessage(form))
        };
        
        if (result.success) {
            // SUCCESS - Show WhatsApp follow-up option
            formMessage.innerHTML = `
                <div class="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div class="flex items-start">
                        <div class="flex-shrink-0">
                            <i class="fas fa-check-circle text-green-600 text-xl"></i>
                        </div>
                        <div class="ml-3">
                            <h3 class="text-sm font-medium text-green-800">
                                ${result.message}
                            </h3>
                            <div class="mt-2">
                                <div class="text-sm text-green-700">
                                    <p>We'll contact you within 2 hours.</p>
                                    ${result.whatsapp_link ? `
                                    <div class="mt-3">
                                        <a href="${result.whatsapp_link}" 
                                           target="_blank"
                                           class="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                                            <i class="fab fa-whatsapp mr-2"></i>
                                            Open WhatsApp to Confirm
                                        </a>
                                    </div>
                                    ` : ''}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            formMessage.classList.remove('hidden');
            
            // Reset form after delay
            setTimeout(() => {
                form.reset();
            }, 3000);
            
            // Close modal after 5 seconds
            setTimeout(() => {
                closeQuoteModal();
            }, 5000);
            
        } else {
            // ERROR
            formMessage.innerHTML = `
                <div class="bg-red-50 border border-red-200 rounded-lg p-4">
                    <div class="flex">
                        <div class="flex-shrink-0">
                            <i class="fas fa-exclamation-triangle text-red-600"></i>
                        </div>
                        <div class="ml-3">
                            <h3 class="text-sm font-medium text-red-800">
                                ${result.message || 'Something went wrong'}
                            </h3>
                            <div class="mt-2 text-sm text-red-700">
                                <p>Please try again or contact us directly:</p>
                                <div class="mt-2 space-x-2">
                                    <a href="tel:+256776991365" 
                                       class="inline-flex items-center px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200">
                                        <i class="fas fa-phone mr-1"></i>Call Us
                                    </a>
                                    <a href="https://wa.me/256776991365" 
                                       target="_blank"
                                       class="inline-flex items-center px-3 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200">
                                        <i class="fab fa-whatsapp mr-1"></i>WhatsApp
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            formMessage.classList.remove('hidden');
        }
    } catch (error) {
        // NETWORK ERROR
        formMessage.innerHTML = `
            <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div class="flex">
                    <div class="flex-shrink-0">
                        <i class="fas fa-wifi text-yellow-600"></i>
                    </div>
                    <div class="ml-3">
                        <h3 class="text-sm font-medium text-yellow-800">
                            Network Error
                        </h3>
                        <div class="mt-2 text-sm text-yellow-700">
                            <p>Please send your request directly via WhatsApp:</p>
                            <div class="mt-3">
                                <a href="https://wa.me/256776991365?text=${encodeURIComponent(buildWhatsAppMessage(form))}" 
                                   target="_blank"
                                   class="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold">
                                    <i class="fab fa-whatsapp mr-2"></i>
                                    Send via WhatsApp
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        formMessage.classList.remove('hidden');
    } finally {
        // Reset button state
        submitBtn.disabled = false;
        submitText.classList.remove('hidden');
        loadingSpinner.classList.add('hidden');
    }
}

// Contact Form Handler
async function submitContactForm(event) {
    event.preventDefault();
    
    const form = event.target;
    const submitBtn = form.querySelector('#contact-submit-btn');
    const submitText = form.querySelector('#contact-submit-text');
    const loadingSpinner = form.querySelector('#contact-loading-spinner');
    const formMessage = form.querySelector('#contact-form-message');
    
    if (!submitBtn || !submitText || !loadingSpinner || !formMessage) return;
    
    // Show loading state
    submitBtn.disabled = true;
    submitText.classList.add('hidden');
    loadingSpinner.classList.remove('hidden');
    formMessage.classList.add('hidden');
    
    // Collect form data
    const formData = new FormData(form);
    
    try {
        // In a real implementation, you would send this to your server
        // For now, we'll simulate a successful response
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const result = {
            success: true,
            message: 'Contact request submitted successfully!',
            whatsapp_link: 'https://wa.me/256776991365?text=' + encodeURIComponent(buildContactWhatsAppMessage(form))
        };
        
        if (result.success) {
            // SUCCESS
            formMessage.innerHTML = `
                <div class="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div class="flex items-start">
                        <div class="flex-shrink-0">
                            <i class="fas fa-check-circle text-green-600 text-xl"></i>
                        </div>
                        <div class="ml-3">
                            <h3 class="text-sm font-medium text-green-800">
                                ${result.message}
                            </h3>
                            <div class="mt-2">
                                <div class="text-sm text-green-700">
                                    <p>We'll contact you within 2 hours.</p>
                                    ${result.whatsapp_link ? `
                                    <div class="mt-3">
                                        <a href="${result.whatsapp_link}" 
                                           target="_blank"
                                           class="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                                            <i class="fab fa-whatsapp mr-2"></i>
                                            Open WhatsApp to Confirm
                                        </a>
                                    </div>
                                    ` : ''}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            formMessage.classList.remove('hidden');
            
            // Reset form after delay
            setTimeout(() => {
                form.reset();
            }, 3000);
            
        } else {
            // ERROR
            formMessage.innerHTML = `
                <div class="bg-red-50 border border-red-200 rounded-lg p-4">
                    <div class="flex">
                        <div class="flex-shrink-0">
                            <i class="fas fa-exclamation-triangle text-red-600"></i>
                        </div>
                        <div class="ml-3">
                            <h3 class="text-sm font-medium text-red-800">
                                ${result.message || 'Something went wrong'}
                            </h3>
                            <div class="mt-2 text-sm text-red-700">
                                <p>Please try again or contact us directly:</p>
                                <div class="mt-2 space-x-2">
                                    <a href="tel:+256776991365" 
                                       class="inline-flex items-center px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200">
                                        <i class="fas fa-phone mr-1"></i>Call Us
                                    </a>
                                    <a href="https://wa.me/256776991365" 
                                       target="_blank"
                                       class="inline-flex items-center px-3 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200">
                                        <i class="fab fa-whatsapp mr-1"></i>WhatsApp
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            formMessage.classList.remove('hidden');
        }
    } catch (error) {
        // NETWORK ERROR
        formMessage.innerHTML = `
            <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div class="flex">
                    <div class="flex-shrink-0">
                        <i class="fas fa-wifi text-yellow-600"></i>
                    </div>
                    <div class="ml-3">
                        <h3 class="text-sm font-medium text-yellow-800">
                            Network Error
                        </h3>
                        <div class="mt-2 text-sm text-yellow-700">
                            <p>Please send your request directly via WhatsApp:</p>
                            <div class="mt-3">
                                <a href="https://wa.me/256776991365?text=${encodeURIComponent(buildContactWhatsAppMessage(form))}" 
                                   target="_blank"
                                   class="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold">
                                    <i class="fab fa-whatsapp mr-2"></i>
                                    Send via WhatsApp
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        formMessage.classList.remove('hidden');
    } finally {
        // Reset button state
        submitBtn.disabled = false;
        submitText.classList.remove('hidden');
        loadingSpinner.classList.add('hidden');
    }
}

function buildContactWhatsAppMessage(form) {
    const formData = new FormData(form);
    const name = formData.get('name') || '';
    const phone = formData.get('phone') || '';
    const service = formData.get('service') || '';
    const message = formData.get('message') || '';
    
    return `Hello TDK Cleaning! I tried to submit the contact form on your website but had an issue.

My details:
• Name: ${name}
• Phone: ${phone}
• Service: ${service}
• Message: ${message}

Please contact me. Thank you!`;
}

// Build WhatsApp message from form data
function buildWhatsAppMessage(form) {
    const formData = new FormData(form);
    const name = formData.get('name') || '';
    const phone = formData.get('phone') || '';
    const service = formData.get('service') || '';
    const property_size = formData.get('property_size') || '';
    const location = formData.get('location') || '';
    const preferred_date = formData.get('preferred_date') || '';
    const form_type = formData.get('form_type') || 'quote_request';
    
    // Match PHP format
    return `🚨 NEW CUSTOMER REQUEST 🚨

📋 Type: ${form_type.replace('_', ' ').toUpperCase()}
👤 Name: ${name}
📞 Phone: ${phone}
🏠 Service: ${service}
📏 Property: ${property_size}
📍 Location: ${location}
📅 When: ${preferred_date}
⏰ Time: ${new Date().toLocaleTimeString()}

💬 Quick Actions:
1. Call: ${phone}
2. WhatsApp: https://wa.me/${phone}

📍 TDK Cleaning Solutions - Kampala`;
}

// WhatsApp Widget with auto-message
function createWhatsAppWidget() {
    if (document.getElementById('whatsapp-widget')) return;
    
    const widgetHTML = `
    <div id="whatsapp-widget" class="fixed bottom-6 right-6 z-40">
        <div class="flex flex-col items-end space-y-3">
            <!-- Message Bubble -->
            <div id="whatsapp-message" class="bg-white p-4 rounded-2xl shadow-xl max-w-xs hidden border border-gray-200">
                <div class="flex items-start space-x-3">
                    <div class="flex-shrink-0">
                        <img src="resources/Logo.jpeg" alt="TDK Logo" class="w-10 h-10 rounded-lg">
                    </div>
                    <div>
                        <p class="text-gray-800 text-sm font-medium">Need cleaning help? 🧹</p>
                        <p class="text-gray-600 text-xs mt-1">Chat with us on WhatsApp for instant quotes!</p>
                        <div class="text-right text-xs text-gray-500 mt-2">TDK Cleaning</div>
                    </div>
                </div>
                <button onclick="closeWhatsAppMessage()" class="absolute top-2 right-2 text-gray-400 hover:text-gray-600">
                    <i class="fas fa-times text-xs"></i>
                </button>
            </div>
            
            <!-- WhatsApp Button -->
            <button id="whatsapp-button" 
                    class="whatsapp-button bg-green-500 text-white p-4 rounded-full hover:bg-green-600 transition-all duration-300 shadow-2xl hover:shadow-3xl hover:scale-110 focus:outline-none focus:ring-4 focus:ring-green-300"
                    aria-label="Chat on WhatsApp"
                    onclick="openWhatsAppChat()">
                <i class="fab fa-whatsapp text-3xl"></i>
                <div class="absolute -top-1 -right-1 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center animate-pulse">
                    <span class="text-white text-xs font-bold">!</span>
                </div>
            </button>
        </div>
    </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', widgetHTML);
    
    // Auto-show message after 8 seconds
    setTimeout(() => {
        const messageBubble = document.getElementById('whatsapp-message');
        if (messageBubble) {
            messageBubble.classList.remove('hidden');
        }
    }, 8000);
}

// Open WhatsApp chat with pre-filled message
function openWhatsAppChat() {
    const pageTitle = document.title;
    const pageUrl = window.location.href;
    
    const message = `Hello TDK Cleaning! 👋

I'm visiting your website (${pageUrl}) and I'm interested in your cleaning services.

Could you please:
1. Send me your price list
2. Tell me about availability
3. Answer a few questions

Thank you!`;
    
    window.open(`https://wa.me/256776991365?text=${encodeURIComponent(message)}`, '_blank');
}

function closeWhatsAppMessage() {
    const messageBubble = document.getElementById('whatsapp-message');
    if (messageBubble) {
        messageBubble.classList.add('hidden');
    }
}

// Initialize everything
console.log('TDK Cleaning Solutions website loaded successfully!');