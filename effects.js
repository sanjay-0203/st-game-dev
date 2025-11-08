/**
 * Asylum Gaming - Enhanced Effects and Animations
 * Handles parallax, tilt, typewriter, and other interactive effects
 */

class EffectsController {
    constructor() {
        this.parallaxLayers = [];
        this.tiltCards = [];
        this.isLandingPage = true;
        
        this.init();
    }
    
    init() {
        console.log('🎨 Initializing effects controller...');
        
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.initEffects());
        } else {
            this.initEffects();
        }
    }
    
    initEffects() {
        this.initParallax();
        this.initTiltEffect();
        this.initTypewriter();
        this.initScrollAnimations();
        this.initHeaderScroll();
        this.initParticleInteraction();
        
        console.log('✨ Effects initialized');
    }
    
    /**
     * Parallax Effect
     * Move background layers at different speeds based on mouse position
     */
    initParallax() {
        this.parallaxLayers = document.querySelectorAll('.parallax-layer');
        
        if (this.parallaxLayers.length === 0) return;
        
        document.addEventListener('mousemove', (e) => {
            if (!this.isLandingPage) return;
            
            const mouseX = e.clientX / window.innerWidth;
            const mouseY = e.clientY / window.innerHeight;
            
            this.parallaxLayers.forEach((layer, index) => {
                const depth = (index + 1) * 20; // Different depth for each layer
                const moveX = (mouseX - 0.5) * depth;
                const moveY = (mouseY - 0.5) * depth;
                
                layer.style.transform = `translate(${moveX}px, ${moveY}px)`;
            });
        });
    }
    
    /**
     * 3D Tilt Effect for Cards
     * Cards tilt based on mouse position for 3D effect
     */
    initTiltEffect() {
        this.tiltCards = document.querySelectorAll('.floating-card[data-tilt]');
        
        this.tiltCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transition = 'none';
            });
            
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;
                
                card.style.transform = `
                    perspective(1000px) 
                    rotateX(${rotateX}deg) 
                    rotateY(${rotateY}deg) 
                    translateY(-20px) 
                    scale(1.05)
                `;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transition = 'all 0.4s cubic-bezier(0.23, 1, 0.32, 1)';
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)';
            });
        });
    }
    
    /**
     * Typewriter Effect
     * Animated typing for tagline
     */
    initTypewriter() {
        const taglineElement = document.getElementById('tagline');
        if (!taglineElement) return;
        
        const text = taglineElement.textContent;
        taglineElement.textContent = '';
        taglineElement.style.display = 'inline-block';
        
        let charIndex = 0;
        
        const typeChar = () => {
            if (charIndex < text.length) {
                taglineElement.textContent += text.charAt(charIndex);
                charIndex++;
                setTimeout(typeChar, 100);
            } else {
                // Remove cursor after typing is complete
                setTimeout(() => {
                    taglineElement.style.borderRight = 'none';
                }, 1000);
            }
        };
        
        // Start typing after a short delay
        setTimeout(typeChar, 1500);
    }
    
    /**
     * Scroll Animations
     * Animate elements as they come into view
     */
    initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }
            });
        }, observerOptions);
        
        // Observe all sections that should animate
        const sections = document.querySelectorAll('.slide-in-section');
        sections.forEach(section => {
            observer.observe(section);
        });
    }
    
    /**
     * Sticky Header Enhancement
     * Add special styling when header is scrolled
     */
    initHeaderScroll() {
        const header = document.querySelector('.sticky-header');
        if (!header) return;
        
        let lastScroll = 0;
        
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            
            if (currentScroll > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
            
            lastScroll = currentScroll;
        });
    }
    
    /**
     * Particle Mouse Interaction
     * Particles react to mouse movement
     */
    initParticleInteraction() {
        const particles = document.querySelectorAll('.particle');
        if (particles.length === 0) return;
        
        document.addEventListener('mousemove', (e) => {
            if (!this.isLandingPage) return;
            
            const mouseX = e.clientX;
            const mouseY = e.clientY;
            
            particles.forEach((particle, index) => {
                const rect = particle.getBoundingClientRect();
                const particleX = rect.left + rect.width / 2;
                const particleY = rect.top + rect.height / 2;
                
                const deltaX = mouseX - particleX;
                const deltaY = mouseY - particleY;
                const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
                
                // If mouse is close, move particle away
                if (distance < 200) {
                    const force = (200 - distance) / 200;
                    const moveX = (deltaX / distance) * force * -30;
                    const moveY = (deltaY / distance) * force * -30;
                    
                    particle.style.transform = `translate(${moveX}px, ${moveY}px) scale(${1 + force * 0.5})`;
                } else {
                    particle.style.transform = 'translate(0, 0) scale(1)';
                }
            });
        });
    }
    
    /**
     * Enhanced Button Ripple Effect
     * Create ripple animation on button click
     */
    addRippleEffect(button) {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.backgroundColor = 'rgba(255, 255, 255, 0.6)';
            ripple.style.pointerEvents = 'none';
            ripple.style.animation = 'ripple-animation 0.6s ease-out';
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    }
    
    /**
     * Confetti Effect
     * Create confetti particles for win animation
     */
    createConfetti(container) {
        const colors = ['#ff3366', '#00ff88', '#bb66ff', '#ffd700', '#00d4ff'];
        const confettiCount = 50;
        
        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'absolute';
            confetti.style.width = Math.random() * 10 + 5 + 'px';
            confetti.style.height = Math.random() * 10 + 5 + 'px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '50%';
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            confetti.style.opacity = '1';
            confetti.style.pointerEvents = 'none';
            
            const rotation = Math.random() * 360;
            const xMovement = (Math.random() - 0.5) * 400;
            const yMovement = -(Math.random() * 300 + 200);
            
            confetti.style.animation = `confetti-fall ${Math.random() * 2 + 2}s ease-out forwards`;
            confetti.style.transform = `translate(${xMovement}px, ${yMovement}px) rotate(${rotation}deg)`;
            
            container.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 4000);
        }
    }
    
    /**
     * Number Spin Animation
     * Animate number changes with smooth spin
     */
    animateNumberChange(element, targetNumber) {
        const duration = 500;
        const steps = 20;
        const stepDuration = duration / steps;
        let currentStep = 0;
        
        const interval = setInterval(() => {
            currentStep++;
            
            if (currentStep >= steps) {
                element.textContent = targetNumber;
                clearInterval(interval);
            } else {
                // Show random numbers during animation
                const randomNum = Math.floor(Math.random() * 10);
                element.textContent = randomNum;
            }
        }, stepDuration);
    }
    
    /**
     * Balance Update Animation
     * Smooth count-up animation for balance changes
     */
    animateBalanceChange(element, startValue, endValue, duration = 1000) {
        const startTime = performance.now();
        const difference = endValue - startValue;
        
        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function (ease-out)
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const currentValue = startValue + (difference * easeOut);
            
            element.textContent = this.formatCurrency(currentValue);
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        
        requestAnimationFrame(animate);
    }
    
    /**
     * Format currency value
     */
    formatCurrency(value) {
        return '$' + (value / 1000000).toFixed(2);
    }
    
    /**
     * Glitch Effect Trigger
     * Manually trigger glitch effect on element
     */
    triggerGlitch(element) {
        element.classList.add('glitching');
        
        setTimeout(() => {
            element.classList.remove('glitching');
        }, 500);
    }
    
    /**
     * Screen Shake Effect
     * Shake the screen for dramatic effect
     */
    shakeScreen(intensity = 10, duration = 500) {
        const gameScreen = document.getElementById('game-screen');
        if (!gameScreen) return;
        
        const startTime = performance.now();
        
        const shake = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = elapsed / duration;
            
            if (progress < 1) {
                const currentIntensity = intensity * (1 - progress);
                const x = (Math.random() - 0.5) * currentIntensity;
                const y = (Math.random() - 0.5) * currentIntensity;
                
                gameScreen.style.transform = `translate(${x}px, ${y}px)`;
                requestAnimationFrame(shake);
            } else {
                gameScreen.style.transform = 'translate(0, 0)';
            }
        };
        
        requestAnimationFrame(shake);
    }
    
    /**
     * Flash Effect
     * Quick flash of color across screen
     */
    flashScreen(color = 'rgba(255, 51, 102, 0.3)', duration = 200) {
        const flash = document.createElement('div');
        flash.style.position = 'fixed';
        flash.style.inset = '0';
        flash.style.backgroundColor = color;
        flash.style.pointerEvents = 'none';
        flash.style.zIndex = '9998';
        flash.style.opacity = '1';
        flash.style.transition = `opacity ${duration}ms ease-out`;
        
        document.body.appendChild(flash);
        
        setTimeout(() => {
            flash.style.opacity = '0';
            
            setTimeout(() => {
                flash.remove();
            }, duration);
        }, 50);
    }
    
    /**
     * Particle Burst Effect
     * Create burst of particles from a point
     */
    createParticleBurst(x, y, color) {
        const container = document.body;
        const particleCount = 20;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'fixed';
            particle.style.width = '8px';
            particle.style.height = '8px';
            particle.style.backgroundColor = color;
            particle.style.borderRadius = '50%';
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '9999';
            
            const angle = (Math.PI * 2 * i) / particleCount;
            const velocity = Math.random() * 200 + 100;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity;
            
            particle.style.animation = 'particle-burst 0.8s ease-out forwards';
            particle.style.transform = `translate(${vx}px, ${vy}px)`;
            particle.style.opacity = '0';
            
            container.appendChild(particle);
            
            setTimeout(() => {
                particle.remove();
            }, 800);
        }
    }
    
    /**
     * Set landing page state
     */
    setLandingPage(isLanding) {
        this.isLandingPage = isLanding;
    }
}

// Add CSS for particle burst animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple-animation {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
    
    @keyframes confetti-fall {
        to {
            opacity: 0;
            transform: translateY(100vh) rotate(720deg);
        }
    }
    
    @keyframes particle-burst {
        0% {
            opacity: 1;
            transform: translate(0, 0) scale(1);
        }
        100% {
            opacity: 0;
            transform: translate(var(--tx, 0), var(--ty, 0)) scale(0);
        }
    }
    
    .glitching {
        animation: glitch-shake 0.5s ease;
    }
    
    @keyframes glitch-shake {
        0%, 100% { transform: translate(0); }
        10% { transform: translate(-2px, 2px); }
        20% { transform: translate(2px, -2px); }
        30% { transform: translate(-2px, -2px); }
        40% { transform: translate(2px, 2px); }
        50% { transform: translate(-2px, 2px); }
        60% { transform: translate(2px, -2px); }
        70% { transform: translate(-2px, -2px); }
        80% { transform: translate(2px, 2px); }
        90% { transform: translate(-2px, 2px); }
    }
`;
document.head.appendChild(style);

// Initialize effects controller
const effects = new EffectsController();

// Export for use in other scripts
window.EffectsController = EffectsController;
window.effectsController = effects;

console.log('🎨 Effects module loaded');
