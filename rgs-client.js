/**
 * RGS Client - Stake Engine API Integration
 */

class RGSClient {
    constructor() {
        this.sessionID = null;
        this.rgsUrl = null;
        this.balance = 0;
        this.currency = 'USD';
        this.config = null;
        this.currentRound = null;
        this.isAuthenticated = false;
    }

    /**
     * Initialize from URL parameters
     */
    init() {
        const params = new URLSearchParams(window.location.search);
        this.sessionID = params.get('sessionID');
        this.rgsUrl = params.get('rgs_url');
        const lang = params.get('lang') || 'en';
        const device = params.get('device') || 'desktop';
        
        console.log('[RGS] Initialized:', {
            sessionID: this.sessionID ? 'Present' : 'Missing',
            rgsUrl: this.rgsUrl || 'Not provided',
            lang,
            device
        });

        // For development/testing without RGS
        if (!this.sessionID || !this.rgsUrl) {
            console.warn('[RGS] Running in TEST mode (no RGS connection)');
            this.enableTestMode();
        }
    }

    /**
     * Enable test mode for local development
     */
    enableTestMode() {
        this.isAuthenticated = true;
        this.balance = 100000000; // $100
        this.currency = 'USD';
        this.config = {
            minBet: 100000,
            maxBet: 100000000,
            stepBet: 100000,
            defaultBetLevel: 1000000,
            betLevels: [100000, 500000, 1000000, 5000000, 10000000, 50000000, 100000000],
            jurisdiction: {
                socialCasino: false,
                disabledFullscreen: false,
                disabledTurbo: false
            }
        };
    }

    /**
     * Authenticate with RGS
     */
    async authenticate() {
        if (!this.sessionID || !this.rgsUrl) {
            console.log('[RGS] Test mode - authentication skipped');
            return {
                balance: { amount: this.balance, currency: this.currency },
                config: this.config
            };
        }

        try {
            const response = await fetch(`${this.rgsUrl}/wallet/authenticate`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ sessionID: this.sessionID })
            });

            if (!response.ok) {
                throw new Error(`Authentication failed: ${response.status}`);
            }

            const data = await response.json();
            
            this.balance = data.balance.amount;
            this.currency = data.balance.currency;
            this.config = data.config;
            this.currentRound = data.round;
            this.isAuthenticated = true;

            console.log('[RGS] Authenticated successfully:', {
                balance: this.formatBalance(this.balance),
                currency: this.currency
            });

            return data;
        } catch (error) {
            console.error('[RGS] Authentication error:', error);
            throw error;
        }
    }

    /**
     * Place a bet
     */
    async play(amount, mode = 'BASE') {
        if (!this.isAuthenticated) {
            throw new Error('Not authenticated');
        }

        // Test mode simulation
        if (!this.rgsUrl) {
            return this.simulatePlay(amount, mode);
        }

        try {
            const response = await fetch(`${this.rgsUrl}/wallet/play`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    sessionID: this.sessionID,
                    amount,
                    mode
                })
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || `Play failed: ${response.status}`);
            }

            const data = await response.json();
            this.balance = data.balance.amount;
            this.currentRound = data.round;

            console.log('[RGS] Play successful:', data);
            return data;
        } catch (error) {
            console.error('[RGS] Play error:', error);
            throw error;
        }
    }

    /**
     * End current round
     */
    async endRound() {
        if (!this.isAuthenticated) {
            throw new Error('Not authenticated');
        }

        // Test mode simulation
        if (!this.rgsUrl) {
            console.log('[RGS] Test mode - end round');
            return { balance: { amount: this.balance, currency: this.currency } };
        }

        try {
            const response = await fetch(`${this.rgsUrl}/wallet/end-round`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ sessionID: this.sessionID })
            });

            if (!response.ok) {
                throw new Error(`End round failed: ${response.status}`);
            }

            const data = await response.json();
            this.balance = data.balance.amount;

            console.log('[RGS] Round ended:', data);
            return data;
        } catch (error) {
            console.error('[RGS] End round error:', error);
            throw error;
        }
    }

    /**
     * Get current balance
     */
    async getBalance() {
        if (!this.isAuthenticated) {
            throw new Error('Not authenticated');
        }

        // Test mode
        if (!this.rgsUrl) {
            return { balance: { amount: this.balance, currency: this.currency } };
        }

        try {
            const response = await fetch(`${this.rgsUrl}/wallet/balance`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ sessionID: this.sessionID })
            });

            if (!response.ok) {
                throw new Error(`Get balance failed: ${response.status}`);
            }

            const data = await response.json();
            this.balance = data.balance.amount;

            return data;
        } catch (error) {
            console.error('[RGS] Get balance error:', error);
            throw error;
        }
    }

    /**
     * Simulate play for test mode
     */
    simulatePlay(amount, mode) {
        // Deduct bet from balance
        this.balance -= amount;

        // Generate random outcome (0-9)
        const number = Math.floor(Math.random() * 10);
        
        const colorMap = {
            0: 'GREEN', 1: 'RED', 2: 'VIOLET', 3: 'RED', 4: 'VIOLET',
            5: 'GREEN', 6: 'VIOLET', 7: 'RED', 8: 'VIOLET', 9: 'RED'
        };
        
        const sizeMap = {
            0: 'SMALL', 1: 'SMALL', 2: 'SMALL', 3: 'SMALL', 4: 'SMALL',
            5: 'BIG', 6: 'BIG', 7: 'BIG', 8: 'BIG', 9: 'BIG'
        };

        const color = colorMap[number];
        const size = sizeMap[number];

        // Create round data
        const round = {
            id: Date.now(),
            amount,
            result: {
                number,
                color,
                size
            },
            events: [
                {
                    type: 'reveal',
                    number,
                    color,
                    size
                }
            ]
        };

        this.currentRound = round;

        console.log('[RGS] Simulated play:', round);

        return {
            balance: {
                amount: this.balance,
                currency: this.currency
            },
            round
        };
    }

    /**
     * Format balance for display
     */
    formatBalance(amount) {
        const value = amount / 1000000; // Convert from integer format
        
        // Currency metadata
        const currencyMeta = {
            USD: { symbol: '$', decimals: 2 },
            EUR: { symbol: '€', decimals: 2 },
            GBP: { symbol: '£', decimals: 2 },
            JPY: { symbol: '¥', decimals: 0 },
            CNY: { symbol: 'CN¥', decimals: 2 },
            BRL: { symbol: 'R$', decimals: 2 },
            INR: { symbol: '₹', decimals: 2 },
            KRW: { symbol: '₩', decimals: 0 },
            XGC: { symbol: 'GC', decimals: 2 },
            XSC: { symbol: 'SC', decimals: 2 }
        };

        const meta = currencyMeta[this.currency] || { symbol: this.currency, decimals: 2 };
        const formatted = value.toFixed(meta.decimals);

        return `${meta.symbol}${formatted}`;
    }

    /**
     * Parse amount from string to integer format
     */
    parseAmount(amountStr) {
        const value = parseFloat(amountStr.replace(/[^0-9.]/g, ''));
        return Math.round(value * 1000000); // Convert to integer format
    }

    /**
     * Validate bet amount
     */
    validateBet(amount) {
        if (!this.config) {
            return { valid: true };
        }

        const { minBet, maxBet, stepBet } = this.config;

        if (amount < minBet) {
            return {
                valid: false,
                error: `Minimum bet is ${this.formatBalance(minBet)}`
            };
        }

        if (amount > maxBet) {
            return {
                valid: false,
                error: `Maximum bet is ${this.formatBalance(maxBet)}`
            };
        }

        if (amount % stepBet !== 0) {
            return {
                valid: false,
                error: `Bet must be in increments of ${this.formatBalance(stepBet)}`
            };
        }

        if (amount > this.balance) {
            return {
                valid: false,
                error: 'Insufficient balance'
            };
        }

        return { valid: true };
    }
}

// Export for use in other scripts
window.RGSClient = RGSClient;
