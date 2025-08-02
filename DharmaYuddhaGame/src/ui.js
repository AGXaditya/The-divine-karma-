// UI System - Manages HUD, menus, and visual feedback for the Dharma Yuddha game
class UISystem {
    constructor() {
        this.isInitialized = false;
        this.activeMenus = [];
        this.notifications = [];
        this.animationQueue = [];
        
        // UI elements
        this.elements = {
            chakraPanel: document.getElementById('chakra-panel'),
            karmaPanel: document.getElementById('karma-panel'),
            statusPanel: document.getElementById('status-panel'),
            mantraPanel: document.getElementById('mantra-panel'),
            dialogueBox: document.getElementById('dialogue-box'),
            gameMenu: document.getElementById('game-menu'),
            loadingScreen: document.getElementById('loading-screen')
        };
        
        // Initialize UI systems
        this.initializeUI();
    }
    
    initializeUI() {
        if (this.isInitialized) return;
        
        // Setup event listeners
        this.setupEventListeners();
        
        // Initialize animations
        this.initializeAnimations();
        
        // Setup notification system
        this.setupNotificationSystem();
        
        // Initialize chakra meters
        this.initializeChakraMeters();
        
        // Setup responsive design
        this.setupResponsiveDesign();
        
        this.isInitialized = true;
    }
    
    setupEventListeners() {
        // Keyboard shortcuts
        document.addEventListener('keydown', (event) => {
            this.handleKeyboardShortcuts(event);
        });
        
        // Window resize
        window.addEventListener('resize', () => {
            this.handleResize();
        });
        
        // Menu button events are handled in main.js
        // We'll setup additional UI interactions here
        
        // Chakra meter hover effects
        this.setupChakraHoverEffects();
        
        // Karma panel interactions
        this.setupKarmaPanelInteractions();
    }
    
    handleKeyboardShortcuts(event) {
        switch (event.key) {
            case 'Tab':
                event.preventDefault();
                this.toggleCharacterStatus();
                break;
            case 'Escape':
                this.closeActiveMenus();
                break;
            case 'F1':
                event.preventDefault();
                this.showHelp();
                break;
            case 'F2':
                event.preventDefault();
                this.toggleDebugInfo();
                break;
        }
    }
    
    setupChakraHoverEffects() {
        const chakraMeters = document.querySelectorAll('.chakra-meter');
        
        chakraMeters.forEach(meter => {
            const chakraId = meter.id;
            
            meter.addEventListener('mouseenter', () => {
                this.showChakraTooltip(chakraId);
                meter.classList.add('glow');
            });
            
            meter.addEventListener('mouseleave', () => {
                this.hideChakraTooltip();
                meter.classList.remove('glow');
            });
        });
    }
    
    setupKarmaPanelInteractions() {
        const karmaPanel = this.elements.karmaPanel;
        
        karmaPanel.addEventListener('click', () => {
            this.showKarmaDetails();
        });
    }
    
    initializeAnimations() {
        // Setup CSS animation classes for various UI effects
        this.createDynamicStyles();
    }
    
    createDynamicStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .ui-slide-in {
                animation: slideIn 0.3s ease-out;
            }
            
            .ui-slide-out {
                animation: slideOut 0.3s ease-in;
            }
            
            .ui-fade-in {
                animation: fadeIn 0.5s ease-out;
            }
            
            .ui-fade-out {
                animation: fadeOut 0.3s ease-in;
            }
            
            .ui-shake {
                animation: shake 0.5s ease-in-out;
            }
            
            .ui-pulse {
                animation: pulse 1s infinite;
            }
            
            @keyframes slideIn {
                from { transform: translateX(-100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(-100%); opacity: 0; }
            }
            
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            
            @keyframes fadeOut {
                from { opacity: 1; }
                to { opacity: 0; }
            }
            
            @keyframes shake {
                0%, 100% { transform: translateX(0); }
                10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
                20%, 40%, 60%, 80% { transform: translateX(5px); }
            }
            
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                background: linear-gradient(145deg, rgba(255, 215, 0, 0.9), rgba(255, 140, 0, 0.9));
                color: #000;
                padding: 15px 20px;
                border-radius: 10px;
                border: 2px solid #ffd700;
                font-family: 'Cinzel', serif;
                font-weight: 600;
                box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
                z-index: 1000;
                max-width: 300px;
                word-wrap: break-word;
                animation: slideInRight 0.5s ease-out;
            }
            
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            
            .tooltip {
                position: absolute;
                background: rgba(0, 0, 0, 0.9);
                color: #ffd700;
                padding: 10px;
                border-radius: 5px;
                border: 1px solid #ffd700;
                font-size: 0.9em;
                white-space: nowrap;
                z-index: 1001;
                pointer-events: none;
                animation: fadeIn 0.3s ease-out;
            }
            
            .character-status {
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: linear-gradient(145deg, rgba(0, 0, 0, 0.95), rgba(26, 26, 46, 0.95));
                border: 3px solid #ffd700;
                border-radius: 20px;
                padding: 30px;
                color: #ffd700;
                z-index: 50;
                max-width: 600px;
                backdrop-filter: blur(15px);
            }
            
            .debug-info {
                position: fixed;
                top: 10px;
                left: 10px;
                background: rgba(0, 0, 0, 0.8);
                color: #00ff00;
                padding: 10px;
                border-radius: 5px;
                font-family: 'Courier New', monospace;
                font-size: 0.8em;
                z-index: 100;
                white-space: pre-line;
            }
        `;
        document.head.appendChild(style);
    }
    
    setupNotificationSystem() {
        this.notificationContainer = document.createElement('div');
        this.notificationContainer.id = 'notification-container';
        this.notificationContainer.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 1000;
            pointer-events: none;
        `;
        document.body.appendChild(this.notificationContainer);
    }
    
    initializeChakraMeters() {
        const chakraNames = {
            muladhara: 'मूलाधार (Root) - Grounding & Survival',
            svadhisthana: 'स्वाधिष्ठान (Sacral) - Creativity & Emotion',
            manipura: 'मणिपुर (Solar Plexus) - Power & Will',
            anahata: 'अनाहत (Heart) - Love & Compassion',
            vishuddha: 'विशुद्ध (Throat) - Truth & Communication',
            ajna: 'आज्ञा (Third Eye) - Wisdom & Intuition',
            sahasrara: 'सहस्रार (Crown) - Unity & Enlightenment'
        };
        
        Object.entries(chakraNames).forEach(([id, description]) => {
            const element = document.getElementById(id);
            if (element) {
                element.setAttribute('data-tooltip', description);
            }
        });
    }
    
    setupResponsiveDesign() {
        // Handle mobile/tablet layouts
        const checkScreen = () => {
            const isMobile = window.innerWidth <= 768;
            const isTablet = window.innerWidth <= 1024;
            
            document.body.classList.toggle('mobile-layout', isMobile);
            document.body.classList.toggle('tablet-layout', isTablet && !isMobile);
        };
        
        checkScreen();
        window.addEventListener('resize', checkScreen);
    }
    
    // Public Methods for Game Integration
    
    updateChakraDisplay(chakras) {
        Object.entries(chakras).forEach(([chakraId, value]) => {
            const meterElement = document.querySelector(`#${chakraId} .meter-fill`);
            if (meterElement) {
                const percentage = Math.min(100, Math.max(0, value));
                meterElement.style.width = `${percentage}%`;
                
                // Add visual effects for full chakras
                if (percentage >= 100) {
                    meterElement.parentElement.classList.add('chakra-activation');
                    setTimeout(() => {
                        meterElement.parentElement.classList.remove('chakra-activation');
                    }, 1000);
                }
            }
        });
    }
    
    updateKarmaDisplay(karmaPoints, dharmaLevel) {
        const karmaPointsElement = document.getElementById('karma-points');
        const dharmaLevelElement = document.getElementById('dharma-level');
        
        if (karmaPointsElement) {
            const oldValue = parseInt(karmaPointsElement.textContent) || 0;
            karmaPointsElement.textContent = karmaPoints;
            
            // Animate karma change
            if (karmaPoints !== oldValue) {
                karmaPointsElement.classList.add('karma-change');
                setTimeout(() => {
                    karmaPointsElement.classList.remove('karma-change');
                }, 500);
                
                // Show karma gain/loss notification
                const change = karmaPoints - oldValue;
                if (change !== 0) {
                    this.showKarmaChangeNotification(change);
                }
            }
        }
        
        if (dharmaLevelElement) {
            dharmaLevelElement.textContent = `धर्म Level: ${dharmaLevel}`;
        }
    }
    
    updateHealthDisplay(health, maxHealth, energy, maxEnergy) {
        const healthFill = document.getElementById('health-fill');
        const energyFill = document.getElementById('energy-fill');
        
        if (healthFill) {
            const healthPercent = Math.max(0, (health / maxHealth) * 100);
            healthFill.style.width = `${healthPercent}%`;
            
            // Health warning effects
            if (healthPercent <= 25) {
                healthFill.classList.add('ui-pulse');
            } else {
                healthFill.classList.remove('ui-pulse');
            }
        }
        
        if (energyFill) {
            const energyPercent = Math.max(0, (energy / maxEnergy) * 100);
            energyFill.style.width = `${energyPercent}%`;
        }
    }
    
    updateMantraDisplay(currentSequence, hint) {
        const mantraDisplay = document.getElementById('mantra-display');
        const mantraHint = document.getElementById('mantra-hint');
        
        if (mantraDisplay) {
            mantraDisplay.textContent = currentSequence.join('');
            
            // Add typing effect
            if (currentSequence.length > 0) {
                mantraDisplay.classList.add('ui-pulse');
            } else {
                mantraDisplay.classList.remove('ui-pulse');
            }
        }
        
        if (mantraHint && hint) {
            mantraHint.textContent = hint;
        }
    }
    
    showNotification(message, type = 'info', duration = 3000) {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Add type-specific styling
        switch (type) {
            case 'success':
                notification.style.background = 'linear-gradient(145deg, rgba(50, 205, 50, 0.9), rgba(34, 139, 34, 0.9))';
                notification.style.color = '#fff';
                break;
            case 'warning':
                notification.style.background = 'linear-gradient(145deg, rgba(255, 165, 0, 0.9), rgba(255, 140, 0, 0.9))';
                break;
            case 'error':
                notification.style.background = 'linear-gradient(145deg, rgba(220, 20, 60, 0.9), rgba(139, 0, 0, 0.9))';
                notification.style.color = '#fff';
                break;
            case 'chakra':
                notification.style.background = 'linear-gradient(145deg, rgba(148, 0, 211, 0.9), rgba(75, 0, 130, 0.9))';
                notification.style.color = '#fff';
                break;
        }
        
        this.notificationContainer.appendChild(notification);
        this.notifications.push(notification);
        
        // Auto-remove notification
        setTimeout(() => {
            this.removeNotification(notification);
        }, duration);
        
        // Limit number of notifications
        if (this.notifications.length > 5) {
            this.removeNotification(this.notifications[0]);
        }
    }
    
    removeNotification(notification) {
        if (notification.parentElement) {
            notification.style.animation = 'slideOut 0.3s ease-in';
            setTimeout(() => {
                if (notification.parentElement) {
                    notification.parentElement.removeChild(notification);
                }
                this.notifications = this.notifications.filter(n => n !== notification);
            }, 300);
        }
    }
    
    showKarmaChangeNotification(change) {
        const isPositive = change > 0;
        const message = `कर्म ${isPositive ? '+' : ''}${change}`;
        const type = isPositive ? 'success' : 'warning';
        
        this.showNotification(message, type, 2000);
    }
    
    showChakraActivationNotification(chakraName) {
        this.showNotification(`चक्र Activated: ${chakraName}`, 'chakra', 4000);
    }
    
    showMantraActivationNotification(mantraName) {
        this.showNotification(`मंत्र: ${mantraName}`, 'success', 3000);
    }
    
    showDharmaPathUnlock(pathName) {
        this.showNotification(`धर्म Path Unlocked: ${pathName}`, 'chakra', 5000);
    }
    
    // Tooltip System
    showChakraTooltip(chakraId) {
        const element = document.getElementById(chakraId);
        const tooltip = element.getAttribute('data-tooltip');
        
        if (tooltip) {
            this.showTooltip(tooltip, element);
        }
    }
    
    showTooltip(text, targetElement) {
        this.hideTooltip(); // Remove existing tooltip
        
        const tooltip = document.createElement('div');
        tooltip.className = 'tooltip';
        tooltip.textContent = text;
        
        document.body.appendChild(tooltip);
        
        // Position tooltip
        const rect = targetElement.getBoundingClientRect();
        const tooltipRect = tooltip.getBoundingClientRect();
        
        let left = rect.left + (rect.width / 2) - (tooltipRect.width / 2);
        let top = rect.top - tooltipRect.height - 10;
        
        // Adjust if tooltip goes off screen
        if (left < 0) left = 10;
        if (left + tooltipRect.width > window.innerWidth) {
            left = window.innerWidth - tooltipRect.width - 10;
        }
        if (top < 0) {
            top = rect.bottom + 10;
        }
        
        tooltip.style.left = `${left}px`;
        tooltip.style.top = `${top}px`;
        
        this.currentTooltip = tooltip;
    }
    
    hideTooltip() {
        if (this.currentTooltip) {
            this.currentTooltip.remove();
            this.currentTooltip = null;
        }
    }
    
    hideChakraTooltip() {
        this.hideTooltip();
    }
    
    // Menu Systems
    toggleCharacterStatus() {
        if (document.getElementById('character-status')) {
            this.hideCharacterStatus();
        } else {
            this.showCharacterStatus();
        }
    }
    
    showCharacterStatus() {
        const statusWindow = document.createElement('div');
        statusWindow.id = 'character-status';
        statusWindow.className = 'character-status';
        
        const stats = gameState.playerStats;
        const chakras = gameState.chakras;
        
        statusWindow.innerHTML = `
            <h2>चरित्र स्थिति (Character Status)</h2>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 20px;">
                <div>
                    <h3>स्टेट्स (Stats)</h3>
                    <p>Strength: ${stats.strength}</p>
                    <p>Wisdom: ${stats.wisdom}</p>
                    <p>Devotion: ${stats.devotion}</p>
                    <p>Health: ${stats.health}/${stats.maxHealth}</p>
                    <p>Energy: ${stats.energy}/${stats.maxEnergy}</p>
                </div>
                <div>
                    <h3>चक्र स्थिति (Chakra Status)</h3>
                    ${Object.entries(chakras).map(([name, value]) => 
                        `<p>${name}: ${Math.round(value)}%</p>`
                    ).join('')}
                </div>
            </div>
            <div style="margin-top: 20px;">
                <h3>कर्म रिपोर्ट (Karma Report)</h3>
                <p>Karma Points: ${gameState.karmaPoints}</p>
                <p>Dharma Level: ${gameState.dharmaLevel}</p>
                <p>Reincarnation Count: ${gameState.reincarnationCount}</p>
            </div>
            <button onclick="ui.hideCharacterStatus()" style="margin-top: 20px; padding: 10px 20px; background: #ffd700; color: #000; border: none; border-radius: 5px; cursor: pointer;">Close</button>
        `;
        
        document.body.appendChild(statusWindow);
        statusWindow.classList.add('ui-fade-in');
        
        this.activeMenus.push(statusWindow);
    }
    
    hideCharacterStatus() {
        const statusWindow = document.getElementById('character-status');
        if (statusWindow) {
            statusWindow.classList.add('ui-fade-out');
            setTimeout(() => {
                if (statusWindow.parentElement) {
                    statusWindow.parentElement.removeChild(statusWindow);
                }
                this.activeMenus = this.activeMenus.filter(menu => menu !== statusWindow);
            }, 300);
        }
    }
    
    showKarmaDetails() {
        // Implementation for detailed karma breakdown
        this.showNotification('Karma details coming soon!', 'info');
    }
    
    closeActiveMenus() {
        this.activeMenus.forEach(menu => {
            if (menu.parentElement) {
                menu.classList.add('ui-fade-out');
                setTimeout(() => {
                    if (menu.parentElement) {
                        menu.parentElement.removeChild(menu);
                    }
                }, 300);
            }
        });
        this.activeMenus = [];
    }
    
    showHelp() {
        const helpWindow = document.createElement('div');
        helpWindow.className = 'character-status';
        helpWindow.innerHTML = `
            <h2>धर्म युद्ध - Game Help</h2>
            <div style="margin-top: 20px; line-height: 1.6;">
                <h3>Controls:</h3>
                <p>Arrow Keys / WASD - Move</p>
                <p>Space - Jump / Attack</p>
                <p>M - Meditation</p>
                <p>H - Healing (with Heart Chakra)</p>
                <p>S - Divine Shield (with Crown Chakra)</p>
                <p>Tab - Character Status</p>
                <p>ESC - Close Menus</p>
                
                <h3>Mantras:</h3>
                <p>Type letter sequences to chant mantras:</p>
                <p>OM - Universal sound (O, M)</p>
                <p>More mantras unlock as you progress!</p>
                
                <h3>Objective:</h3>
                <p>Progress through the four Yugas, collect chakra orbs,</p>
                <p>make dharmic choices, and defeat the final boss!</p>
            </div>
            <button onclick="ui.closeActiveMenus()" style="margin-top: 20px; padding: 10px 20px; background: #ffd700; color: #000; border: none; border-radius: 5px; cursor: pointer;">Close</button>
        `;
        
        document.body.appendChild(helpWindow);
        helpWindow.classList.add('ui-fade-in');
        this.activeMenus.push(helpWindow);
    }
    
    toggleDebugInfo() {
        let debugElement = document.getElementById('debug-info');
        
        if (debugElement) {
            debugElement.remove();
        } else {
            debugElement = document.createElement('div');
            debugElement.id = 'debug-info';
            debugElement.className = 'debug-info';
            document.body.appendChild(debugElement);
            
            // Update debug info periodically
            this.debugInfoInterval = setInterval(() => {
                this.updateDebugInfo();
            }, 100);
        }
    }
    
    updateDebugInfo() {
        const debugElement = document.getElementById('debug-info');
        if (!debugElement) {
            if (this.debugInfoInterval) {
                clearInterval(this.debugInfoInterval);
            }
            return;
        }
        
        const fps = Math.round(1000 / (performance.now() - (this.lastFrameTime || performance.now())));
        this.lastFrameTime = performance.now();
        
        debugElement.textContent = `
FPS: ${fps}
Level: ${gameState.currentLevel}
Karma: ${gameState.karmaPoints}
Dharma Level: ${gameState.dharmaLevel}
Health: ${gameState.playerStats.health}/${gameState.playerStats.maxHealth}
Active Mantras: ${gameState.activeMantras.length}
        `.trim();
    }
    
    handleResize() {
        // Handle UI adjustments on window resize
        this.hideTooltip(); // Hide any open tooltips
        
        // Adjust notification positions if needed
        // This is handled by CSS but we could add JS adjustments here
    }
    
    // Loading Screen Management
    showLoadingScreen() {
        const loadingScreen = this.elements.loadingScreen;
        if (loadingScreen) {
            loadingScreen.classList.remove('hidden');
        }
    }
    
    hideLoadingScreen() {
        const loadingScreen = this.elements.loadingScreen;
        if (loadingScreen) {
            loadingScreen.classList.add('ui-fade-out');
            setTimeout(() => {
                loadingScreen.classList.add('hidden');
                loadingScreen.classList.remove('ui-fade-out');
            }, 500);
        }
    }
    
    updateLoadingProgress(percentage, text) {
        const loadingFill = document.querySelector('.loading-fill');
        const loadingText = document.querySelector('.loading-text');
        
        if (loadingFill) {
            loadingFill.style.width = `${percentage}%`;
        }
        
        if (loadingText && text) {
            loadingText.textContent = text;
        }
    }
    
    // Screen Effects
    screenShake(duration = 500, intensity = 0.02) {
        const gameContainer = document.getElementById('game-container');
        if (gameContainer) {
            gameContainer.style.animation = `shake ${duration}ms ease-in-out`;
            setTimeout(() => {
                gameContainer.style.animation = '';
            }, duration);
        }
    }
    
    screenFlash(color = '#ffffff', duration = 200) {
        const flash = document.createElement('div');
        flash.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: ${color};
            z-index: 9999;
            pointer-events: none;
            animation: fadeOut ${duration}ms ease-out;
        `;
        
        document.body.appendChild(flash);
        
        setTimeout(() => {
            if (flash.parentElement) {
                flash.parentElement.removeChild(flash);
            }
        }, duration);
    }
    
    // Cleanup
    destroy() {
        // Remove event listeners
        if (this.debugInfoInterval) {
            clearInterval(this.debugInfoInterval);
        }
        
        // Remove created elements
        this.closeActiveMenus();
        this.hideTooltip();
        
        // Clear notifications
        this.notifications.forEach(notification => {
            this.removeNotification(notification);
        });
        
        this.isInitialized = false;
    }
}

// Create global UI instance
const ui = new UISystem();

// Expose to window for debugging
window.ui = ui;