/**
 * Game Logic - Asylum Color Prediction
 */

class ColorPredictionGame {
    constructor(rgsClient) {
        this.rgs = rgsClient;
        this.currentBet = {
            type: null,  // 'number', 'color', 'size'
            value: null, // specific value
            amount: 10000000  // $10 default
        };
        this.gameState = 'idle'; // 'idle', 'betting', 'revealing', 'celebrating'
        this.autoBetEnabled = false;
        this.autoBetRounds = 0;
        this.autoBetCounter = 0;
        this.history = [];
        this.soundEnabled = true;

        // Payout multipliers
        this.payouts = {
            number: 9.0,
            red: 2.3,
            green: 4.5,
            violet: 2.3,
            big: 1.95,
            small: 1.95
        };

        // Color mapping
        this.colorMap = {
            0: 'green', 1: 'red', 2: 'violet', 3: 'red', 4: 'violet',
            5: 'green', 6: 'violet', 7: 'red', 8: 'violet', 9: 'red'
        };

        // Size mapping
        this.sizeMap = {
            0: 'small', 1: 'small', 2: 'small', 3: 'small', 4: 'small',
            5: 'big', 6: 'big', 7: 'big', 8: 'big', 9: 'big'
        };
    }

    /**
     * Initialize game
     */
    async initialize() {
        try {
            console.log('[Game] Initializing...');
            await this.rgs.authenticate();
            this.updateBalanceDisplay();
            console.log('[Game] Initialized successfully');
            return true;
        } catch (error) {
            console.error('[Game] Initialization failed:', error);
            throw error;
        }
    }

    /**
     * Select bet type
     */
    selectBet(type, value) {
        // Clear previous selection
        this.clearBetSelection();

        // Set new bet
        this.currentBet.type = type;
        this.currentBet.value = value;

        console.log('[Game] Bet selected:', this.currentBet);
        
        // Update UI
        this.updateBetButton();
    }

    /**
     * Clear bet selection
     */
    clearBetSelection() {
        this.currentBet.type = null;
        this.currentBet.value = null;
        
        // Remove all selected classes
        document.querySelectorAll('.number-btn.selected').forEach(btn => {
            btn.classList.remove('selected');
        });
        document.querySelectorAll('.color-btn.selected').forEach(btn => {
            btn.classList.remove('selected');
        });
        document.querySelectorAll('.size-btn.selected').forEach(btn => {
            btn.classList.remove('selected');
        });
    }

    /**
     * Update bet amount
     */
    setBetAmount(amount) {
        this.currentBet.amount = amount;
        this.updateBetDisplay();
        console.log('[Game] Bet amount set:', this.rgs.formatBalance(amount));
    }

    /**
     * Place bet
     */
    async placeBet() {
        if (this.gameState !== 'idle') {
            console.warn('[Game] Cannot bet - game in progress');
            return;
        }

        if (!this.currentBet.type) {
            this.showError('Please select a bet type');
            return;
        }

        // Validate bet amount
        const validation = this.rgs.validateBet(this.currentBet.amount);
        if (!validation.valid) {
            this.showError(validation.error);
            return;
        }

        try {
            this.gameState = 'betting';
            this.disableControls();

            console.log('[Game] Placing bet:', {
                type: this.currentBet.type,
                value: this.currentBet.value,
                amount: this.rgs.formatBalance(this.currentBet.amount)
            });

            // Place bet via RGS
            const result = await this.rgs.play(this.currentBet.amount);
            
            // Update balance
            this.updateBalanceDisplay();

            // Reveal result
            await this.revealResult(result.round);

        } catch (error) {
            console.error('[Game] Bet failed:', error);
            this.showError(error.message || 'Bet failed. Please try again.');
            this.gameState = 'idle';
            this.enableControls();
        }
    }

    /**
     * Reveal result with animation
     */
    async revealResult(round) {
        this.gameState = 'revealing';

        const resultNumber = round.result.number;
        const resultColor = round.result.color.toLowerCase();
        const resultSize = round.result.size.toLowerCase();

        console.log('[Game] Result:', { number: resultNumber, color: resultColor, size: resultSize });

        // Animate wheel
        await window.GameAnimations.spinWheel();

        // Show result
        await window.GameAnimations.showResult(resultNumber, resultColor);

        // Calculate win
        const winAmount = this.calculateWin(resultNumber, resultColor, resultSize);

        if (winAmount > 0) {
            // Player won
            this.rgs.balance += winAmount;
            await this.celebrateWin(winAmount);
            await this.rgs.endRound(); // End round to credit balance
        } else {
            // Player lost
            await window.GameAnimations.showLoss();
            await this.rgs.endRound(); // End round
        }

        // Update balance
        this.updateBalanceDisplay();

        // Add to history
        this.addToHistory(resultNumber, resultColor);

        // Reset game state
        this.gameState = 'idle';
        this.enableControls();

        // Continue auto bet if enabled
        if (this.autoBetEnabled) {
            this.autoBetCounter++;
            if (this.autoBetCounter < this.autoBetRounds) {
                setTimeout(() => this.placeBet(), 1000);
            } else {
                this.stopAutoBet();
            }
        }
    }

    /**
     * Calculate win amount
     */
    calculateWin(number, color, size) {
        const betAmount = this.currentBet.amount;
        let multiplier = 0;

        switch (this.currentBet.type) {
            case 'number':
                if (this.currentBet.value === number) {
                    multiplier = this.payouts.number;
                }
                break;

            case 'color':
                if (this.currentBet.value === color) {
                    multiplier = this.payouts[color];
                }
                break;

            case 'size':
                if (this.currentBet.value === size) {
                    multiplier = this.payouts[size];
                }
                break;
        }

        const winAmount = Math.floor(betAmount * multiplier);
        console.log('[Game] Win calculation:', {
            betAmount: this.rgs.formatBalance(betAmount),
            multiplier: multiplier + 'x',
            winAmount: this.rgs.formatBalance(winAmount)
        });

        return winAmount;
    }

    /**
     * Celebrate win
     */
    async celebrateWin(amount) {
        this.gameState = 'celebrating';
        await window.GameAnimations.showWin(this.rgs.formatBalance(amount));
        if (this.soundEnabled) {
            this.playSound('win');
        }
    }

    /**
     * Add result to history
     */
    addToHistory(number, color) {
        this.history.unshift({ number, color });
        if (this.history.length > 10) {
            this.history.pop();
        }
        this.updateHistoryDisplay();
    }

    /**
     * Start auto bet
     */
    startAutoBet(rounds) {
        this.autoBetEnabled = true;
        this.autoBetRounds = rounds;
        this.autoBetCounter = 0;
        
        document.getElementById('start-auto-bet').classList.add('hidden');
        document.getElementById('stop-auto-bet').classList.remove('hidden');
        
        console.log(`[Game] Auto bet started: ${rounds} rounds`);
        this.placeBet();
    }

    /**
     * Stop auto bet
     */
    stopAutoBet() {
        this.autoBetEnabled = false;
        this.autoBetCounter = 0;
        
        document.getElementById('start-auto-bet').classList.remove('hidden');
        document.getElementById('stop-auto-bet').classList.add('hidden');
        
        console.log('[Game] Auto bet stopped');
    }

    /**
     * Update balance display
     */
    updateBalanceDisplay() {
        const balanceEl = document.getElementById('balance-amount');
        if (balanceEl) {
            balanceEl.textContent = this.rgs.formatBalance(this.rgs.balance);
        }
    }

    /**
     * Update bet display
     */
    updateBetDisplay() {
        const betDisplayEl = document.getElementById('current-bet-display');
        if (betDisplayEl) {
            betDisplayEl.textContent = this.rgs.formatBalance(this.currentBet.amount);
        }
    }

    /**
     * Update bet button
     */
    updateBetButton() {
        const btn = document.getElementById('place-bet-btn');
        if (!btn) return;

        if (this.currentBet.type) {
            btn.disabled = false;
            
            let betText = '';
            switch (this.currentBet.type) {
                case 'number':
                    betText = `BET ON ${this.currentBet.value}`;
                    break;
                case 'color':
                    betText = `BET ON ${this.currentBet.value.toUpperCase()}`;
                    break;
                case 'size':
                    betText = `BET ON ${this.currentBet.value.toUpperCase()}`;
                    break;
            }
            
            btn.innerHTML = `<span class="btn-icon">🎰</span>${betText}`;
        } else {
            btn.disabled = true;
            btn.innerHTML = `<span class="btn-icon">🎰</span>SELECT A BET`;
        }
    }

    /**
     * Update history display
     */
    updateHistoryDisplay() {
        const historyEl = document.getElementById('history-display');
        if (!historyEl) return;

        historyEl.innerHTML = this.history.map(item => 
            `<div class="history-item ${item.color}">${item.number}</div>`
        ).join('');
    }

    /**
     * Disable controls during game
     */
    disableControls() {
        document.querySelectorAll('.number-btn, .color-btn, .size-btn, .bet-preset, .bet-custom').forEach(btn => {
            btn.disabled = true;
        });
        document.getElementById('place-bet-btn').disabled = true;
    }

    /**
     * Enable controls after game
     */
    enableControls() {
        document.querySelectorAll('.number-btn, .color-btn, .size-btn, .bet-preset, .bet-custom').forEach(btn => {
            btn.disabled = false;
        });
        this.updateBetButton();
    }

    /**
     * Show error modal
     */
    showError(message) {
        const modal = document.getElementById('error-modal');
        const messageEl = document.getElementById('error-message');
        
        if (modal && messageEl) {
            messageEl.textContent = message;
            modal.classList.remove('hidden');
        }
        
        console.error('[Game] Error:', message);
    }

    /**
     * Play sound effect
     */
    playSound(type) {
        // Sound implementation would go here
        console.log(`[Sound] Playing: ${type}`);
    }

    /**
     * Toggle sound
     */
    toggleSound() {
        this.soundEnabled = !this.soundEnabled;
        console.log(`[Sound] ${this.soundEnabled ? 'Enabled' : 'Disabled'}`);
    }
}

// Export for use in main.js
window.ColorPredictionGame = ColorPredictionGame;
