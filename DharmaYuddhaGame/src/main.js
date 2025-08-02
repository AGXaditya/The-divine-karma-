// Dharma Yuddha - Main Game File
// Hindu-inspired action-adventure game with chakra system, karma mechanics, and Yuga progression

// Game Configuration
const gameConfig = {
    type: Phaser.AUTO,
    width: 1024,
    height: 768,
    parent: 'game-canvas',
    backgroundColor: '#000000',
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 400 },
            debug: false
        }
    },
    scene: [MenuScene, GameScene, BossScene],
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    }
};

// Global Game Variables
let game;
let gameState = {
    currentLevel: 1,
    karmaPoints: 0,
    dharmaLevel: 1,
    chakras: {
        muladhara: 0,
        svadhisthana: 0,
        manipura: 0,
        anahata: 0,
        vishuddha: 0,
        ajna: 0,
        sahasrara: 0
    },
    playerStats: {
        health: 100,
        maxHealth: 100,
        energy: 100,
        maxEnergy: 100,
        strength: 10,
        wisdom: 10,
        devotion: 10
    },
    unlockedMantras: ['om'],
    activeMantras: [],
    reincarnationCount: 0,
    questLog: [],
    inventory: []
};

// Menu Scene
class MenuScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MenuScene' });
    }

    preload() {
        // Load assets for menu
        this.load.image('om-symbol', 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48dGV4dCB4PSI1MCIgeT0iNTAiIGZvbnQtZmFtaWx5PSJzZXJpZiIgZm9udC1zaXplPSI2MCIgZmlsbD0iZ29sZCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZG9taW5hbnQtYmFzZWxpbmU9ImNlbnRyYWwiPuKCkDwvdGV4dD48L3N2Zz4=');
        
        // Create simple colored rectangles for sprites (placeholder)
        this.load.image('player', 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiBmaWxsPSIjRkZENzAwIi8+PC9zdmc+');
        this.load.image('ground', 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiBmaWxsPSIjOEI0NTEzIi8+PC9zdmc+');
        this.load.image('enemy', 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiBmaWxsPSIjREMxNDNDIi8+PC9zdmc+');
        this.load.image('chakra-orb', 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iOCIgY3k9IjgiIHI9IjgiIGZpbGw9IiM5NDAwRDMiLz48L3N2Zz4=');
        
        // Load background images (placeholder gradients)
        this.load.image('satya-bg', 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAyNCIgaGVpZ2h0PSI3NjgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJhIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjRkZENzAwIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjRkZBNTAwIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMjQiIGhlaWdodD0iNzY4IiBmaWxsPSJ1cmwoI2EpIi8+PC9zdmc+');
    }

    create() {
        // Hide loading screen
        document.getElementById('loading-screen').classList.add('hidden');
        
        // Show game menu
        document.getElementById('game-menu').classList.remove('hidden');
        
        // Create background
        this.add.image(512, 384, 'satya-bg').setAlpha(0.3);
        
        // Add Om symbol
        this.add.image(512, 200, 'om-symbol').setScale(2);
        
        // Add title text
        this.add.text(512, 320, 'धर्म युद्ध', {
            fontSize: '64px',
            fontFamily: 'Cinzel',
            color: '#FFD700',
            stroke: '#000000',
            strokeThickness: 4
        }).setOrigin(0.5);
        
        this.add.text(512, 380, 'The Eternal Battle', {
            fontSize: '24px',
            fontFamily: 'Cinzel',
            color: '#FFD700'
        }).setOrigin(0.5);
        
        // Setup menu button events
        this.setupMenuEvents();
        
        // Add ambient particles
        this.createAmbientEffects();
    }
    
    setupMenuEvents() {
        document.getElementById('start-game').onclick = () => {
            this.startNewGame();
        };
        
        document.getElementById('continue-game').onclick = () => {
            this.continueGame();
        };
        
        document.getElementById('settings').onclick = () => {
            this.showSettings();
        };
        
        document.getElementById('credits').onclick = () => {
            this.showCredits();
        };
    }
    
    startNewGame() {
        // Reset game state
        gameState.currentLevel = 1;
        gameState.karmaPoints = 0;
        gameState.dharmaLevel = 1;
        gameState.reincarnationCount = 0;
        
        // Reset chakras
        Object.keys(gameState.chakras).forEach(chakra => {
            gameState.chakras[chakra] = 0;
        });
        
        // Reset player stats
        gameState.playerStats = {
            health: 100,
            maxHealth: 100,
            energy: 100,
            maxEnergy: 100,
            strength: 10,
            wisdom: 10,
            devotion: 10
        };
        
        // Hide menu and start game
        document.getElementById('game-menu').classList.add('hidden');
        this.scene.start('GameScene');
    }
    
    continueGame() {
        // Load saved game state
        const savedState = localStorage.getItem('dharmaYuddhaGame');
        if (savedState) {
            Object.assign(gameState, JSON.parse(savedState));
        }
        
        document.getElementById('game-menu').classList.add('hidden');
        this.scene.start('GameScene');
    }
    
    showSettings() {
        // TODO: Implement settings panel
        console.log('Settings not yet implemented');
    }
    
    showCredits() {
        // TODO: Implement credits screen
        console.log('Credits: A game inspired by Hindu philosophy and mythology');
    }
    
    createAmbientEffects() {
        // Create floating Om symbols
        for (let i = 0; i < 5; i++) {
            const x = Phaser.Math.Between(100, 924);
            const y = Phaser.Math.Between(100, 668);
            const omSymbol = this.add.text(x, y, 'ॐ', {
                fontSize: '24px',
                color: '#FFD700',
                alpha: 0.3
            });
            
            // Animate floating effect
            this.tweens.add({
                targets: omSymbol,
                y: y - 50,
                alpha: 0.1,
                duration: 4000,
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut'
            });
        }
    }
}

// Main Game Scene
class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
        this.player = null;
        this.enemies = null;
        this.platforms = null;
        this.cursors = null;
        this.chakraOrbs = null;
        this.mantraSystem = null;
        this.karmaSystem = null;
        this.currentYuga = 'satya';
    }

    preload() {
        // Assets are already loaded in MenuScene
    }

    create() {
        // Determine current Yuga based on level
        this.currentYuga = this.getCurrentYuga();
        
        // Create world
        this.createWorld();
        
        // Create player
        this.createPlayer();
        
        // Create enemies
        this.createEnemies();
        
        // Create collectibles
        this.createCollectibles();
        
        // Setup physics
        this.setupPhysics();
        
        // Setup input
        this.setupInput();
        
        // Initialize systems
        this.mantraSystem = new MantraSystem(this);
        this.karmaSystem = new KarmaSystem(this);
        
        // Setup UI
        this.setupUI();
        
        // Start level-specific events
        this.startLevelEvents();
    }
    
    getCurrentYuga() {
        if (gameState.currentLevel <= 1) return 'satya';
        if (gameState.currentLevel <= 2) return 'treta';
        if (gameState.currentLevel <= 3) return 'dvapara';
        return 'kali';
    }
    
    createWorld() {
        // Add background based on current Yuga
        this.add.image(512, 384, 'satya-bg');
        
        // Create platforms
        this.platforms = this.physics.add.staticGroup();
        
        // Ground platforms
        for (let x = 0; x < 1024; x += 32) {
            this.platforms.create(x + 16, 768 - 16, 'ground');
        }
        
        // Additional platforms based on level design
        this.createLevelPlatforms();
    }
    
    createLevelPlatforms() {
        // Create platforms specific to current Yuga
        switch (this.currentYuga) {
            case 'satya':
                // Golden age - simple, harmonious platforms
                this.platforms.create(200, 600, 'ground');
                this.platforms.create(400, 500, 'ground');
                this.platforms.create(600, 400, 'ground');
                this.platforms.create(800, 300, 'ground');
                break;
                
            case 'treta':
                // Forest realm with natural platforms
                this.platforms.create(150, 650, 'ground');
                this.platforms.create(350, 550, 'ground');
                this.platforms.create(550, 450, 'ground');
                this.platforms.create(750, 350, 'ground');
                this.platforms.create(900, 500, 'ground');
                break;
                
            case 'dvapara':
                // Battlefield with strategic platforms
                this.platforms.create(100, 600, 'ground');
                this.platforms.create(300, 500, 'ground');
                this.platforms.create(500, 400, 'ground');
                this.platforms.create(700, 500, 'ground');
                this.platforms.create(900, 600, 'ground');
                break;
                
            case 'kali':
                // Dark age with challenging platforms
                this.platforms.create(120, 650, 'ground');
                this.platforms.create(280, 550, 'ground');
                this.platforms.create(450, 400, 'ground');
                this.platforms.create(620, 300, 'ground');
                this.platforms.create(800, 450, 'ground');
                break;
        }
    }
    
    createPlayer() {
        this.player = new Player(this, 100, 600);
        this.add.existing(this.player);
        this.physics.add.existing(this.player);
    }
    
    createEnemies() {
        this.enemies = this.physics.add.group();
        
        // Create enemies based on current Yuga
        const enemyCount = this.getEnemyCount();
        for (let i = 0; i < enemyCount; i++) {
            const x = Phaser.Math.Between(300, 900);
            const y = Phaser.Math.Between(200, 600);
            const enemy = new Enemy(this, x, y, this.currentYuga);
            this.enemies.add(enemy);
        }
    }
    
    getEnemyCount() {
        switch (this.currentYuga) {
            case 'satya': return 2; // Few enemies in golden age
            case 'treta': return 4; // More enemies appear
            case 'dvapara': return 6; // War-torn times
            case 'kali': return 8; // Dark age, many corrupted beings
            default: return 3;
        }
    }
    
    createCollectibles() {
        this.chakraOrbs = this.physics.add.group();
        
        // Spawn chakra orbs
        for (let i = 0; i < 7; i++) {
            const x = Phaser.Math.Between(150, 850);
            const y = Phaser.Math.Between(100, 500);
            const orb = this.physics.add.sprite(x, y, 'chakra-orb');
            orb.setData('chakraType', Object.keys(gameState.chakras)[i]);
            orb.body.setVelocity(
                Phaser.Math.Between(-50, 50),
                Phaser.Math.Between(-100, -150)
            );
            orb.setBounce(0.8);
            this.chakraOrbs.add(orb);
        }
    }
    
    setupPhysics() {
        // Player collision with platforms
        this.physics.add.collider(this.player, this.platforms);
        
        // Enemies collision with platforms
        this.physics.add.collider(this.enemies, this.platforms);
        
        // Chakra orbs collision with platforms
        this.physics.add.collider(this.chakraOrbs, this.platforms);
        
        // Player collecting chakra orbs
        this.physics.add.overlap(this.player, this.chakraOrbs, this.collectChakraOrb, null, this);
        
        // Player combat with enemies
        this.physics.add.overlap(this.player, this.enemies, this.playerEnemyCollision, null, this);
    }
    
    setupInput() {
        this.cursors = this.input.keyboard.createCursorKeys();
        
        // Additional keys for special abilities
        this.keys = this.input.keyboard.addKeys('W,A,S,D,SPACE,M,O,N,S,H,I,V');
    }
    
    setupUI() {
        // Update UI elements
        this.updateChakraUI();
        this.updateKarmaUI();
        this.updateHealthUI();
    }
    
    startLevelEvents() {
        // Add level-specific events and objectives
        switch (this.currentYuga) {
            case 'satya':
                this.showMessage('सत्य युग - The Golden Age\nSeek harmony and balance');
                break;
            case 'treta':
                this.showMessage('त्रेता युग - The Silver Age\nDefend righteousness like Rama');
                break;
            case 'dvapara':
                this.showMessage('द्वापर युग - The Bronze Age\nNavigate the complexities of dharma');
                break;
            case 'kali':
                this.showMessage('कलि युग - The Iron Age\nResist corruption and find truth');
                break;
        }
    }
    
    update() {
        // Update player
        if (this.player) {
            this.player.update(this.cursors, this.keys);
        }
        
        // Update enemies
        this.enemies.children.entries.forEach(enemy => {
            if (enemy.update) {
                enemy.update();
            }
        });
        
        // Update mantra system
        if (this.mantraSystem) {
            this.mantraSystem.update();
        }
        
        // Check level completion
        this.checkLevelCompletion();
    }
    
    collectChakraOrb(player, orb) {
        const chakraType = orb.getData('chakraType');
        gameState.chakras[chakraType] = Math.min(100, gameState.chakras[chakraType] + 20);
        
        // Visual effect
        this.add.text(orb.x, orb.y - 30, '+चक्र', {
            fontSize: '16px',
            color: '#9400D3'
        }).setAlpha(1);
        
        this.tweens.add({
            targets: this.children.getByName('chakra-text') || this.children.list[this.children.list.length - 1],
            y: orb.y - 60,
            alpha: 0,
            duration: 1000,
            onComplete: (tween, targets) => {
                targets[0].destroy();
            }
        });
        
        orb.destroy();
        this.updateChakraUI();
        
        // Check for chakra activation
        this.checkChakraActivation(chakraType);
    }
    
    checkChakraActivation(chakraType) {
        if (gameState.chakras[chakraType] >= 100) {
            this.activateChakra(chakraType);
        }
    }
    
    activateChakra(chakraType) {
        const chakraNames = {
            muladhara: 'Root Chakra - Grounding',
            svadhisthana: 'Sacral Chakra - Creativity',
            manipura: 'Solar Plexus - Power',
            anahata: 'Heart Chakra - Compassion',
            vishuddha: 'Throat Chakra - Truth',
            ajna: 'Third Eye - Wisdom',
            sahasrara: 'Crown Chakra - Unity'
        };
        
        this.showMessage(`${chakraNames[chakraType]} Activated!\nNew abilities unlocked!`);
        
        // Grant special abilities based on activated chakra
        this.grantChakraAbility(chakraType);
        
        // Visual effect
        document.getElementById(chakraType).classList.add('chakra-activation');
        setTimeout(() => {
            document.getElementById(chakraType).classList.remove('chakra-activation');
        }, 1000);
    }
    
    grantChakraAbility(chakraType) {
        switch (chakraType) {
            case 'muladhara':
                gameState.playerStats.health += 20;
                gameState.playerStats.maxHealth += 20;
                break;
            case 'svadhisthana':
                gameState.playerStats.energy += 30;
                gameState.playerStats.maxEnergy += 30;
                break;
            case 'manipura':
                gameState.playerStats.strength += 5;
                break;
            case 'anahata':
                // Unlock healing abilities
                gameState.unlockedMantras.push('maha-mantra');
                break;
            case 'vishuddha':
                // Unlock truth-seeing abilities
                gameState.unlockedMantras.push('saraswati-mantra');
                break;
            case 'ajna':
                gameState.playerStats.wisdom += 10;
                break;
            case 'sahasrara':
                // Ultimate enlightenment
                this.showMessage('Divine consciousness achieved! All abilities enhanced!');
                Object.keys(gameState.playerStats).forEach(stat => {
                    if (stat !== 'health' && stat !== 'energy') {
                        gameState.playerStats[stat] *= 1.5;
                    }
                });
                break;
        }
    }
    
    playerEnemyCollision(player, enemy) {
        // Handle player-enemy interaction
        if (enemy.isDefeated) return;
        
        // Damage player
        gameState.playerStats.health -= 10;
        this.updateHealthUI();
        
        // Check for player death
        if (gameState.playerStats.health <= 0) {
            this.handlePlayerDeath();
        }
        
        // Knockback effect
        const knockbackX = player.x < enemy.x ? -100 : 100;
        player.body.setVelocityX(knockbackX);
        player.body.setVelocityY(-100);
    }
    
    handlePlayerDeath() {
        // Reincarnation mechanic
        gameState.reincarnationCount++;
        
        // Apply karma-based bonuses
        const karmaBonus = Math.floor(gameState.karmaPoints * 0.1);
        gameState.playerStats.strength += karmaBonus;
        gameState.playerStats.wisdom += karmaBonus;
        gameState.playerStats.devotion += karmaBonus;
        
        // Reset health
        gameState.playerStats.health = gameState.playerStats.maxHealth;
        
        // Show reincarnation message
        this.showMessage(`Reincarnation ${gameState.reincarnationCount}\nYou return stronger with the wisdom of karma!\n+${karmaBonus} to all stats`);
        
        // Respawn player
        this.player.x = 100;
        this.player.y = 600;
        
        this.updateHealthUI();
    }
    
    updateChakraUI() {
        Object.keys(gameState.chakras).forEach(chakra => {
            const element = document.querySelector(`#${chakra} .meter-fill`);
            if (element) {
                element.style.width = `${gameState.chakras[chakra]}%`;
            }
        });
    }
    
    updateKarmaUI() {
        document.getElementById('karma-points').textContent = gameState.karmaPoints;
        document.getElementById('dharma-level').textContent = `धर्म Level: ${gameState.dharmaLevel}`;
        
        // Add karma change animation
        document.getElementById('karma-points').classList.add('karma-change');
        setTimeout(() => {
            document.getElementById('karma-points').classList.remove('karma-change');
        }, 500);
    }
    
    updateHealthUI() {
        const healthPercent = (gameState.playerStats.health / gameState.playerStats.maxHealth) * 100;
        const energyPercent = (gameState.playerStats.energy / gameState.playerStats.maxEnergy) * 100;
        
        document.getElementById('health-fill').style.width = `${healthPercent}%`;
        document.getElementById('energy-fill').style.width = `${energyPercent}%`;
    }
    
    showMessage(text) {
        const dialogueBox = document.getElementById('dialogue-box');
        const dialogueText = document.getElementById('dialogue-text');
        
        dialogueText.textContent = text;
        dialogueBox.classList.remove('hidden');
        
        // Auto-hide after 3 seconds
        setTimeout(() => {
            dialogueBox.classList.add('hidden');
        }, 3000);
    }
    
    checkLevelCompletion() {
        // Check if all enemies are defeated
        const aliveEnemies = this.enemies.children.entries.filter(enemy => !enemy.isDefeated);
        
        if (aliveEnemies.length === 0) {
            this.completeLevel();
        }
    }
    
    completeLevel() {
        // Award karma points
        const levelKarma = 100 * gameState.currentLevel;
        gameState.karmaPoints += levelKarma;
        
        // Check for dharma level up
        const newDharmaLevel = Math.floor(gameState.karmaPoints / 500) + 1;
        if (newDharmaLevel > gameState.dharmaLevel) {
            gameState.dharmaLevel = newDharmaLevel;
            this.showMessage(`धर्म Level Up!\nYou have reached Dharma Level ${gameState.dharmaLevel}`);
        }
        
        // Progress to next level
        gameState.currentLevel++;
        
        // Save game
        this.saveGame();
        
        // Show completion message
        this.showMessage(`Level Complete!\n+${levelKarma} Karma Points\nPreparing for next Yuga...`);
        
        // Transition to next level or boss fight
        setTimeout(() => {
            if (gameState.currentLevel > 4) {
                this.scene.start('BossScene');
            } else {
                this.scene.restart();
            }
        }, 3000);
    }
    
    saveGame() {
        localStorage.setItem('dharmaYuddhaGame', JSON.stringify(gameState));
    }
}

// Boss Scene
class BossScene extends Phaser.Scene {
    constructor() {
        super({ key: 'BossScene' });
        this.boss = null;
        this.player = null;
        this.platforms = null;
    }

    create() {
        // Create boss arena
        this.add.image(512, 384, 'satya-bg').setTint(0x330000);
        
        // Create platforms
        this.platforms = this.physics.add.staticGroup();
        for (let x = 0; x < 1024; x += 32) {
            this.platforms.create(x + 16, 768 - 16, 'ground');
        }
        
        // Create player
        this.player = new Player(this, 100, 600);
        this.add.existing(this.player);
        this.physics.add.existing(this.player);
        
        // Create boss
        this.boss = new Boss(this, 800, 600);
        this.add.existing(this.boss);
        this.physics.add.existing(this.boss);
        
        // Setup physics
        this.physics.add.collider(this.player, this.platforms);
        this.physics.add.collider(this.boss, this.platforms);
        
        // Setup controls
        this.cursors = this.input.keyboard.createCursorKeys();
        this.keys = this.input.keyboard.addKeys('W,A,S,D,SPACE,M,O,N,S,H,I,V');
        
        this.showMessage('Final Boss: राक्षस राज (Demon King)\nUse all your chakras and mantras to defeat the darkness!');
    }
    
    update() {
        if (this.player) {
            this.player.update(this.cursors, this.keys);
        }
        
        if (this.boss) {
            this.boss.update();
        }
    }
    
    showMessage(text) {
        const dialogueBox = document.getElementById('dialogue-box');
        const dialogueText = document.getElementById('dialogue-text');
        
        dialogueText.textContent = text;
        dialogueBox.classList.remove('hidden');
        
        setTimeout(() => {
            dialogueBox.classList.add('hidden');
        }, 4000);
    }
}

// Initialize the game when the page loads
window.addEventListener('load', () => {
    game = new Phaser.Game(gameConfig);
});

// Save game on page unload
window.addEventListener('beforeunload', () => {
    if (typeof gameState !== 'undefined') {
        localStorage.setItem('dharmaYuddhaGame', JSON.stringify(gameState));
    }
});