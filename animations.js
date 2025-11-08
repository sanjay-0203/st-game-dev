/**
 * Game Animations
 */

class GameAnimations {
    /**
     * Spin the result wheel
     */
    static async spinWheel() {
        return new Promise((resolve) => {
            const wheel = document.getElementById('result-wheel');
            const resultNumber = document.getElementById('result-number');
            
            if (!wheel || !resultNumber) {
                resolve();
                return;
            }

            // Reset result
            resultNumber.textContent = '?';
            
            // Add spinning class
            wheel.classList.add('spinning');

            // Animate numbers changing
            let counter = 0;
            const interval = setInterval(() => {
                resultNumber.textContent = Math.floor(Math.random() * 10);
                counter++;
                if (counter > 20) {
                    clearInterval(interval);
                }
            }, 100);

            // Remove spinning class after animation
            setTimeout(() => {
                clearInterval(interval);
                wheel.classList.remove('spinning');
                resolve();
            }, 2000);
        });
    }

    /**
     * Show the result number and color
     */
    static async showResult(number, color) {
        return new Promise((resolve) => {
            const resultNumber = document.getElementById('result-number');
            const colorIndicator = document.getElementById('result-color');
            
            if (!resultNumber || !colorIndicator) {
                resolve();
                return;
            }

            // Show number
            resultNumber.textContent = number;

            // Show color
            colorIndicator.className = 'result-color-indicator ' + color;

            // Pulse animation
            resultNumber.style.animation = 'none';
            setTimeout(() => {
                resultNumber.style.animation = 'winPulse 0.5s ease-out';
            }, 10);

            setTimeout(resolve, 1000);
        });
    }

    /**
     * Show win animation
     */
    static async showWin(amount) {
        return new Promise((resolve) => {
            const winAnimation = document.getElementById('win-animation');
            const winAmount = document.getElementById('win-amount');
            
            if (!winAnimation || !winAmount) {
                resolve();
                return;
            }

            // Set win amount
            winAmount.textContent = '+' + amount;

            // Show animation
            winAnimation.classList.remove('hidden');

            // Create confetti
            this.createConfetti();
            
            // Use effects controller for enhanced effects
            if (window.effectsController) {
                window.effectsController.flashScreen('rgba(0, 255, 136, 0.3)', 300);
                // Add screen shake for big wins
                const winValue = parseFloat(amount.replace(/[$,]/g, ''));
                if (winValue > 50) {
                    setTimeout(() => {
                        window.effectsController.shakeScreen(5, 300);
                    }, 200);
                }
            }

            // Hide after animation
            setTimeout(() => {
                winAnimation.classList.add('hidden');
                resolve();
            }, 3000);
        });
    }

    /**
     * Show loss animation
     */
    static async showLoss() {
        return new Promise((resolve) => {
            const resultText = document.getElementById('result-text');
            const resultMessage = document.getElementById('result-message');
            
            if (resultText && resultMessage) {
                resultMessage.textContent = 'Better luck next time!';
                resultMessage.style.color = '#ff3366';
                resultText.classList.remove('hidden');

                setTimeout(() => {
                    resultText.classList.add('hidden');
                    resolve();
                }, 2000);
            } else {
                resolve();
            }
        });
    }

    /**
     * Create confetti effect
     */
    static createConfetti() {
        const confettiContainer = document.getElementById('confetti');
        if (!confettiContainer) return;

        confettiContainer.innerHTML = '';

        const colors = ['#ff3366', '#00ff88', '#bb66ff', '#ffd700'];
        const count = 50;

        for (let i = 0; i < count; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'absolute';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-10px';
            confetti.style.borderRadius = '50%';
            confetti.style.opacity = '0.8';
            confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
            confetti.style.animation = `confettiFall ${2 + Math.random() * 2}s linear forwards`;
            
            confettiContainer.appendChild(confetti);
        }

        // Add CSS animation if not exists
        if (!document.getElementById('confetti-style')) {
            const style = document.createElement('style');
            style.id = 'confetti-style';
            style.textContent = `
                @keyframes confettiFall {
                    to {
                        top: 100vh;
                        transform: translateY(100vh) rotate(720deg);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    /**
     * Fade in element
     */
    static fadeIn(element, duration = 300) {
        return new Promise((resolve) => {
            element.style.opacity = '0';
            element.style.display = 'flex';
            
            let opacity = 0;
            const interval = setInterval(() => {
                opacity += 0.1;
                element.style.opacity = opacity;
                
                if (opacity >= 1) {
                    clearInterval(interval);
                    resolve();
                }
            }, duration / 10);
        });
    }

    /**
     * Fade out element
     */
    static fadeOut(element, duration = 300) {
        return new Promise((resolve) => {
            let opacity = 1;
            const interval = setInterval(() => {
                opacity -= 0.1;
                element.style.opacity = opacity;
                
                if (opacity <= 0) {
                    clearInterval(interval);
                    element.style.display = 'none';
                    resolve();
                }
            }, duration / 10);
        });
    }

    /**
     * Pulse element
     */
    static pulse(element) {
        element.style.animation = 'none';
        setTimeout(() => {
            element.style.animation = 'winPulse 0.5s ease-out';
        }, 10);
    }

    /**
     * Shake element (for errors)
     */
    static shake(element) {
        element.style.animation = 'shake 0.5s ease-out';
        
        if (!document.getElementById('shake-style')) {
            const style = document.createElement('style');
            style.id = 'shake-style';
            style.textContent = `
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
                    20%, 40%, 60%, 80% { transform: translateX(5px); }
                }
            `;
            document.head.appendChild(style);
        }

        setTimeout(() => {
            element.style.animation = '';
        }, 500);
    }

    /**
     * Glow effect on button
     */
    static glow(element, color = '#ff3366') {
        const originalBoxShadow = element.style.boxShadow;
        element.style.boxShadow = `0 0 20px ${color}`;
        
        setTimeout(() => {
            element.style.boxShadow = originalBoxShadow;
        }, 1000);
    }
}

// Export for use in other scripts
window.GameAnimations = GameAnimations;
