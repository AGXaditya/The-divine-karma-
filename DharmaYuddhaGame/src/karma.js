// Karma and Dharma Choice System - Moral decisions and spiritual consequences
class KarmaSystem {
    constructor(scene) {
        this.scene = scene;
        this.activeChoices = [];
        this.karmaHistory = [];
        this.dharmaQuests = [];
        this.moralDilemmas = [];
        
        // Karma categories and their effects
        this.karmaCategories = {
            ahimsa: { // Non-violence
                value: 0,
                maxValue: 100,
                description: 'Compassion and non-violence',
                color: '#32cd32'
            },
            satya: { // Truthfulness
                value: 0,
                maxValue: 100,
                description: 'Truth and honesty',
                color: '#4169e1'
            },
            asteya: { // Non-stealing
                value: 0,
                maxValue: 100,
                description: 'Honesty and integrity',
                color: '#ffd700'
            },
            brahmacharya: { // Self-control
                value: 0,
                maxValue: 100,
                description: 'Self-discipline and moderation',
                color: '#9400d3'
            },
            aparigraha: { // Non-possessiveness
                value: 0,
                maxValue: 100,
                description: 'Detachment and generosity',
                color: '#ff8c00'
            }
        };
        
        // Dharma paths
        this.dharmaPaths = {
            raja: { // Royal/leadership path
                name: 'राज धर्म (Raja Dharma)',
                description: 'Path of righteous leadership',
                requirements: ['Protect the innocent', 'Make just decisions', 'Lead by example'],
                alignment: 0,
                unlocked: false
            },
            bhakti: { // Devotional path
                name: 'भक्ति मार्ग (Bhakti Marga)',
                description: 'Path of devotion and surrender',
                requirements: ['Practice devotion', 'Show compassion', 'Serve others'],
                alignment: 0,
                unlocked: false
            },
            karma: { // Action path
                name: 'कर्म योग (Karma Yoga)',
                description: 'Path of selfless action',
                requirements: ['Act without attachment', 'Serve others', 'Do your duty'],
                alignment: 0,
                unlocked: false
            },
            jnana: { // Knowledge path
                name: 'ज्ञान मार्ग (Jnana Marga)',
                description: 'Path of wisdom and knowledge',
                requirements: ['Seek truth', 'Question reality', 'Share knowledge'],
                alignment: 0,
                unlocked: false
            }
        };
        
        // Initialize moral choice scenarios
        this.initializeMoralScenarios();
        
        // Setup UI elements
        this.setupKarmaUI();
    }
    
    initializeMoralScenarios() {
        // Define moral dilemmas for different Yugas
        this.moralDilemmas = [
            // Satya Yuga scenarios
            {
                id: 'lost-soul-satya',
                yuga: 'satya',
                title: 'Lost Soul Seeking Guidance',
                description: 'A confused soul approaches you, seeking direction in their spiritual journey.',
                choices: [
                    {
                        text: 'Offer patient guidance and wisdom',
                        karmaEffects: { ahimsa: +15, satya: +10 },
                        consequence: 'The soul finds peace and thanks you. Your compassion grows.',
                        alignment: 'dharmic'
                    },
                    {
                        text: 'Direct them to find their own way',
                        karmaEffects: { aparigraha: +10 },
                        consequence: 'You practice non-attachment. The soul must learn independently.',
                        alignment: 'neutral'
                    },
                    {
                        text: 'Ignore them and continue your path',
                        karmaEffects: { ahimsa: -10 },
                        consequence: 'The soul wanders lost. You feel a weight on your conscience.',
                        alignment: 'adharmic'
                    }
                ]
            },
            
            // Treta Yuga scenarios
            {
                id: 'rakshasa-choice-treta',
                yuga: 'treta',
                title: 'Corrupted Rakshasa Pleads for Mercy',
                description: 'A defeated rakshasa begs for their life, claiming they can be redeemed.',
                choices: [
                    {
                        text: 'Show mercy and attempt redemption',
                        karmaEffects: { ahimsa: +20, satya: +5 },
                        consequence: 'The rakshasa is purified and becomes your ally.',
                        alignment: 'dharmic',
                        special: 'redeemEnemy'
                    },
                    {
                        text: 'Test their sincerity with a challenge',
                        karmaEffects: { satya: +15 },
                        consequence: 'You give them a chance to prove their worth.',
                        alignment: 'neutral'
                    },
                    {
                        text: 'Destroy them to prevent future harm',
                        karmaEffects: { ahimsa: -15, asteya: +10 },
                        consequence: 'You prevent future victims but feel the weight of taking life.',
                        alignment: 'pragmatic'
                    }
                ]
            },
            
            // Dvapara Yuga scenarios
            {
                id: 'war-choice-dvapara',
                yuga: 'dvapara',
                title: 'Battlefield Dilemma',
                description: 'In the midst of battle, you see corrupted warriors who were once good people.',
                choices: [
                    {
                        text: 'Fight with restraint, seeking to subdue not kill',
                        karmaEffects: { ahimsa: +15, brahmacharya: +10 },
                        consequence: 'Your measured approach saves lives but prolongs conflict.',
                        alignment: 'dharmic'
                    },
                    {
                        text: 'Fight fiercely to end the battle quickly',
                        karmaEffects: { ahimsa: -10, asteya: +15 },
                        consequence: 'Swift victory reduces overall suffering.',
                        alignment: 'pragmatic'
                    },
                    {
                        text: 'Attempt to turn enemies back to righteousness',
                        karmaEffects: { satya: +20, ahimsa: +10 },
                        consequence: 'Some warriors remember their dharma and join you.',
                        alignment: 'dharmic',
                        special: 'convertEnemies'
                    }
                ]
            },
            
            // Kali Yuga scenarios
            {
                id: 'corruption-choice-kali',
                yuga: 'kali',
                title: 'Corrupt Humans Offer Power',
                description: 'Corrupted humans offer you dark powers in exchange for abandoning your dharma.',
                choices: [
                    {
                        text: 'Reject their offer firmly',
                        karmaEffects: { satya: +25, brahmacharya: +15 },
                        consequence: 'Your unwavering dharma inspires others and grants divine protection.',
                        alignment: 'dharmic',
                        special: 'divineBlessing'
                    },
                    {
                        text: 'Pretend to accept to learn their plans',
                        karmaEffects: { satya: -5, asteya: +10 },
                        consequence: 'You gain valuable information but compromise your integrity.',
                        alignment: 'pragmatic'
                    },
                    {
                        text: 'Consider their offer seriously',
                        karmaEffects: { satya: -20, brahmacharya: -15 },
                        consequence: 'Temptation weakens your resolve and spiritual strength.',
                        alignment: 'adharmic'
                    }
                ]
            },
            
            // Universal scenarios
            {
                id: 'chakra-orb-choice',
                yuga: 'all',
                title: 'Chakra Orb Discovery',
                description: 'You find a powerful chakra orb, but notice another seeker who also needs it.',
                choices: [
                    {
                        text: 'Share the orb\'s energy with them',
                        karmaEffects: { aparigraha: +20, ahimsa: +10 },
                        consequence: 'Both of you benefit, and the orb\'s power doubles.',
                        alignment: 'dharmic',
                        special: 'doubleChakraGain'
                    },
                    {
                        text: 'Take the orb but help them find another',
                        karmaEffects: { asteya: +5 },
                        consequence: 'You grow stronger and they eventually find their own path.',
                        alignment: 'neutral'
                    },
                    {
                        text: 'Take the orb without concern for others',
                        karmaEffects: { aparigraha: -15, ahimsa: -5 },
                        consequence: 'You gain power but feel spiritually diminished.',
                        alignment: 'adharmic'
                    }
                ]
            }
        ];
    }
    
    presentMoralChoice(scenarioId) {
        const scenario = this.moralDilemmas.find(d => d.id === scenarioId);
        if (!scenario) return;
        
        // Check if scenario fits current yuga
        const currentYuga = this.scene.getCurrentYuga();
        if (scenario.yuga !== 'all' && scenario.yuga !== currentYuga) return;
        
        // Show dialogue interface
        this.showChoiceDialogue(scenario);
        
        // Track active choice
        this.activeChoices.push(scenario);
    }
    
    showChoiceDialogue(scenario) {
        const dialogueBox = document.getElementById('dialogue-box');
        const dialogueText = document.getElementById('dialogue-text');
        const dialogueChoices = document.getElementById('dialogue-choices');
        
        // Set title and description
        dialogueText.innerHTML = `<strong>${scenario.title}</strong><br/>${scenario.description}`;
        
        // Clear previous choices
        dialogueChoices.innerHTML = '';
        
        // Create choice buttons
        scenario.choices.forEach((choice, index) => {
            const choiceButton = document.createElement('button');
            choiceButton.className = 'dialogue-choice';
            choiceButton.textContent = choice.text;
            
            // Add karma preview
            const karmaPreview = this.getKarmaPreviewText(choice.karmaEffects);
            if (karmaPreview) {
                choiceButton.title = karmaPreview;
            }
            
            choiceButton.onclick = () => {
                this.makeChoice(scenario, choice);
            };
            
            dialogueChoices.appendChild(choiceButton);
        });
        
        // Show dialogue
        dialogueBox.classList.remove('hidden');
        
        // Pause game
        this.scene.physics.pause();
    }
    
    makeChoice(scenario, choice) {
        // Apply karma effects
        this.applyKarmaEffects(choice.karmaEffects);
        
        // Apply special effects
        if (choice.special) {
            this.applySpecialEffect(choice.special);
        }
        
        // Update dharma alignment
        this.updateDharmaAlignment(choice.alignment);
        
        // Record choice in history
        this.karmaHistory.push({
            scenario: scenario.id,
            choice: choice.text,
            karmaEffects: choice.karmaEffects,
            alignment: choice.alignment,
            timestamp: Date.now()
        });
        
        // Show consequence
        this.showConsequence(choice.consequence);
        
        // Update UI
        this.updateKarmaDisplay();
        
        // Remove from active choices
        this.activeChoices = this.activeChoices.filter(c => c.id !== scenario.id);
        
        // Hide dialogue
        document.getElementById('dialogue-box').classList.add('hidden');
        
        // Resume game
        this.scene.physics.resume();
        
        // Check for dharma path unlocks
        this.checkDharmaPathUnlocks();
        
        // Award base karma points
        const karmaSum = Object.values(choice.karmaEffects).reduce((sum, val) => sum + val, 0);
        gameState.karmaPoints += Math.max(1, Math.floor(karmaSum / 5));
        this.scene.updateKarmaUI();
    }
    
    applyKarmaEffects(effects) {
        Object.entries(effects).forEach(([category, value]) => {
            if (this.karmaCategories[category]) {
                this.karmaCategories[category].value = Math.max(0, 
                    Math.min(this.karmaCategories[category].maxValue,
                        this.karmaCategories[category].value + value)
                );
            }
        });
    }
    
    applySpecialEffect(effectType) {
        switch (effectType) {
            case 'redeemEnemy':
                // Convert nearest enemy to ally temporarily
                const nearestEnemy = this.findNearestEnemy();
                if (nearestEnemy) {
                    this.redeemEnemy(nearestEnemy);
                }
                break;
                
            case 'convertEnemies':
                // Convert multiple enemies
                const enemies = this.scene.enemies.children.entries;
                const convertCount = Math.min(3, enemies.length);
                for (let i = 0; i < convertCount; i++) {
                    if (!enemies[i].isDefeated) {
                        this.convertEnemy(enemies[i]);
                    }
                }
                break;
                
            case 'divineBlessing':
                // Grant temporary divine protection
                this.grantDivineBlessing();
                break;
                
            case 'doubleChakraGain':
                // Double next chakra orb collection
                this.scene.player.nextChakraDouble = true;
                break;
        }
    }
    
    updateDharmaAlignment(alignment) {
        const alignmentValues = {
            dharmic: 2,
            neutral: 0,
            pragmatic: -1,
            adharmic: -3
        };
        
        const value = alignmentValues[alignment] || 0;
        
        // Update dharma paths based on alignment
        Object.values(this.dharmaPaths).forEach(path => {
            if (alignment === 'dharmic') {
                path.alignment += value;
            } else if (alignment === 'adharmic') {
                path.alignment += value;
            }
        });
        
        // Specific path bonuses
        if (alignment === 'dharmic') {
            this.dharmaPaths.bhakti.alignment += 1;
            this.dharmaPaths.karma.alignment += 1;
        }
        if (alignment === 'pragmatic') {
            this.dharmaPaths.raja.alignment += 1;
            this.dharmaPaths.jnana.alignment += 1;
        }
    }
    
    checkDharmaPathUnlocks() {
        Object.entries(this.dharmaPaths).forEach(([pathKey, path]) => {
            if (!path.unlocked && this.isDharmaPathReady(pathKey)) {
                path.unlocked = true;
                this.unlockDharmaPath(pathKey, path);
            }
        });
    }
    
    isDharmaPathReady(pathKey) {
        const path = this.dharmaPaths[pathKey];
        const karmaSum = Object.values(this.karmaCategories).reduce((sum, cat) => sum + cat.value, 0);
        
        switch (pathKey) {
            case 'raja':
                return path.alignment >= 10 && karmaSum >= 200 && gameState.karmaPoints >= 100;
            case 'bhakti':
                return this.karmaCategories.ahimsa.value >= 60 && gameState.karmaPoints >= 150;
            case 'karma':
                return this.karmaCategories.asteya.value >= 60 && karmaSum >= 250;
            case 'jnana':
                return this.karmaCategories.satya.value >= 80 && gameState.playerStats.wisdom >= 30;
            default:
                return false;
        }
    }
    
    unlockDharmaPath(pathKey, path) {
        this.showMessage(`धर्म Path Unlocked: ${path.name}\n${path.description}`);
        
        // Grant path-specific abilities
        this.grantPathAbilities(pathKey);
        
        // Visual effect
        this.createDharmaPathEffect(pathKey);
    }
    
    grantPathAbilities(pathKey) {
        const player = this.scene.player;
        
        switch (pathKey) {
            case 'raja':
                // Leadership abilities
                gameState.playerStats.strength += 10;
                player.leadershipAura = true;
                break;
                
            case 'bhakti':
                // Devotional abilities
                player.maxSpiritualEnergy += 50;
                player.devotionalHealing = true;
                break;
                
            case 'karma':
                // Action abilities
                player.karmicStrike = true;
                gameState.playerStats.strength += 5;
                gameState.playerStats.wisdom += 5;
                break;
                
            case 'jnana':
                // Wisdom abilities
                gameState.playerStats.wisdom += 15;
                player.truthSight = true;
                break;
        }
    }
    
    // Utility Methods
    findNearestEnemy() {
        const enemies = this.scene.enemies.children.entries;
        let nearest = null;
        let minDistance = Infinity;
        
        enemies.forEach(enemy => {
            if (!enemy.isDefeated) {
                const distance = Phaser.Math.Distance.Between(
                    this.scene.player.x, this.scene.player.y,
                    enemy.x, enemy.y
                );
                if (distance < minDistance) {
                    minDistance = distance;
                    nearest = enemy;
                }
            }
        });
        
        return nearest;
    }
    
    redeemEnemy(enemy) {
        enemy.isRedeemed = true;
        enemy.setTint(0x32cd32); // Green tint for redeemed
        enemy.canBeRedeemed = true;
        enemy.attackPower = 0; // Stop attacking
        
        // Visual redemption effect
        this.createRedemptionEffect(enemy.x, enemy.y);
        
        this.showMessage('Enemy redeemed through compassion!');
    }
    
    convertEnemy(enemy) {
        enemy.isConverted = true;
        enemy.setTint(0x4169e1); // Blue tint for converted
        enemy.speed *= 0.5; // Slower movement
        enemy.attackPower *= 0.3; // Much weaker attacks
        
        this.createConversionEffect(enemy.x, enemy.y);
    }
    
    grantDivineBlessing() {
        const player = this.scene.player;
        
        // Temporary divine protection
        player.hasDivineBlessing = true;
        player.setTint(0xffd700); // Golden aura
        
        // Boost all stats temporarily
        const originalStats = { ...gameState.playerStats };
        Object.keys(gameState.playerStats).forEach(stat => {
            if (typeof gameState.playerStats[stat] === 'number') {
                gameState.playerStats[stat] *= 1.5;
            }
        });
        
        // Remove blessing after time
        this.scene.time.delayedCall(10000, () => {
            player.hasDivineBlessing = false;
            player.clearTint();
            Object.assign(gameState.playerStats, originalStats);
        });
        
        this.createDivineBlessingEffect();
        this.showMessage('Divine blessing received! Your dharma shines bright!');
    }
    
    getKarmaPreviewText(effects) {
        const previews = [];
        Object.entries(effects).forEach(([category, value]) => {
            if (this.karmaCategories[category]) {
                const sign = value > 0 ? '+' : '';
                previews.push(`${category}: ${sign}${value}`);
            }
        });
        return previews.join(', ');
    }
    
    showConsequence(consequenceText) {
        // Brief message showing the consequence
        this.scene.time.delayedCall(1000, () => {
            this.showMessage(consequenceText);
        });
    }
    
    showMessage(text) {
        const dialogueBox = document.getElementById('dialogue-box');
        const dialogueText = document.getElementById('dialogue-text');
        const dialogueChoices = document.getElementById('dialogue-choices');
        
        dialogueText.textContent = text;
        dialogueChoices.innerHTML = '';
        dialogueBox.classList.remove('hidden');
        
        this.scene.time.delayedCall(3000, () => {
            dialogueBox.classList.add('hidden');
        });
    }
    
    setupKarmaUI() {
        // Add karma category indicators to the UI
        // This would expand the existing karma panel
        // For now, we'll use the existing karma points display
    }
    
    updateKarmaDisplay() {
        // Update visual indicators for karma categories
        // Could add progress bars for each yama/niyama
    }
    
    // Random moral choice triggers
    triggerRandomMoralChoice() {
        const currentYuga = this.scene.getCurrentYuga();
        const availableChoices = this.moralDilemmas.filter(d => 
            (d.yuga === currentYuga || d.yuga === 'all') && 
            !this.activeChoices.find(a => a.id === d.id)
        );
        
        if (availableChoices.length > 0) {
            const randomChoice = availableChoices[Math.floor(Math.random() * availableChoices.length)];
            this.presentMoralChoice(randomChoice.id);
        }
    }
    
    // Karma-based automatic events
    processKarmaEvents() {
        const karmaSum = Object.values(this.karmaCategories).reduce((sum, cat) => sum + cat.value, 0);
        
        // High karma events
        if (karmaSum >= 400 && Math.random() < 0.01) {
            this.triggerHighKarmaEvent();
        }
        
        // Low karma events
        if (karmaSum <= 100 && Math.random() < 0.015) {
            this.triggerLowKarmaEvent();
        }
        
        // Balanced karma events
        if (this.isKarmaBalanced() && Math.random() < 0.005) {
            this.triggerBalancedKarmaEvent();
        }
    }
    
    isKarmaBalanced() {
        const values = Object.values(this.karmaCategories).map(cat => cat.value);
        const avg = values.reduce((sum, val) => sum + val, 0) / values.length;
        const variance = values.reduce((sum, val) => sum + Math.pow(val - avg, 2), 0) / values.length;
        return variance < 200; // Low variance indicates balance
    }
    
    triggerHighKarmaEvent() {
        // Positive karma event
        const events = [
            'Divine beings smile upon you. Chakra energy increased!',
            'Your righteous path attracts helpful spirits!',
            'The universe rewards your dharma with enhanced abilities!'
        ];
        
        const randomEvent = events[Math.floor(Math.random() * events.length)];
        this.showMessage(randomEvent);
        
        // Grant random benefit
        const benefits = [
            () => { gameState.playerStats.health = gameState.playerStats.maxHealth; },
            () => { this.scene.player.spiritualEnergy = this.scene.player.maxSpiritualEnergy; },
            () => { Object.keys(gameState.chakras).forEach(c => gameState.chakras[c] += 10); }
        ];
        
        const randomBenefit = benefits[Math.floor(Math.random() * benefits.length)];
        randomBenefit();
    }
    
    triggerLowKarmaEvent() {
        // Negative karma consequence
        const events = [
            'Your past actions weigh heavy. Dark energies gather.',
            'The wheel of karma brings consequences for your choices.',
            'Spiritual corruption affects your abilities.'
        ];
        
        const randomEvent = events[Math.floor(Math.random() * events.length)];
        this.showMessage(randomEvent);
        
        // Apply consequence
        const consequences = [
            () => { gameState.playerStats.health -= 20; },
            () => { this.scene.player.spiritualEnergy *= 0.7; },
            () => { this.spawnKarmaEnemies(); }
        ];
        
        const randomConsequence = consequences[Math.floor(Math.random() * consequences.length)];
        randomConsequence();
    }
    
    triggerBalancedKarmaEvent() {
        this.showMessage('Perfect dharmic balance achieved! You walk the middle path with wisdom.');
        
        // Grant balanced bonus
        gameState.playerStats.wisdom += 10;
        gameState.karmaPoints += 50;
        this.scene.updateKarmaUI();
    }
    
    spawnKarmaEnemies() {
        // Spawn enemies based on negative karma
        for (let i = 0; i < 2; i++) {
            const x = this.scene.player.x + Phaser.Math.Between(-200, 200);
            const y = this.scene.player.y + Phaser.Math.Between(-100, 100);
            const karmaEnemy = new Enemy(this.scene, x, y, 'kali');
            karmaEnemy.enemyType = 'karma-shadow';
            karmaEnemy.setTint(0x4a0080); // Purple shadow
            karmaEnemy.isKarmaEnemy = true;
            this.scene.enemies.add(karmaEnemy);
        }
    }
    
    // Visual Effects
    createRedemptionEffect(x, y) {
        // Golden light particles rising up
        for (let i = 0; i < 12; i++) {
            const particle = this.scene.add.circle(
                x + Phaser.Math.Between(-20, 20),
                y + Phaser.Math.Between(-20, 20),
                3,
                0xffd700
            );
            
            this.scene.tweens.add({
                targets: particle,
                y: particle.y - 80,
                alpha: 0,
                duration: 2000,
                onComplete: () => particle.destroy()
            });
        }
    }
    
    createConversionEffect(x, y) {
        // Blue energy swirls
        const swirl = this.scene.add.circle(x, y, 30, 0x4169e1, 0.5);
        
        this.scene.tweens.add({
            targets: swirl,
            angle: 360,
            scaleX: 2,
            scaleY: 2,
            alpha: 0,
            duration: 1500,
            onComplete: () => swirl.destroy()
        });
    }
    
    createDivineBlessingEffect() {
        // Radiant golden aura around player
        const blessing = this.scene.add.circle(this.scene.player.x, this.scene.player.y, 80, 0xffd700, 0.3);
        blessing.setStrokeStyle(5, 0xffd700);
        
        this.scene.tweens.add({
            targets: blessing,
            scaleX: 2,
            scaleY: 2,
            alpha: 0,
            duration: 3000,
            onComplete: () => blessing.destroy()
        });
        
        // Divine symbols
        const symbols = ['ॐ', '🕉️', '☀️'];
        symbols.forEach((symbol, index) => {
            const divineSymbol = this.scene.add.text(
                this.scene.player.x,
                this.scene.player.y - 60 - (index * 20),
                symbol,
                {
                    fontSize: '24px',
                    color: '#ffd700'
                }
            ).setOrigin(0.5);
            
            this.scene.tweens.add({
                targets: divineSymbol,
                y: divineSymbol.y - 60,
                alpha: 0,
                duration: 3000,
                delay: index * 500,
                onComplete: () => divineSymbol.destroy()
            });
        });
    }
    
    createDharmaPathEffect(pathKey) {
        const colors = {
            raja: 0xff6b35,    // Orange for leadership
            bhakti: 0xff69b4,  // Pink for devotion
            karma: 0x32cd32,   // Green for action
            jnana: 0x9400d3    // Purple for wisdom
        };
        
        const color = colors[pathKey] || 0xffd700;
        
        // Path manifestation effect
        const pathEffect = this.scene.add.circle(this.scene.player.x, this.scene.player.y, 100, color, 0.4);
        
        this.scene.tweens.add({
            targets: pathEffect,
            scaleX: 3,
            scaleY: 3,
            alpha: 0,
            duration: 4000,
            onComplete: () => pathEffect.destroy()
        });
        
        // Path-specific visual
        const pathSymbol = this.getDharmaPathSymbol(pathKey);
        const symbol = this.scene.add.text(this.scene.player.x, this.scene.player.y - 50, pathSymbol, {
            fontSize: '36px',
            color: `#${color.toString(16)}`
        }).setOrigin(0.5);
        
        this.scene.tweens.add({
            targets: symbol,
            y: symbol.y - 100,
            scaleX: 2,
            scaleY: 2,
            alpha: 0,
            duration: 4000,
            onComplete: () => symbol.destroy()
        });
    }
    
    getDharmaPathSymbol(pathKey) {
        const symbols = {
            raja: '👑',     // Crown for leadership
            bhakti: '🙏',   // Prayer for devotion
            karma: '⚖️',    // Balance for action
            jnana: '📚'     // Book for wisdom
        };
        return symbols[pathKey] || 'ॐ';
    }
    
    update() {
        // Process ongoing karma events
        this.processKarmaEvents();
        
        // Check for random moral choices
        if (Math.random() < 0.002) { // 0.2% chance per frame
            this.triggerRandomMoralChoice();
        }
        
        // Update dharma path progress
        this.updateDharmaProgression();
    }
    
    updateDharmaProgression() {
        // Gradually adjust dharma path alignments based on recent actions
        Object.values(this.dharmaPaths).forEach(path => {
            if (path.alignment > 0) {
                path.alignment = Math.max(0, path.alignment - 0.01); // Slow decay
            } else if (path.alignment < 0) {
                path.alignment = Math.min(0, path.alignment + 0.01); // Slow recovery
            }
        });
    }
    
    // Public methods for game integration
    getKarmaLevel() {
        const totalKarma = Object.values(this.karmaCategories).reduce((sum, cat) => sum + cat.value, 0);
        return Math.floor(totalKarma / 100);
    }
    
    getDharmaAlignment() {
        const totalAlignment = Object.values(this.dharmaPaths).reduce((sum, path) => sum + path.alignment, 0);
        return totalAlignment;
    }
    
    getUnlockedPaths() {
        return Object.entries(this.dharmaPaths)
            .filter(([key, path]) => path.unlocked)
            .map(([key, path]) => ({ key, ...path }));
    }
    
    getKarmaReport() {
        return {
            categories: this.karmaCategories,
            totalKarma: Object.values(this.karmaCategories).reduce((sum, cat) => sum + cat.value, 0),
            dharmaLevel: gameState.dharmaLevel,
            unlockedPaths: this.getUnlockedPaths(),
            recentChoices: this.karmaHistory.slice(-5)
        };
    }
}