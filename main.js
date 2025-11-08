/**
 * Main Application Entry Point
 */

// Global variables
let rgsClient;
let game;

/**
 * Initialize application
 */
async function initializeApp() {
    console.log('[App] Starting Asylum Color Prediction...');

    try {
        // Initialize RGS Client
        rgsClient = new RGSClient();
        rgsClient.init();

        // Initialize Game
        game = new ColorPredictionGame(rgsClient);

        // Show loading screen
        showLoadingScreen();

        // Authenticate with RGS
        await game.initialize();

        // Setup event listeners
        setupEventListeners();

        // Hide loading, show landing page
        setTimeout(async () => {
            await hideLoadingScreen();
            showLandingPage();
        }, 1500);

        console.log('[App] Initialized successfully!');

    } catch (error) {
        console.error('[App] Initialization failed:', error);
        game.showError('Failed to initialize game. Please refresh and try again.');
    }
}

/**
 * Setup all event listeners
 */
function setupEventListeners() {
    // Play Now Button (Landing Page)
    const playNowBtn = document.getElementById('play-now-btn');
    if (playNowBtn) {
        playNowBtn.addEventListener('click', () => {
            hideLandingPage();
            showGameScreen();
        });
    }

    // Number Buttons
    document.querySelectorAll('.number-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const number = parseInt(btn.dataset.number);
            game.selectBet('number', number);
            
            // Update UI
            document.querySelectorAll('.number-btn').forEach(b => b.classList.remove('selected'));
            document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('selected'));
            document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
        });
    });

    // Color Buttons
    document.querySelectorAll('.color-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const color = btn.dataset.color;
            game.selectBet('color', color);
            
            // Update UI
            document.querySelectorAll('.number-btn').forEach(b => b.classList.remove('selected'));
            document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('selected'));
            document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
        });
    });

    // Size Buttons
    document.querySelectorAll('.size-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const size = btn.dataset.size;
            game.selectBet('size', size);
            
            // Update UI
            document.querySelectorAll('.number-btn').forEach(b => b.classList.remove('selected'));
            document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('selected'));
            document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
        });
    });

    // Bet Preset Buttons
    document.querySelectorAll('.bet-preset').forEach(btn => {
        btn.addEventListener('click', () => {
            const amount = parseInt(btn.dataset.amount);
            game.setBetAmount(amount);
            
            // Update UI
            document.querySelectorAll('.bet-preset').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            
            // Hide custom input if visible
            document.getElementById('custom-bet-input').classList.add('hidden');
        });
    });

    // Custom Bet Button
    const customBetBtn = document.getElementById('custom-bet-btn');
    const customBetInput = document.getElementById('custom-bet-input');
    
    if (customBetBtn && customBetInput) {
        customBetBtn.addEventListener('click', () => {
            customBetInput.classList.toggle('hidden');
            if (!customBetInput.classList.contains('hidden')) {
                customBetInput.focus();
            }
        });

        customBetInput.addEventListener('change', () => {
            const value = parseFloat(customBetInput.value);
            if (value > 0) {
                const amount = Math.round(value * 1000000); // Convert to integer format
                game.setBetAmount(amount);
                
                // Clear preset selections
                document.querySelectorAll('.bet-preset').forEach(b => b.classList.remove('selected'));
            }
        });
    }

    // Place Bet Button
    const placeBetBtn = document.getElementById('place-bet-btn');
    if (placeBetBtn) {
        placeBetBtn.addEventListener('click', () => {
            game.placeBet();
        });
    }

    // Auto Bet Toggle
    const autoBetToggle = document.getElementById('auto-bet-toggle');
    const autoBetControls = document.getElementById('auto-bet-controls');
    
    if (autoBetToggle && autoBetControls) {
        autoBetToggle.addEventListener('change', (e) => {
            if (e.target.checked) {
                autoBetControls.classList.remove('hidden');
            } else {
                autoBetControls.classList.add('hidden');
                game.stopAutoBet();
            }
        });
    }

    // Start Auto Bet
    const startAutoBetBtn = document.getElementById('start-auto-bet');
    const autoBetRoundsInput = document.getElementById('auto-bet-rounds');
    
    if (startAutoBetBtn && autoBetRoundsInput) {
        startAutoBetBtn.addEventListener('click', () => {
            const rounds = parseInt(autoBetRoundsInput.value) || 10;
            game.startAutoBet(rounds);
        });
    }

    // Stop Auto Bet
    const stopAutoBetBtn = document.getElementById('stop-auto-bet');
    if (stopAutoBetBtn) {
        stopAutoBetBtn.addEventListener('click', () => {
            game.stopAutoBet();
        });
    }

    // Info Button
    const infoBtn = document.getElementById('info-btn');
    const infoModal = document.getElementById('info-modal');
    const closeInfoModal = document.getElementById('close-info-modal');
    
    if (infoBtn && infoModal) {
        infoBtn.addEventListener('click', () => {
            infoModal.classList.remove('hidden');
        });
    }
    
    if (closeInfoModal && infoModal) {
        closeInfoModal.addEventListener('click', () => {
            infoModal.classList.add('hidden');
        });
        
        // Close on outside click
        infoModal.addEventListener('click', (e) => {
            if (e.target === infoModal) {
                infoModal.classList.add('hidden');
            }
        });
    }

    // Sound Button
    const soundBtn = document.getElementById('sound-btn');
    if (soundBtn) {
        soundBtn.addEventListener('click', () => {
            game.toggleSound();
            soundBtn.textContent = game.soundEnabled ? '🔊' : '🔇';
        });
    }

    // Settings Button
    const settingsBtn = document.getElementById('settings-btn');
    if (settingsBtn) {
        settingsBtn.addEventListener('click', () => {
            // Settings functionality can be added here
            console.log('[Settings] Opening settings...');
        });
    }

    // Error Modal Close
    const errorOkBtn = document.getElementById('error-ok-btn');
    const closeErrorModal = document.getElementById('close-error-modal');
    const errorModal = document.getElementById('error-modal');
    
    if (errorOkBtn && errorModal) {
        errorOkBtn.addEventListener('click', () => {
            errorModal.classList.add('hidden');
        });
    }
    
    if (closeErrorModal && errorModal) {
        closeErrorModal.addEventListener('click', () => {
            errorModal.classList.add('hidden');
        });
    }

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Space bar to place bet
        if (e.code === 'Space' && game.gameState === 'idle' && game.currentBet.type) {
            e.preventDefault();
            game.placeBet();
        }
        
        // Number keys to select number
        if (e.key >= '0' && e.key <= '9' && game.gameState === 'idle') {
            const number = parseInt(e.key);
            const btn = document.querySelector(`.number-btn[data-number="${number}"]`);
            if (btn) {
                btn.click();
            }
        }
        
        // Escape to close modals
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal').forEach(modal => {
                modal.classList.add('hidden');
            });
        }
    });

    console.log('[App] Event listeners setup complete');
}

/**
 * Show loading screen
 */
function showLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        loadingScreen.classList.remove('hidden');
    }
}

/**
 * Hide loading screen
 */
async function hideLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        await GameAnimations.fadeOut(loadingScreen, 500);
        loadingScreen.classList.add('hidden');
    }
}

/**
 * Show landing page
 */
function showLandingPage() {
    const landingPage = document.getElementById('landing-page');
    if (landingPage) {
        landingPage.classList.remove('hidden');
        GameAnimations.fadeIn(landingPage, 500);
    }
}

/**
 * Hide landing page
 */
function hideLandingPage() {
    const landingPage = document.getElementById('landing-page');
    if (landingPage) {
        GameAnimations.fadeOut(landingPage, 500);
        setTimeout(() => {
            landingPage.classList.add('hidden');
            // Notify effects controller
            if (window.effectsController) {
                window.effectsController.setLandingPage(false);
            }
        }, 500);
    }
}

/**
 * Show game screen
 */
function showGameScreen() {
    const gameScreen = document.getElementById('game-screen');
    if (gameScreen) {
        gameScreen.classList.remove('hidden');
        GameAnimations.fadeIn(gameScreen, 500);
        
        // Add entrance animation effect
        if (window.effectsController) {
            window.effectsController.flashScreen('rgba(0, 212, 255, 0.2)', 300);
        }
    }
}

/**
 * Handle visibility change (tab switch)
 */
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        console.log('[App] Tab hidden');
    } else {
        console.log('[App] Tab visible');
        // Refresh balance when tab becomes visible
        if (game && rgsClient.isAuthenticated) {
            rgsClient.getBalance().then(() => {
                game.updateBalanceDisplay();
            }).catch(err => {
                console.error('[App] Failed to refresh balance:', err);
            });
        }
    }
});

/**
 * Handle before unload
 */
window.addEventListener('beforeunload', (e) => {
    if (game && game.gameState !== 'idle') {
        e.preventDefault();
        e.returnValue = 'You have a game in progress. Are you sure you want to leave?';
        return e.returnValue;
    }
});

/**
 * Start application when DOM is ready
 */
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}

console.log('[App] Asylum Color Prediction loaded');
