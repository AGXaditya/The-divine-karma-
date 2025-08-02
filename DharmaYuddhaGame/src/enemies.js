// Enemies System - Hindu mythology-inspired enemies with Yuga-specific behaviors

// Base Enemy Class
class Enemy extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y, yugaType) {
        super(scene, x, y, 'enemy');
        
        this.scene = scene;
        this.yugaType = yugaType;
        this.isDefeated = false;
        this.health = 30;
        this.maxHealth = 30;
        this.attackPower = 8;
        this.speed = 100;
        
        // AI properties
        this.playerDetectionRange = 150;
        this.attackRange = 40;
        this.lastAttackTime = 0;
        this.attackCooldown = 1500;
        this.patrolDirection = 1;
        this.patrolDistance = 100;
        this.startX = x;
        
        // Spiritual corruption level based on Yuga
        this.corruptionLevel = this.getCorruptionLevel(yugaType);
        
        // Enemy type and abilities based on Yuga
        this.setupEnemyType(yugaType);
        
        // Physics setup
        this.setCollideWorldBounds(true);
        this.setBounce(0.1);
        this.setDragX(200);
        
        // Visual setup based on corruption and type
        this.updateVisualAppearance();
        
        // Create animations
        this.createAnimations();
    }
    
    getCorruptionLevel(yugaType) {
        switch (yugaType) {
            case 'satya': return 0.2; // Minimal corruption in golden age
            case 'treta': return 0.4; // Some corruption appears
            case 'dvapara': return 0.6; // Significant corruption
            case 'kali': return 0.9; // Maximum corruption
            default: return 0.5;
        }
    }
    
    setupEnemyType(yugaType) {
        switch (yugaType) {
            case 'satya':
                this.enemyType = 'astray-soul';
                this.health = 20;
                this.attackPower = 5;
                this.speed = 80;
                this.canBeRedeemed = true;
                break;
                
            case 'treta':
                this.enemyType = Math.random() > 0.5 ? 'rakshasa' : 'vanara-dark';
                this.health = 35;
                this.attackPower = 10;
                this.speed = 120;
                this.canShapeshift = true;
                break;
                
            case 'dvapara':
                this.enemyType = Math.random() > 0.5 ? 'kaurava-warrior' : 'corrupted-brahmin';
                this.health = 45;
                this.attackPower = 15;
                this.speed = 110;
                this.hasWeapons = true;
                break;
                
            case 'kali':
                this.enemyType = Math.random() > 0.3 ? 'kali-demon' : 'corrupted-human';
                this.health = 60;
                this.attackPower = 20;
                this.speed = 140;
                this.isDemoniac = true;
                this.canCorrupt = true;
                break;
        }
        
        this.maxHealth = this.health;
    }
    
    updateVisualAppearance() {
        // Update enemy appearance based on type and corruption
        let tintColor = 0xffffff;
        
        switch (this.enemyType) {
            case 'astray-soul':
                tintColor = 0xaaaaaa; // Gray for lost souls
                break;
            case 'rakshasa':
                tintColor = 0x8b0000; // Dark red for rakshasas
                this.setScale(1.2); // Larger size
                break;
            case 'vanara-dark':
                tintColor = 0x654321; // Brown for dark vanaras
                break;
            case 'kaurava-warrior':
                tintColor = 0x2f4f4f; // Dark slate gray for warriors
                this.setScale(1.1);
                break;
            case 'corrupted-brahmin':
                tintColor = 0x800080; // Purple for corrupted wisdom
                break;
            case 'kali-demon':
                tintColor = 0x000000; // Black for demons
                this.setScale(1.3);
                break;
            case 'corrupted-human':
                tintColor = 0x8b4513; // Saddle brown for corruption
                break;
        }
        
        // Apply corruption-based intensity
        const corruptionTint = Phaser.Display.Color.Interpolate.ColorWithColor(
            Phaser.Display.Color.ValueToColor(tintColor),
            Phaser.Display.Color.ValueToColor(0x000000),
            100,
            this.corruptionLevel * 100
        );
        
        this.setTint(Phaser.Display.Color.GetColor(corruptionTint.r, corruptionTint.g, corruptionTint.b));
    }
    
    createAnimations() {
        // Create basic enemy animations
        const animKey = `${this.enemyType}-idle`;
        if (!this.scene.anims.exists(animKey)) {
            this.scene.anims.create({
                key: animKey,
                frames: [{ key: 'enemy', frame: 0 }],
                frameRate: 2 + this.corruptionLevel * 4, // Faster animation for more corrupted
                repeat: -1
            });
        }
        
        const walkKey = `${this.enemyType}-walk`;
        if (!this.scene.anims.exists(walkKey)) {
            this.scene.anims.create({
                key: walkKey,
                frames: [{ key: 'enemy', frame: 0 }],
                frameRate: 6 + this.corruptionLevel * 6,
                repeat: -1
            });
        }
        
        const attackKey = `${this.enemyType}-attack`;
        if (!this.scene.anims.exists(attackKey)) {
            this.scene.anims.create({
                key: attackKey,
                frames: [{ key: 'enemy', frame: 0 }],
                frameRate: 8 + this.corruptionLevel * 8,
                repeat: 0
            });
        }
    }
    
    update() {
        if (this.isDefeated) return;
        
        const player = this.scene.player;
        if (!player) return;
        
        const distanceToPlayer = Phaser.Math.Distance.Between(this.x, this.y, player.x, player.y);
        
        // AI Behavior based on distance to player
        if (distanceToPlayer <= this.attackRange && this.canAttack()) {
            this.attackPlayer(player);
        } else if (distanceToPlayer <= this.playerDetectionRange) {
            this.chasePlayer(player);
        } else {
            this.patrol();
        }
        
        // Special abilities based on enemy type
        this.updateSpecialAbilities();
        
        // Update visual effects
        this.updateCorruptionEffects();
        
        // Update animations
        this.updateAnimations();
    }
    
    canAttack() {
        return this.scene.time.now - this.lastAttackTime >= this.attackCooldown;
    }
    
    attackPlayer(player) {
        this.lastAttackTime = this.scene.time.now;
        this.setVelocityX(0); // Stop moving
        
        // Different attack patterns based on enemy type
        switch (this.enemyType) {
            case 'astray-soul':
                this.performDrainAttack(player);
                break;
            case 'rakshasa':
                this.performClawAttack(player);
                break;
            case 'vanara-dark':
                this.performLeapAttack(player);
                break;
            case 'kaurava-warrior':
                this.performWeaponAttack(player);
                break;
            case 'corrupted-brahmin':
                this.performCurseAttack(player);
                break;
            case 'kali-demon':
                this.performDemonicAttack(player);
                break;
            case 'corrupted-human':
                this.performCorruptionAttack(player);
                break;
            default:
                this.performBasicAttack(player);
        }
        
        // Visual attack effect
        this.createAttackEffect();
    }
    
    performBasicAttack(player) {
        if (player.takeDamage) {
            player.takeDamage(this.attackPower);
        }
    }
    
    performDrainAttack(player) {
        // Astray souls drain spiritual energy
        if (player.spiritualEnergy !== undefined) {
            player.spiritualEnergy = Math.max(0, player.spiritualEnergy - 10);
        }
        this.performBasicAttack(player);
    }
    
    performClawAttack(player) {
        // Rakshasas have powerful claw attacks
        if (player.takeDamage) {
            player.takeDamage(this.attackPower * 1.5);
        }
        
        // Chance to cause bleeding effect
        if (Math.random() < 0.3) {
            this.applyBleedingEffect(player);
        }
    }
    
    performLeapAttack(player) {
        // Dark vanaras leap at the player
        const direction = player.x > this.x ? 1 : -1;
        this.setVelocity(200 * direction, -150);
        
        // Damage on contact
        this.scene.time.delayedCall(300, () => {
            if (Phaser.Math.Distance.Between(this.x, this.y, player.x, player.y) < 50) {
                this.performBasicAttack(player);
            }
        });
    }
    
    performWeaponAttack(player) {
        // Kaurava warriors have weapon mastery
        const criticalHit = Math.random() < 0.2;
        const damage = criticalHit ? this.attackPower * 2 : this.attackPower;
        
        if (player.takeDamage) {
            player.takeDamage(damage);
        }
        
        if (criticalHit) {
            this.scene.add.text(this.x, this.y - 30, 'Critical!', {
                fontSize: '12px',
                color: '#ff0000'
            });
        }
    }
    
    performCurseAttack(player) {
        // Corrupted brahmins use curses
        if (player.takeDamage) {
            player.takeDamage(this.attackPower * 0.8);
        }
        
        // Chance to reduce karma
        if (Math.random() < 0.4) {
            gameState.karmaPoints = Math.max(0, gameState.karmaPoints - 5);
            this.scene.updateKarmaUI();
        }
    }
    
    performDemonicAttack(player) {
        // Kali demons have devastating attacks
        if (player.takeDamage) {
            player.takeDamage(this.attackPower * 1.8);
        }
        
        // Chance to corrupt player temporarily
        if (Math.random() < 0.2) {
            this.applyCorruptionEffect(player);
        }
    }
    
    performCorruptionAttack(player) {
        // Corrupted humans spread corruption
        this.performBasicAttack(player);
        
        // Reduce player's spiritual energy
        if (player.spiritualEnergy !== undefined) {
            player.spiritualEnergy = Math.max(0, player.spiritualEnergy - 15);
        }
    }
    
    chasePlayer(player) {
        const direction = player.x > this.x ? 1 : -1;
        this.setVelocityX(this.speed * direction);
        this.setFlipX(direction < 0);
        
        // Enhanced chase behavior for different enemy types
        if (this.enemyType === 'rakshasa' && this.canShapeshift) {
            // Rakshasas can phase through obstacles briefly
            if (Math.random() < 0.01) {
                this.body.enable = false;
                this.setAlpha(0.5);
                this.scene.time.delayedCall(1000, () => {
                    this.body.enable = true;
                    this.setAlpha(1);
                });
            }
        }
        
        if (this.enemyType === 'kali-demon' && this.isDemoniac) {
            // Demons move faster and can teleport
            this.speed = 140 + Math.sin(this.scene.time.now * 0.005) * 20;
            
            if (Math.random() < 0.005) {
                this.teleportToPlayer(player);
            }
        }
    }
    
    patrol() {
        // Basic patrol behavior
        const distanceFromStart = Math.abs(this.x - this.startX);
        
        if (distanceFromStart >= this.patrolDistance) {
            this.patrolDirection *= -1;
        }
        
        this.setVelocityX(this.speed * 0.5 * this.patrolDirection);
        this.setFlipX(this.patrolDirection < 0);
        
        // Random direction changes for corrupted enemies
        if (this.corruptionLevel > 0.5 && Math.random() < 0.01) {
            this.patrolDirection *= -1;
        }
    }
    
    updateSpecialAbilities() {
        // Special abilities that trigger over time
        
        if (this.enemyType === 'corrupted-brahmin') {
            // Randomly cast protective spells
            if (Math.random() < 0.002) {
                this.castProtectiveSpell();
            }
        }
        
        if (this.enemyType === 'kali-demon' && this.canCorrupt) {
            // Demons emit corruption aura
            if (Math.random() < 0.001) {
                this.emitCorruptionAura();
            }
        }
        
        if (this.yugaType === 'kali' && Math.random() < 0.0005) {
            // In Kali Yuga, enemies can spawn corruption
            this.spawnCorruption();
        }
    }
    
    updateCorruptionEffects() {
        // Visual corruption effects
        if (this.corruptionLevel > 0.5) {
            // Dark particles
            if (Math.random() < 0.02) {
                const particle = this.scene.add.circle(
                    this.x + Phaser.Math.Between(-10, 10),
                    this.y + Phaser.Math.Between(-10, 10),
                    2,
                    0x4a0080
                );
                
                this.scene.tweens.add({
                    targets: particle,
                    y: particle.y - 20,
                    alpha: 0,
                    duration: 1000,
                    onComplete: () => particle.destroy()
                });
            }
        }
        
        // Pulsing effect for highly corrupted enemies
        if (this.corruptionLevel > 0.7) {
            this.alpha = 0.8 + Math.sin(this.scene.time.now * 0.01) * 0.2;
        }
    }
    
    updateAnimations() {
        const moving = Math.abs(this.body.velocity.x) > 10;
        
        if (moving) {
            this.anims.play(`${this.enemyType}-walk`, true);
        } else {
            this.anims.play(`${this.enemyType}-idle`, true);
        }
    }
    
    takeDamage(damage) {
        this.health -= damage;
        
        // Visual damage feedback
        this.setTint(0xff0000);
        this.scene.time.delayedCall(200, () => {
            this.updateVisualAppearance();
        });
        
        // Show damage number
        this.scene.add.text(this.x, this.y - 30, `-${damage}`, {
            fontSize: '14px',
            color: '#ffff00'
        });
        
        if (this.health <= 0) {
            this.defeat();
        } else {
            // Knockback effect
            const knockbackX = this.scene.player.x > this.x ? -50 : 50;
            this.setVelocity(knockbackX, -50);
        }
    }
    
    defeat() {
        this.isDefeated = true;
        this.setVelocity(0, 0);
        
        // Different defeat effects based on enemy type
        if (this.canBeRedeemed) {
            this.redeemEnemy();
        } else {
            this.destroyEnemy();
        }
        
        // Award karma and experience
        this.awardRewards();
    }
    
    redeemEnemy() {
        // Some enemies can be redeemed rather than destroyed
        this.scene.add.text(this.x, this.y - 40, 'Redeemed', {
            fontSize: '12px',
            color: '#00ff00'
        });
        
        // Transform into light particles
        for (let i = 0; i < 10; i++) {
            const particle = this.scene.add.circle(
                this.x + Phaser.Math.Between(-20, 20),
                this.y + Phaser.Math.Between(-20, 20),
                3,
                0xffd700
            );
            
            this.scene.tweens.add({
                targets: particle,
                y: particle.y - 50,
                alpha: 0,
                duration: 1500,
                onComplete: () => particle.destroy()
            });
        }
        
        // Bonus karma for redemption
        gameState.karmaPoints += 15;
        
        // Remove enemy
        this.scene.time.delayedCall(500, () => {
            this.destroy();
        });
    }
    
    destroyEnemy() {
        // Standard enemy destruction
        this.scene.add.text(this.x, this.y - 40, 'Defeated', {
            fontSize: '12px',
            color: '#ff0000'
        });
        
        // Dark particles for corrupted enemies
        const particleColor = this.corruptionLevel > 0.5 ? 0x4a0080 : 0x888888;
        
        for (let i = 0; i < 8; i++) {
            const particle = this.scene.add.circle(
                this.x + Phaser.Math.Between(-15, 15),
                this.y + Phaser.Math.Between(-15, 15),
                2,
                particleColor
            );
            
            this.scene.tweens.add({
                targets: particle,
                scaleX: 0,
                scaleY: 0,
                alpha: 0,
                duration: 800,
                onComplete: () => particle.destroy()
            });
        }
        
        // Remove enemy
        this.scene.time.delayedCall(300, () => {
            this.destroy();
        });
    }
    
    awardRewards() {
        // Base karma reward
        let karmaReward = 5;
        
        // Bonus karma based on how the enemy was defeated
        if (this.canBeRedeemed) {
            karmaReward += 10; // Redemption bonus
        }
        
        // Bonus for defeating more powerful enemies
        karmaReward += Math.floor(this.corruptionLevel * 10);
        
        gameState.karmaPoints += karmaReward;
        
        // Chance to drop chakra orb
        if (Math.random() < 0.3) {
            this.dropChakraOrb();
        }
        
        // Update UI
        this.scene.updateKarmaUI();
    }
    
    dropChakraOrb() {
        const chakraTypes = Object.keys(gameState.chakras);
        const randomChakra = chakraTypes[Math.floor(Math.random() * chakraTypes.length)];
        
        const orb = this.scene.physics.add.sprite(this.x, this.y - 20, 'chakra-orb');
        orb.setData('chakraType', randomChakra);
        orb.setVelocity(
            Phaser.Math.Between(-50, 50),
            Phaser.Math.Between(-100, -150)
        );
        orb.setBounce(0.7);
        
        // Add to chakra orbs group for collection
        this.scene.chakraOrbs.add(orb);
    }
    
    // Special Ability Methods
    teleportToPlayer(player) {
        // Demon teleportation ability
        const offsetX = Phaser.Math.Between(-100, 100);
        const offsetY = Phaser.Math.Between(-50, -100);
        
        // Visual teleport effect
        this.createTeleportEffect();
        
        this.setPosition(player.x + offsetX, player.y + offsetY);
        
        this.createTeleportEffect();
    }
    
    castProtectiveSpell() {
        // Corrupted brahmin protective spell
        this.health = Math.min(this.maxHealth, this.health + 5);
        
        // Visual spell effect
        const spellEffect = this.scene.add.circle(this.x, this.y, 30, 0x9400d3, 0.5);
        this.scene.tweens.add({
            targets: spellEffect,
            scaleX: 2,
            scaleY: 2,
            alpha: 0,
            duration: 1000,
            onComplete: () => spellEffect.destroy()
        });
    }
    
    emitCorruptionAura() {
        // Demon corruption aura
        const aura = this.scene.add.circle(this.x, this.y, 50, 0x000000, 0.3);
        
        this.scene.tweens.add({
            targets: aura,
            scaleX: 3,
            scaleY: 3,
            alpha: 0,
            duration: 2000,
            onComplete: () => aura.destroy()
        });
        
        // Damage player if in range
        if (Phaser.Math.Distance.Between(this.x, this.y, this.scene.player.x, this.scene.player.y) < 150) {
            if (this.scene.player.spiritualEnergy !== undefined) {
                this.scene.player.spiritualEnergy = Math.max(0, this.scene.player.spiritualEnergy - 5);
            }
        }
    }
    
    spawnCorruption() {
        // Spawn corruption effect in Kali Yuga
        const corruption = this.scene.add.circle(
            this.x + Phaser.Math.Between(-100, 100),
            this.y + Phaser.Math.Between(-50, 50),
            5,
            0x4a0080
        );
        
        this.scene.tweens.add({
            targets: corruption,
            scaleX: 2,
            scaleY: 2,
            alpha: 0,
            duration: 3000,
            onComplete: () => corruption.destroy()
        });
    }
    
    applyBleedingEffect(player) {
        // Bleeding effect from rakshasa claws
        const bleedDuration = 3000;
        const bleedDamage = 2;
        
        const bleedEvent = this.scene.time.addEvent({
            delay: 500,
            callback: () => {
                if (player.takeDamage) {
                    player.takeDamage(bleedDamage);
                    
                    // Visual bleeding effect
                    const bloodParticle = this.scene.add.circle(
                        player.x + Phaser.Math.Between(-10, 10),
                        player.y + Phaser.Math.Between(-10, 10),
                        2,
                        0xdc143c
                    );
                    
                    this.scene.tweens.add({
                        targets: bloodParticle,
                        y: bloodParticle.y + 20,
                        alpha: 0,
                        duration: 1000,
                        onComplete: () => bloodParticle.destroy()
                    });
                }
            },
            repeat: 5
        });
    }
    
    applyCorruptionEffect(player) {
        // Temporary corruption effect
        const originalSpeed = player.speed;
        player.speed *= 0.7; // Reduce speed
        
        // Visual corruption effect on player
        player.setTint(0x4a0080);
        
        this.scene.time.delayedCall(2000, () => {
            player.speed = originalSpeed;
            player.clearTint();
        });
    }
    
    createAttackEffect() {
        const effectColor = this.corruptionLevel > 0.5 ? 0x8b0000 : 0xff6b6b;
        const effect = this.scene.add.circle(this.x, this.y, 15, effectColor);
        
        this.scene.tweens.add({
            targets: effect,
            scaleX: 2,
            scaleY: 2,
            alpha: 0,
            duration: 300,
            onComplete: () => effect.destroy()
        });
    }
    
    createTeleportEffect() {
        // Teleportation visual effect
        for (let i = 0; i < 8; i++) {
            const particle = this.scene.add.circle(
                this.x + Phaser.Math.Between(-20, 20),
                this.y + Phaser.Math.Between(-20, 20),
                3,
                0x9400d3
            );
            
            this.scene.tweens.add({
                targets: particle,
                scaleX: 0,
                scaleY: 0,
                alpha: 0,
                duration: 500,
                onComplete: () => particle.destroy()
            });
        }
    }
}

// Boss Enemy Class for final battle
class Boss extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y) {
        super(scene, x, y, 'enemy');
        
        this.scene = scene;
        this.health = 200;
        this.maxHealth = 200;
        this.attackPower = 25;
        this.speed = 80;
        this.isDefeated = false;
        
        // Boss phases
        this.currentPhase = 1;
        this.maxPhases = 3;
        
        // Attack patterns
        this.lastAttackTime = 0;
        this.attackCooldown = 2000;
        this.specialAttackCooldown = 5000;
        this.lastSpecialAttack = 0;
        
        // Visual setup
        this.setScale(2);
        this.setTint(0x000000);
        
        // Physics
        this.setCollideWorldBounds(true);
        this.setBounce(0.1);
        
        // Create boss-specific animations
        this.createBossAnimations();
        
        // Boss introduction
        this.playIntroSequence();
    }
    
    createBossAnimations() {
        if (!this.scene.anims.exists('boss-idle')) {
            this.scene.anims.create({
                key: 'boss-idle',
                frames: [{ key: 'enemy', frame: 0 }],
                frameRate: 3,
                repeat: -1
            });
        }
        
        if (!this.scene.anims.exists('boss-attack')) {
            this.scene.anims.create({
                key: 'boss-attack',
                frames: [{ key: 'enemy', frame: 0 }],
                frameRate: 12,
                repeat: 0
            });
        }
        
        if (!this.scene.anims.exists('boss-special')) {
            this.scene.anims.create({
                key: 'boss-special',
                frames: [{ key: 'enemy', frame: 0 }],
                frameRate: 15,
                repeat: 0
            });
        }
    }
    
    playIntroSequence() {
        // Boss entrance animation
        this.y -= 100;
        this.setAlpha(0);
        
        this.scene.tweens.add({
            targets: this,
            y: this.y + 100,
            alpha: 1,
            duration: 2000,
            ease: 'Power2'
        });
        
        // Screen shake effect
        this.scene.cameras.main.shake(1000, 0.02);
    }
    
    update() {
        if (this.isDefeated) return;
        
        const player = this.scene.player;
        if (!player) return;
        
        // Update phase based on health
        this.updatePhase();
        
        const distanceToPlayer = Phaser.Math.Distance.Between(this.x, this.y, player.x, player.y);
        
        // Boss AI based on current phase
        if (this.scene.time.now - this.lastSpecialAttack >= this.specialAttackCooldown) {
            this.performSpecialAttack();
        } else if (distanceToPlayer <= 80 && this.canAttack()) {
            this.performAttack();
        } else {
            this.moveTowardsPlayer(player);
        }
        
        // Update animations
        this.updateBossAnimations();
    }
    
    updatePhase() {
        const healthPercentage = this.health / this.maxHealth;
        let newPhase = this.currentPhase;
        
        if (healthPercentage <= 0.33) {
            newPhase = 3;
        } else if (healthPercentage <= 0.66) {
            newPhase = 2;
        } else {
            newPhase = 1;
        }
        
        if (newPhase !== this.currentPhase) {
            this.currentPhase = newPhase;
            this.onPhaseChange();
        }
    }
    
    onPhaseChange() {
        // Phase transition effects
        this.scene.cameras.main.shake(500, 0.03);
        
        // Visual transformation
        const phaseColors = [0x8b0000, 0x000000, 0x4b0082];
        this.setTint(phaseColors[this.currentPhase - 1]);
        
        // Scale increase per phase
        this.setScale(1.8 + (this.currentPhase * 0.2));
        
        // Show phase message
        this.scene.showMessage(`राक्षस राज Phase ${this.currentPhase}!\nThe demon king grows more powerful!`);
        
        // Heal slightly on phase change
        this.health = Math.min(this.maxHealth, this.health + 20);
        
        // Reset cooldowns
        this.specialAttackCooldown = Math.max(3000, 5000 - (this.currentPhase * 1000));
    }
    
    canAttack() {
        return this.scene.time.now - this.lastAttackTime >= this.attackCooldown;
    }
    
    performAttack() {
        this.lastAttackTime = this.scene.time.now;
        
        // Different attacks based on phase
        switch (this.currentPhase) {
            case 1:
                this.performClawSlash();
                break;
            case 2:
                this.performDarkBlast();
                break;
            case 3:
                this.performCorruptionWave();
                break;
        }
    }
    
    performSpecialAttack() {
        this.lastSpecialAttack = this.scene.time.now;
        
        switch (this.currentPhase) {
            case 1:
                this.summonMinions();
                break;
            case 2:
                this.performTeleportStrike();
                break;
            case 3:
                this.performApocalypticRain();
                break;
        }
    }
    
    performClawSlash() {
        // Phase 1: Basic claw attack
        if (this.scene.player.takeDamage) {
            this.scene.player.takeDamage(this.attackPower);
        }
        
        // Visual effect
        this.createClawEffect();
    }
    
    performDarkBlast() {
        // Phase 2: Dark energy blast
        const player = this.scene.player;
        const angle = Phaser.Math.Angle.Between(this.x, this.y, player.x, player.y);
        
        for (let i = 0; i < 3; i++) {
            const blast = this.scene.physics.add.sprite(this.x, this.y, 'chakra-orb');
            blast.setTint(0x000000);
            blast.setScale(1.5);
            
            const spreadAngle = angle + (i - 1) * 0.3;
            blast.setVelocity(
                Math.cos(spreadAngle) * 200,
                Math.sin(spreadAngle) * 200
            );
            
            // Damage on contact
            this.scene.physics.add.overlap(blast, player, () => {
                if (player.takeDamage) {
                    player.takeDamage(this.attackPower * 0.8);
                }
                blast.destroy();
            });
            
            // Auto-destroy after time
            this.scene.time.delayedCall(3000, () => {
                if (blast.active) blast.destroy();
            });
        }
    }
    
    performCorruptionWave() {
        // Phase 3: Area corruption attack
        const wave = this.scene.add.circle(this.x, this.y, 50, 0x4b0082, 0.5);
        
        this.scene.tweens.add({
            targets: wave,
            scaleX: 8,
            scaleY: 8,
            alpha: 0,
            duration: 2000,
            onComplete: () => wave.destroy()
        });
        
        // Damage player if in range
        this.scene.time.delayedCall(1000, () => {
            const distanceToPlayer = Phaser.Math.Distance.Between(
                this.x, this.y, 
                this.scene.player.x, this.scene.player.y
            );
            
            if (distanceToPlayer <= 200) {
                if (this.scene.player.takeDamage) {
                    this.scene.player.takeDamage(this.attackPower * 1.5);
                }
                
                // Reduce spiritual energy
                if (this.scene.player.spiritualEnergy !== undefined) {
                    this.scene.player.spiritualEnergy = Math.max(0, this.scene.player.spiritualEnergy - 30);
                }
            }
        });
    }
    
    summonMinions() {
        // Phase 1 special: Summon corrupted minions
        for (let i = 0; i < 2; i++) {
            const minionX = this.x + (i === 0 ? -100 : 100);
            const minion = new Enemy(this.scene, minionX, this.y, 'kali');
            minion.health = 15; // Weaker minions
            minion.setScale(0.8);
            this.scene.enemies.add(minion);
        }
        
        this.scene.showMessage('The demon king summons corrupted minions!');
    }
    
    performTeleportStrike() {
        // Phase 2 special: Teleport behind player and strike
        const player = this.scene.player;
        
        // Teleport effect
        this.createTeleportEffect();
        
        // Teleport behind player
        const offsetX = player.facingRight ? -80 : 80;
        this.setPosition(player.x + offsetX, player.y);
        
        this.createTeleportEffect();
        
        // Delayed powerful strike
        this.scene.time.delayedCall(500, () => {
            if (Phaser.Math.Distance.Between(this.x, this.y, player.x, player.y) < 100) {
                if (player.takeDamage) {
                    player.takeDamage(this.attackPower * 2);
                }
            }
        });
    }
    
    performApocalypticRain() {
        // Phase 3 special: Rain of dark energy
        for (let i = 0; i < 8; i++) {
            this.scene.time.delayedCall(i * 300, () => {
                const x = Phaser.Math.Between(100, 924);
                const meteor = this.scene.physics.add.sprite(x, 0, 'chakra-orb');
                meteor.setTint(0x000000);
                meteor.setScale(2);
                meteor.setVelocity(0, 300);
                
                // Damage on ground impact
                this.scene.physics.add.collider(meteor, this.scene.platforms, () => {
                    // Explosion effect
                    const explosion = this.scene.add.circle(meteor.x, meteor.y, 30, 0xff4500, 0.8);
                    this.scene.tweens.add({
                        targets: explosion,
                        scaleX: 3,
                        scaleY: 3,
                        alpha: 0,
                        duration: 500,
                        onComplete: () => explosion.destroy()
                    });
                    
                    // Damage player if nearby
                    const distanceToPlayer = Phaser.Math.Distance.Between(
                        meteor.x, meteor.y,
                        this.scene.player.x, this.scene.player.y
                    );
                    
                    if (distanceToPlayer <= 80) {
                        if (this.scene.player.takeDamage) {
                            this.scene.player.takeDamage(this.attackPower);
                        }
                    }
                    
                    meteor.destroy();
                });
            });
        }
        
        this.scene.showMessage('Apocalyptic rain falls from the dark heavens!');
    }
    
    moveTowardsPlayer(player) {
        const direction = player.x > this.x ? 1 : -1;
        this.setVelocityX(this.speed * direction);
        this.setFlipX(direction < 0);
        
        // Phase-based movement modifications
        if (this.currentPhase >= 2) {
            // Faster movement in later phases
            this.speed = 100 + (this.currentPhase * 20);
        }
        
        if (this.currentPhase === 3) {
            // Erratic movement in final phase
            if (Math.random() < 0.05) {
                this.setVelocityY(-100);
            }
        }
    }
    
    takeDamage(damage) {
        this.health -= damage;
        
        // Visual feedback
        this.setTint(0xff0000);
        this.scene.time.delayedCall(200, () => {
            const phaseColors = [0x8b0000, 0x000000, 0x4b0082];
            this.setTint(phaseColors[this.currentPhase - 1]);
        });
        
        // Show damage
        this.scene.add.text(this.x, this.y - 50, `-${damage}`, {
            fontSize: '18px',
            color: '#ffff00'
        });
        
        // Screen shake on boss damage
        this.scene.cameras.main.shake(200, 0.01);
        
        if (this.health <= 0) {
            this.defeat();
        }
    }
    
    defeat() {
        this.isDefeated = true;
        this.setVelocity(0, 0);
        
        // Victory sequence
        this.scene.cameras.main.shake(2000, 0.03);
        
        // Explosion effects
        for (let i = 0; i < 20; i++) {
            this.scene.time.delayedCall(i * 100, () => {
                const explosion = this.scene.add.circle(
                    this.x + Phaser.Math.Between(-50, 50),
                    this.y + Phaser.Math.Between(-50, 50),
                    Phaser.Math.Between(10, 30),
                    0xffd700
                );
                
                this.scene.tweens.add({
                    targets: explosion,
                    scaleX: 3,
                    scaleY: 3,
                    alpha: 0,
                    duration: 1000,
                    onComplete: () => explosion.destroy()
                });
            });
        }
        
        // Victory message and rewards
        this.scene.time.delayedCall(2000, () => {
            this.showVictorySequence();
        });
        
        // Remove boss
        this.scene.time.delayedCall(3000, () => {
            this.destroy();
        });
    }
    
    showVictorySequence() {
        // Massive karma reward
        gameState.karmaPoints += 500;
        
        // Unlock all remaining chakras
        Object.keys(gameState.chakras).forEach(chakra => {
            gameState.chakras[chakra] = 100;
        });
        
        // Victory message
        this.scene.showMessage('Victory! The Demon King is defeated!\nDharma is restored to the world!\n+500 Karma Points\nAll Chakras Awakened!');
        
        // Update UI
        this.scene.updateKarmaUI();
        this.scene.updateChakraUI();
        
        // Determine ending based on karma
        this.scene.time.delayedCall(5000, () => {
            this.showEnding();
        });
    }
    
    showEnding() {
        let endingMessage = '';
        
        if (gameState.karmaPoints >= 1000) {
            endingMessage = 'मोक्ष MOKSHA ACHIEVED!\nYou have transcended the cycle of birth and death.\nThe eternal dharma flows through you.\n\nPERFECT ENDING';
        } else if (gameState.karmaPoints >= 500) {
            endingMessage = 'स्वर्ग SWARGA ATTAINED!\nYou ascend to the heavenly realms.\nYour dharma shines as a beacon for others.\n\nGOOD ENDING';
        } else if (gameState.karmaPoints >= 200) {
            endingMessage = 'पुनर्जन्म REINCARNATION\nYou will be reborn in a higher form.\nContinue your dharmic journey.\n\nNEUTRAL ENDING';
        } else {
            endingMessage = 'संसार SAMSARA CONTINUES\nThe wheel of karma turns.\nSeek wisdom in your next life.\n\nBAD ENDING';
        }
        
        this.scene.showMessage(endingMessage);
        
        // Return to menu after showing ending
        this.scene.time.delayedCall(8000, () => {
            this.scene.scene.start('MenuScene');
        });
    }
    
    updateBossAnimations() {
        if (this.scene.time.now - this.lastAttackTime < 1000) {
            this.anims.play('boss-attack', true);
        } else if (this.scene.time.now - this.lastSpecialAttack < 2000) {
            this.anims.play('boss-special', true);
        } else {
            this.anims.play('boss-idle', true);
        }
    }
    
    // Visual Effect Methods
    createClawEffect() {
        const clawMarks = [];
        for (let i = 0; i < 3; i++) {
            const mark = this.scene.add.rectangle(
                this.x + (i * 10) - 10,
                this.y + (i * 5) - 10,
                3,
                20,
                0xff0000
            );
            mark.setRotation(0.3);
            clawMarks.push(mark);
        }
        
        this.scene.time.delayedCall(500, () => {
            clawMarks.forEach(mark => mark.destroy());
        });
    }
    
    createTeleportEffect() {
        for (let i = 0; i < 12; i++) {
            const particle = this.scene.add.circle(
                this.x + Phaser.Math.Between(-30, 30),
                this.y + Phaser.Math.Between(-30, 30),
                4,
                0x4b0082
            );
            
            this.scene.tweens.add({
                targets: particle,
                scaleX: 0,
                scaleY: 0,
                alpha: 0,
                duration: 800,
                onComplete: () => particle.destroy()
            });
        }
    }
}