// Mantra System - Hindu mantra chanting with keyboard input sequences
class MantraSystem {
    constructor(scene) {
        this.scene = scene;
        this.currentSequence = [];
        this.maxSequenceLength = 8;
        this.mantraTimeout = 3000; // 3 seconds to complete mantra
        this.lastInputTime = 0;
        this.isChanting = false;
        
        // Define sacred mantras with their key sequences and effects
        this.mantras = {
            // Basic mantras
            'om': {
                sequence: ['O', 'M'],
                name: 'ॐ (Om)',
                description: 'Universal sound - Restore spiritual energy',
                energyCost: 0,
                cooldown: 1000,
                lastUsed: 0,
                unlocked: true,
                effect: this.performOmChant.bind(this)
            },
            
            // Deity mantras
            'om-namah-shivaya': {
                sequence: ['O', 'M', 'N', 'S', 'H', 'I', 'V'],
                name: 'ॐ नमः शिवाय',
                description: 'Shiva mantra - Destroy negative energies',
                energyCost: 30,
                cooldown: 5000,
                lastUsed: 0,
                unlocked: false,
                effect: this.performShivaMantra.bind(this)
            },
            
            'om-gam-ganapataye': {
                sequence: ['O', 'M', 'G', 'A', 'M'],
                name: 'ॐ गं गणपतये नमः',
                description: 'Ganesha mantra - Remove obstacles',
                energyCost: 25,
                cooldown: 4000,
                lastUsed: 0,
                unlocked: false,
                effect: this.performGaneshaMantra.bind(this)
            },
            
            'hare-krishna': {
                sequence: ['H', 'A', 'R', 'E', 'K', 'R', 'I', 'S'],
                name: 'हरे कृष्ण',
                description: 'Krishna mantra - Divine protection',
                energyCost: 35,
                cooldown: 6000,
                lastUsed: 0,
                unlocked: false,
                effect: this.performKrishnaMantra.bind(this)
            },
            
            'om-aim-saraswatyai': {
                sequence: ['O', 'M', 'A', 'I', 'M', 'S', 'A', 'R'],
                name: 'ॐ ऐं सरस्वत्यै नमः',
                description: 'Saraswati mantra - Enhance wisdom',
                energyCost: 40,
                cooldown: 7000,
                lastUsed: 0,
                unlocked: false,
                effect: this.performSaraswatiMantra.bind(this)
            },
            
            // Powerful mantras
            'gayatri': {
                sequence: ['G', 'A', 'Y', 'A', 'T', 'R', 'I'],
                name: 'गायत्री मंत्र',
                description: 'Most sacred mantra - Illuminate consciousness',
                energyCost: 50,
                cooldown: 10000,
                lastUsed: 0,
                unlocked: false,
                effect: this.performGayatriMantra.bind(this)
            },
            
            'mahamrityunjaya': {
                sequence: ['M', 'A', 'H', 'A', 'M', 'R', 'I', 'T'],
                name: 'महामृत्युञ्जय मंत्र',
                description: 'Death-conquering mantra - Ultimate healing',
                energyCost: 70,
                cooldown: 15000,
                lastUsed: 0,
                unlocked: false,
                effect: this.performMahamrityunjayaMantra.bind(this)
            }
        };
        
        // Setup input handling
        this.setupInputHandlers();
        
        // Visual elements
        this.mantraDisplay = document.getElementById('mantra-display');
        this.mantraHint = document.getElementById('mantra-hint');
        
        // Update initial display
        this.updateMantraDisplay();
    }
    
    setupInputHandlers() {
        // Listen for all letter keys
        this.scene.input.keyboard.on('keydown', (event) => {
            const key = event.key.toUpperCase();
            
            // Only process letter keys
            if (key.match(/[A-Z]/)) {
                this.handleKeyInput(key);
            }
        });
        
        // Clear sequence on escape
        this.scene.input.keyboard.on('keydown-ESC', () => {
            this.clearCurrentSequence();
        });
    }
    
    handleKeyInput(key) {
        const currentTime = this.scene.time.now;
        
        // Check if too much time has passed since last input
        if (currentTime - this.lastInputTime > this.mantraTimeout && this.currentSequence.length > 0) {
            this.clearCurrentSequence();
        }
        
        // Add key to current sequence
        this.currentSequence.push(key);
        this.lastInputTime = currentTime;
        
        // Limit sequence length
        if (this.currentSequence.length > this.maxSequenceLength) {
            this.currentSequence.shift(); // Remove first element
        }
        
        // Check for mantra matches
        this.checkForMantraMatch();
        
        // Update display
        this.updateMantraDisplay();
        
        // Visual feedback for key press
        this.showKeyPressEffect(key);
    }
    
    checkForMantraMatch() {
        const currentSequenceStr = this.currentSequence.join('');
        
        // Check each mantra
        for (const [mantraKey, mantra] of Object.entries(this.mantras)) {
            const mantraSequenceStr = mantra.sequence.join('');
            
            // Check if current sequence matches a mantra
            if (currentSequenceStr === mantraSequenceStr) {
                this.attemptMantraActivation(mantraKey, mantra);
                return;
            }
            
            // Check if current sequence is a valid start of any mantra
            if (mantraSequenceStr.startsWith(currentSequenceStr)) {
                this.showMantraHint(mantra);
                return;
            }
        }
        
        // No valid sequence found
        this.clearMantraHint();
        
        // If sequence is getting long without matches, clear it
        if (this.currentSequence.length >= 4) {
            const hasPartialMatch = Object.values(this.mantras).some(mantra => 
                mantra.sequence.join('').startsWith(currentSequenceStr)
            );
            
            if (!hasPartialMatch) {
                this.clearCurrentSequence();
            }
        }
    }
    
    attemptMantraActivation(mantraKey, mantra) {
        const currentTime = this.scene.time.now;
        
        // Check if mantra is unlocked
        if (!this.isMantraUnlocked(mantraKey)) {
            this.showMessage(`${mantra.name} is not yet unlocked`);
            this.clearCurrentSequence();
            return;
        }
        
        // Check cooldown
        if (currentTime - mantra.lastUsed < mantra.cooldown) {
            const remainingCooldown = Math.ceil((mantra.cooldown - (currentTime - mantra.lastUsed)) / 1000);
            this.showMessage(`${mantra.name} cooldown: ${remainingCooldown}s`);
            this.clearCurrentSequence();
            return;
        }
        
        // Check energy cost
        const player = this.scene.player;
        if (player && player.spiritualEnergy < mantra.energyCost) {
            this.showMessage(`Insufficient spiritual energy for ${mantra.name}`);
            this.clearCurrentSequence();
            return;
        }
        
        // Activate mantra
        this.activateMantra(mantraKey, mantra);
    }
    
    activateMantra(mantraKey, mantra) {
        const player = this.scene.player;
        
        // Consume spiritual energy
        if (player) {
            player.spiritualEnergy = Math.max(0, player.spiritualEnergy - mantra.energyCost);
        }
        
        // Set cooldown
        mantra.lastUsed = this.scene.time.now;
        
        // Show activation message
        this.showMessage(`${mantra.name} activated!`);
        
        // Perform mantra effect
        mantra.effect(player);
        
        // Visual and audio feedback
        this.createMantraActivationEffect(mantra);
        
        // Award karma for spiritual practice
        gameState.karmaPoints += 2;
        this.scene.updateKarmaUI();
        
        // Clear sequence
        this.clearCurrentSequence();
        
        // Check for mantra mastery achievements
        this.checkMantraMastery(mantraKey);
    }
    
    // Mantra Effects
    performOmChant(player) {
        // Om - Universal sound, restore spiritual energy
        if (player) {
            player.spiritualEnergy = Math.min(player.maxSpiritualEnergy, player.spiritualEnergy + 20);
        }
        
        // Calm effect - brief invincibility
        if (player) {
            player.setTint(0xffd700);
            this.scene.time.delayedCall(1000, () => {
                player.clearTint();
            });
        }
        
        // Create Om symbol effect
        this.createOmEffect();
    }
    
    performShivaMantra(player) {
        // Shiva mantra - Destroy negative energies and damage all enemies
        const enemies = this.scene.enemies.children.entries;
        
        enemies.forEach(enemy => {
            if (!enemy.isDefeated) {
                enemy.takeDamage(25);
                
                // Purification effect
                this.createPurificationEffect(enemy.x, enemy.y);
            }
        });
        
        // Player gets temporary damage boost
        if (player) {
            const originalAttackPower = player.attackPower;
            player.attackPower *= 1.5;
            
            this.scene.time.delayedCall(5000, () => {
                player.attackPower = originalAttackPower;
            });
        }
        
        this.createShivaEffect();
    }
    
    performGaneshaMantra(player) {
        // Ganesha mantra - Remove obstacles and create path
        
        // Remove some enemy projectiles
        if (this.scene.enemies) {
            this.scene.enemies.children.entries.forEach(enemy => {
                if (enemy.projectiles) {
                    enemy.projectiles.clear(true, true);
                }
            });
        }
        
        // Temporary invincibility
        if (player) {
            const originalTakeDamage = player.takeDamage;
            player.takeDamage = () => false; // Ignore damage
            
            player.setTint(0xff8c00); // Orange glow
            
            this.scene.time.delayedCall(3000, () => {
                player.takeDamage = originalTakeDamage;
                player.clearTint();
            });
        }
        
        this.createGaneshaEffect();
    }
    
    performKrishnaMantra(player) {
        // Krishna mantra - Divine protection and guidance
        
        // Create protective shield
        if (player) {
            player.activateDivineShield();
        }
        
        // Reveal hidden elements (if any)
        this.revealHiddenElements();
        
        // Boost all chakras slightly
        Object.keys(gameState.chakras).forEach(chakra => {
            gameState.chakras[chakra] = Math.min(100, gameState.chakras[chakra] + 10);
        });
        
        this.scene.updateChakraUI();
        this.createKrishnaEffect();
    }
    
    performSaraswatiMantra(player) {
        // Saraswati mantra - Enhance wisdom and unlock knowledge
        
        // Increase wisdom stat
        gameState.playerStats.wisdom += 5;
        
        // Unlock random mantra if any are locked
        this.unlockRandomMantra();
        
        // Enhanced spiritual energy regeneration for duration
        if (player) {
            const enhancedRegen = this.scene.time.addEvent({
                delay: 100,
                callback: () => {
                    player.spiritualEnergy = Math.min(player.maxSpiritualEnergy, player.spiritualEnergy + 2);
                },
                repeat: 50 // 5 seconds
            });
        }
        
        this.createSaraswatiEffect();
    }
    
    performGayatriMantra(player) {
        // Gayatri mantra - Most sacred, illuminate consciousness
        
        // Massive spiritual boost
        if (player) {
            player.spiritualEnergy = player.maxSpiritualEnergy;
            player.maxSpiritualEnergy += 20; // Permanent increase
        }
        
        // Boost all stats
        gameState.playerStats.strength += 3;
        gameState.playerStats.wisdom += 5;
        gameState.playerStats.devotion += 5;
        
        // Illuminate hidden secrets
        this.illuminateSecrets();
        
        // Grant divine vision for duration
        this.grantDivineVision(player);
        
        this.createGayatriEffect();
    }
    
    performMahamrityunjayaMantra(player) {
        // Mahamrityunjaya - Death-conquering mantra, ultimate healing
        
        // Full heal
        if (player) {
            gameState.playerStats.health = gameState.playerStats.maxHealth;
            player.spiritualEnergy = player.maxSpiritualEnergy;
        }
        
        // Temporary immunity to death
        if (player) {
            const originalTakeDamage = player.takeDamage;
            player.takeDamage = (damage) => {
                // If damage would kill, survive with 1 HP instead
                if (gameState.playerStats.health - damage <= 0) {
                    gameState.playerStats.health = 1;
                    this.showMessage('Death conquered by the power of mantra!');
                    return false;
                } else {
                    return originalTakeDamage.call(player, damage);
                }
            };
            
            // Restore original function after 10 seconds
            this.scene.time.delayedCall(10000, () => {
                player.takeDamage = originalTakeDamage;
            });
        }
        
        // Purify all corruption in the area
        this.purifyArea();
        
        this.scene.updateHealthUI();
        this.createMahamrityunjayaEffect();
    }
    
    // Utility Methods
    isMantraUnlocked(mantraKey) {
        const mantra = this.mantras[mantraKey];
        if (!mantra) return false;
        
        // Always unlocked mantras
        if (mantra.unlocked) return true;
        
        // Check unlock conditions based on chakras and karma
        switch (mantraKey) {
            case 'om-gam-ganapataye':
                return gameState.chakras.muladhara >= 50;
            case 'om-namah-shivaya':
                return gameState.chakras.ajna >= 50;
            case 'hare-krishna':
                return gameState.chakras.anahata >= 75;
            case 'om-aim-saraswatyai':
                return gameState.chakras.vishuddha >= 75;
            case 'gayatri':
                return gameState.chakras.sahasrara >= 50 && gameState.karmaPoints >= 300;
            case 'mahamrityunjaya':
                return gameState.chakras.sahasrara >= 100 && gameState.karmaPoints >= 500;
            default:
                return gameState.unlockedMantras.includes(mantraKey);
        }
    }
    
    unlockRandomMantra() {
        const lockedMantras = Object.keys(this.mantras).filter(key => 
            !this.isMantraUnlocked(key) && !this.mantras[key].unlocked
        );
        
        if (lockedMantras.length > 0) {
            const randomMantra = lockedMantras[Math.floor(Math.random() * lockedMantras.length)];
            gameState.unlockedMantras.push(randomMantra);
            this.showMessage(`New mantra unlocked: ${this.mantras[randomMantra].name}`);
        }
    }
    
    revealHiddenElements() {
        // Reveal any hidden platforms, secrets, or chakra orbs
        this.scene.chakraOrbs.children.entries.forEach(orb => {
            orb.setTint(0xffd700);
            orb.setScale(1.2);
            
            this.scene.time.delayedCall(3000, () => {
                orb.clearTint();
                orb.setScale(1);
            });
        });
    }
    
    illuminateSecrets() {
        // Show all enemies' health bars and reveal their weaknesses
        this.scene.enemies.children.entries.forEach(enemy => {
            if (!enemy.isDefeated) {
                // Create health bar above enemy
                const healthBar = this.scene.add.graphics();
                healthBar.fillStyle(0xff0000);
                healthBar.fillRect(enemy.x - 20, enemy.y - 40, 40, 5);
                healthBar.fillStyle(0x00ff00);
                healthBar.fillRect(enemy.x - 20, enemy.y - 40, 40 * (enemy.health / enemy.maxHealth), 5);
                
                this.scene.time.delayedCall(5000, () => {
                    healthBar.destroy();
                });
            }
        });
    }
    
    grantDivineVision(player) {
        // Enhanced perception - see enemy attack patterns
        if (player) {
            player.hasDivineVision = true;
            player.setTint(0x9400d3);
            
            this.scene.time.delayedCall(8000, () => {
                player.hasDivineVision = false;
                player.clearTint();
            });
        }
    }
    
    purifyArea() {
        // Remove all negative effects and corruption
        this.scene.enemies.children.entries.forEach(enemy => {
            if (enemy.corruptionLevel > 0) {
                enemy.corruptionLevel *= 0.5; // Reduce corruption
                enemy.updateVisualAppearance();
            }
        });
    }
    
    checkMantraMastery(mantraKey) {
        // Track mantra usage for mastery system
        if (!gameState.mantraUsageCount) {
            gameState.mantraUsageCount = {};
        }
        
        if (!gameState.mantraUsageCount[mantraKey]) {
            gameState.mantraUsageCount[mantraKey] = 0;
        }
        
        gameState.mantraUsageCount[mantraKey]++;
        
        // Award mastery bonuses
        const usageCount = gameState.mantraUsageCount[mantraKey];
        if (usageCount === 10) {
            this.showMessage(`Mantra Mastery: ${this.mantras[mantraKey].name} - Cooldown reduced!`);
            this.mantras[mantraKey].cooldown *= 0.8;
        } else if (usageCount === 25) {
            this.showMessage(`Mantra Master: ${this.mantras[mantraKey].name} - Energy cost reduced!`);
            this.mantras[mantraKey].energyCost *= 0.7;
        }
    }
    
    clearCurrentSequence() {
        this.currentSequence = [];
        this.updateMantraDisplay();
        this.clearMantraHint();
    }
    
    updateMantraDisplay() {
        if (this.mantraDisplay) {
            this.mantraDisplay.textContent = this.currentSequence.join('');
        }
    }
    
    showMantraHint(mantra) {
        if (this.mantraHint && this.isMantraUnlocked(Object.keys(this.mantras).find(key => this.mantras[key] === mantra))) {
            this.mantraHint.textContent = `${mantra.name} - ${mantra.description}`;
            this.mantraHint.style.color = '#90ee90';
        }
    }
    
    clearMantraHint() {
        if (this.mantraHint) {
            this.mantraHint.textContent = 'Press keys to chant mantras';
            this.mantraHint.style.color = '#90ee90';
        }
    }
    
    showMessage(text) {
        // Display message in the dialogue system
        const dialogueBox = document.getElementById('dialogue-box');
        const dialogueText = document.getElementById('dialogue-text');
        
        dialogueText.textContent = text;
        dialogueBox.classList.remove('hidden');
        
        this.scene.time.delayedCall(2000, () => {
            dialogueBox.classList.add('hidden');
        });
    }
    
    // Visual Effects
    createOmEffect() {
        const omSymbol = this.scene.add.text(this.scene.player.x, this.scene.player.y - 50, 'ॐ', {
            fontSize: '32px',
            color: '#ffd700',
            stroke: '#000000',
            strokeThickness: 2
        }).setOrigin(0.5);
        
        this.scene.tweens.add({
            targets: omSymbol,
            y: omSymbol.y - 100,
            scaleX: 2,
            scaleY: 2,
            alpha: 0,
            duration: 2000,
            onComplete: () => omSymbol.destroy()
        });
        
        // Sound wave effect
        this.createSoundWaveEffect(this.scene.player.x, this.scene.player.y, 0xffd700);
    }
    
    createShivaEffect() {
        // Trident symbol
        const trident = this.scene.add.text(this.scene.player.x, this.scene.player.y - 60, '🔱', {
            fontSize: '40px'
        }).setOrigin(0.5);
        
        this.scene.tweens.add({
            targets: trident,
            angle: 360,
            scaleX: 3,
            scaleY: 3,
            alpha: 0,
            duration: 3000,
            onComplete: () => trident.destroy()
        });
        
        // Fire effect around player
        this.createFireEffect(this.scene.player.x, this.scene.player.y);
    }
    
    createGaneshaEffect() {
        // Elephant head symbol and orange glow
        const ganesha = this.scene.add.text(this.scene.player.x, this.scene.player.y - 50, '🐘', {
            fontSize: '36px'
        }).setOrigin(0.5);
        
        this.scene.tweens.add({
            targets: ganesha,
            y: ganesha.y - 80,
            alpha: 0,
            duration: 2500,
            onComplete: () => ganesha.destroy()
        });
        
        // Obstacle removal visual
        this.createObstacleRemovalEffect();
    }
    
    createKrishnaEffect() {
        // Peacock feather and blue radiance
        const feather = this.scene.add.text(this.scene.player.x, this.scene.player.y - 50, '🪶', {
            fontSize: '32px'
        }).setOrigin(0.5);
        
        this.scene.tweens.add({
            targets: feather,
            y: feather.y - 100,
            angle: 180,
            alpha: 0,
            duration: 3000,
            onComplete: () => feather.destroy()
        });
        
        // Divine protection aura
        this.createProtectionAura(this.scene.player.x, this.scene.player.y, 0x4169e1);
    }
    
    createSaraswatiEffect() {
        // Lotus and book symbols
        const lotus = this.scene.add.text(this.scene.player.x - 20, this.scene.player.y - 50, '🪷', {
            fontSize: '28px'
        }).setOrigin(0.5);
        
        const book = this.scene.add.text(this.scene.player.x + 20, this.scene.player.y - 50, '📖', {
            fontSize: '28px'
        }).setOrigin(0.5);
        
        [lotus, book].forEach(symbol => {
            this.scene.tweens.add({
                targets: symbol,
                y: symbol.y - 80,
                alpha: 0,
                duration: 2500,
                onComplete: () => symbol.destroy()
            });
        });
        
        // Wisdom enhancement visual
        this.createWisdomEffect();
    }
    
    createGayatriEffect() {
        // Sun symbol and golden radiance
        const sun = this.scene.add.text(this.scene.player.x, this.scene.player.y - 60, '☀️', {
            fontSize: '48px'
        }).setOrigin(0.5);
        
        this.scene.tweens.add({
            targets: sun,
            scaleX: 2,
            scaleY: 2,
            alpha: 0,
            duration: 4000,
            onComplete: () => sun.destroy()
        });
        
        // Screen-wide illumination
        this.createIlluminationEffect();
    }
    
    createMahamrityunjayaEffect() {
        // Lingam symbol and cosmic energy
        const lingam = this.scene.add.text(this.scene.player.x, this.scene.player.y - 50, '🕉️', {
            fontSize: '40px'
        }).setOrigin(0.5);
        
        this.scene.tweens.add({
            targets: lingam,
            y: lingam.y - 120,
            scaleX: 3,
            scaleY: 3,
            alpha: 0,
            duration: 5000,
            onComplete: () => lingam.destroy()
        });
        
        // Life restoration effect
        this.createLifeRestorationEffect();
    }
    
    createSoundWaveEffect(x, y, color) {
        for (let i = 0; i < 3; i++) {
            const wave = this.scene.add.circle(x, y, 10, color, 0.3);
            
            this.scene.tweens.add({
                targets: wave,
                scaleX: 5 + i,
                scaleY: 5 + i,
                alpha: 0,
                duration: 1000 + (i * 300),
                onComplete: () => wave.destroy()
            });
        }
    }
    
    createFireEffect(x, y) {
        for (let i = 0; i < 8; i++) {
            const flame = this.scene.add.circle(
                x + Phaser.Math.Between(-30, 30),
                y + Phaser.Math.Between(-30, 30),
                5,
                0xff4500
            );
            
            this.scene.tweens.add({
                targets: flame,
                y: flame.y - 50,
                scaleX: 0,
                scaleY: 0,
                duration: 1500,
                onComplete: () => flame.destroy()
            });
        }
    }
    
    createProtectionAura(x, y, color) {
        const aura = this.scene.add.circle(x, y, 60, color, 0.3);
        aura.setStrokeStyle(3, color);
        
        this.scene.tweens.add({
            targets: aura,
            scaleX: 1.5,
            scaleY: 1.5,
            alpha: 0,
            duration: 3000,
            onComplete: () => aura.destroy()
        });
    }
    
    createObstacleRemovalEffect() {
        // Create breaking barrier effect
        for (let i = 0; i < 12; i++) {
            const fragment = this.scene.add.rectangle(
                this.scene.player.x + Phaser.Math.Between(-50, 50),
                this.scene.player.y + Phaser.Math.Between(-50, 50),
                5, 5, 0xff8c00
            );
            
            this.scene.tweens.add({
                targets: fragment,
                x: fragment.x + Phaser.Math.Between(-100, 100),
                y: fragment.y + Phaser.Math.Between(-100, 100),
                alpha: 0,
                duration: 1000,
                onComplete: () => fragment.destroy()
            });
        }
    }
    
    createWisdomEffect() {
        // Floating Sanskrit characters
        const sanskritChars = ['ॐ', 'अ', 'उ', 'म्', 'य', 'स', 'व', 'ह'];
        
        for (let i = 0; i < 6; i++) {
            const char = this.scene.add.text(
                this.scene.player.x + Phaser.Math.Between(-60, 60),
                this.scene.player.y + Phaser.Math.Between(-40, 40),
                sanskritChars[Math.floor(Math.random() * sanskritChars.length)],
                {
                    fontSize: '20px',
                    color: '#9400d3'
                }
            ).setOrigin(0.5);
            
            this.scene.tweens.add({
                targets: char,
                y: char.y - 80,
                alpha: 0,
                duration: 2000,
                onComplete: () => char.destroy()
            });
        }
    }
    
    createIlluminationEffect() {
        // Screen flash effect
        const flash = this.scene.add.rectangle(512, 384, 1024, 768, 0xffd700, 0.5);
        
        this.scene.tweens.add({
            targets: flash,
            alpha: 0,
            duration: 2000,
            onComplete: () => flash.destroy()
        });
    }
    
    createLifeRestorationEffect() {
        // Healing spiral
        for (let i = 0; i < 16; i++) {
            const angle = (i / 16) * Math.PI * 2;
            const radius = 40;
            const x = this.scene.player.x + Math.cos(angle) * radius;
            const y = this.scene.player.y + Math.sin(angle) * radius;
            
            const healingOrb = this.scene.add.circle(x, y, 4, 0x00ff00);
            
            this.scene.tweens.add({
                targets: healingOrb,
                x: this.scene.player.x,
                y: this.scene.player.y,
                scaleX: 0,
                scaleY: 0,
                duration: 1500,
                delay: i * 100,
                onComplete: () => healingOrb.destroy()
            });
        }
    }
    
    createPurificationEffect(x, y) {
        const purificationLight = this.scene.add.circle(x, y, 20, 0xffffff, 0.8);
        
        this.scene.tweens.add({
            targets: purificationLight,
            scaleX: 3,
            scaleY: 3,
            alpha: 0,
            duration: 1000,
            onComplete: () => purificationLight.destroy()
        });
    }
    
    showKeyPressEffect(key) {
        // Visual feedback for key press
        const keyText = this.scene.add.text(
            this.scene.player.x + Phaser.Math.Between(-20, 20),
            this.scene.player.y - 30,
            key,
            {
                fontSize: '16px',
                color: '#ffd700',
                stroke: '#000000',
                strokeThickness: 1
            }
        ).setOrigin(0.5);
        
        this.scene.tweens.add({
            targets: keyText,
            y: keyText.y - 30,
            alpha: 0,
            duration: 800,
            onComplete: () => keyText.destroy()
        });
    }
    
    update() {
        // Check for timeout on current sequence
        if (this.currentSequence.length > 0 && 
            this.scene.time.now - this.lastInputTime > this.mantraTimeout) {
            this.clearCurrentSequence();
        }
        
        // Update unlock status and hints
        this.updateUnlockStatus();
    }
    
    updateUnlockStatus() {
        // Check if any new mantras should be unlocked
        Object.keys(this.mantras).forEach(mantraKey => {
            const mantra = this.mantras[mantraKey];
            if (!mantra.unlocked && this.isMantraUnlocked(mantraKey)) {
                mantra.unlocked = true;
                this.showMessage(`New mantra unlocked: ${mantra.name}`);
            }
        });
    }
    
    getAvailableMantras() {
        return Object.entries(this.mantras)
            .filter(([key, mantra]) => this.isMantraUnlocked(key))
            .map(([key, mantra]) => ({
                key,
                name: mantra.name,
                description: mantra.description,
                sequence: mantra.sequence.join('-'),
                energyCost: mantra.energyCost,
                cooldown: mantra.cooldown / 1000
            }));
    }
}