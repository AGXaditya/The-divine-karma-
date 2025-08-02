// Player Class with Chakra System and Hindu-inspired Abilities
class Player extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y) {
        super(scene, x, y, 'player');
        
        // Player properties
        this.scene = scene;
        this.speed = 200;
        this.jumpPower = 400;
        this.isGrounded = false;
        this.facingRight = true;
        
        // Chakra abilities
        this.chakraAbilities = {
            muladhara: false,    // Root - Enhanced stability and health
            svadhisthana: false, // Sacral - Enhanced movement and creativity
            manipura: false,     // Solar Plexus - Enhanced strength and fire attacks
            anahata: false,      // Heart - Healing and compassion abilities
            vishuddha: false,    // Throat - Sound/mantra-based attacks
            ajna: false,         // Third Eye - Enhanced perception and wisdom
            sahasrara: false     // Crown - Divine connection and ultimate abilities
        };
        
        // Combat properties
        this.attackPower = 10;
        this.isAttacking = false;
        this.canAttack = true;
        this.attackCooldown = 500;
        
        // Spiritual energy
        this.spiritualEnergy = 100;
        this.maxSpiritualEnergy = 100;
        
        // Special abilities
        this.canDoubleJump = false;
        this.hasUsedDoubleJump = false;
        this.divineShield = false;
        this.divineShieldTimer = 0;
        
        // Animation states
        this.isMoving = false;
        this.isJumping = false;
        this.isMeditating = false;
        
        // Vedic weapons
        this.equippedWeapon = null;
        this.projectiles = scene.physics.add.group();
        
        // Setup physics
        this.setCollideWorldBounds(true);
        this.setBounce(0.1);
        this.setDragX(800);
        
        // Setup animations
        this.createAnimations();
        
        // Initialize with basic abilities based on unlocked chakras
        this.updateChakraAbilities();
    }
    
    createAnimations() {
        // Create basic animations (using color changes for now since we have placeholder sprites)
        if (!this.scene.anims.exists('player-idle')) {
            this.scene.anims.create({
                key: 'player-idle',
                frames: [{ key: 'player', frame: 0 }],
                frameRate: 1,
                repeat: -1
            });
        }
        
        if (!this.scene.anims.exists('player-walk')) {
            this.scene.anims.create({
                key: 'player-walk',
                frames: [{ key: 'player', frame: 0 }],
                frameRate: 8,
                repeat: -1
            });
        }
        
        if (!this.scene.anims.exists('player-jump')) {
            this.scene.anims.create({
                key: 'player-jump',
                frames: [{ key: 'player', frame: 0 }],
                frameRate: 1
            });
        }
        
        if (!this.scene.anims.exists('player-attack')) {
            this.scene.anims.create({
                key: 'player-attack',
                frames: [{ key: 'player', frame: 0 }],
                frameRate: 10,
                repeat: 0
            });
        }
        
        if (!this.scene.anims.exists('player-meditate')) {
            this.scene.anims.create({
                key: 'player-meditate',
                frames: [{ key: 'player', frame: 0 }],
                frameRate: 2,
                repeat: -1
            });
        }
    }
    
    update(cursors, keys) {
        // Update grounded state
        this.isGrounded = this.body.touching.down;
        
        // Reset double jump when grounded
        if (this.isGrounded) {
            this.hasUsedDoubleJump = false;
        }
        
        // Handle input
        this.handleMovement(cursors, keys);
        this.handleAttack(keys);
        this.handleSpecialAbilities(keys);
        this.handleMeditation(keys);
        
        // Update abilities based on chakras
        this.updateChakraAbilities();
        
        // Update visual effects
        this.updateVisualEffects();
        
        // Regenerate spiritual energy
        this.regenerateSpiritualEnergy();
        
        // Update divine shield
        this.updateDivineShield();
        
        // Update animations
        this.updateAnimations();
    }
    
    handleMovement(cursors, keys) {
        // Horizontal movement
        if (cursors.left.isDown || keys.A.isDown) {
            this.setVelocityX(-this.speed);
            this.facingRight = false;
            this.isMoving = true;
            this.setFlipX(true);
        } else if (cursors.right.isDown || keys.D.isDown) {
            this.setVelocityX(this.speed);
            this.facingRight = true;
            this.isMoving = true;
            this.setFlipX(false);
        } else {
            this.setVelocityX(0);
            this.isMoving = false;
        }
        
        // Jumping
        if ((cursors.up.isDown || keys.W.isDown || keys.SPACE.isDown) && this.canJump()) {
            this.jump();
        }
        
        // Enhanced movement with Svadhisthana chakra
        if (this.chakraAbilities.svadhisthana) {
            this.speed = 250; // Increased speed
            
            // Dash ability
            if (Phaser.Input.Keyboard.JustDown(keys.SPACE) && !this.isGrounded) {
                this.performDash();
            }
        }
    }
    
    canJump() {
        if (this.isGrounded) {
            return true;
        }
        
        // Double jump with Svadhisthana chakra
        if (this.chakraAbilities.svadhisthana && !this.hasUsedDoubleJump) {
            return true;
        }
        
        return false;
    }
    
    jump() {
        if (this.isGrounded) {
            this.setVelocityY(-this.jumpPower);
            this.isJumping = true;
            
            // Enhanced jump with Muladhara chakra
            if (this.chakraAbilities.muladhara) {
                this.setVelocityY(-this.jumpPower * 1.2);
            }
        } else if (this.chakraAbilities.svadhisthana && !this.hasUsedDoubleJump) {
            // Double jump
            this.setVelocityY(-this.jumpPower * 0.8);
            this.hasUsedDoubleJump = true;
            
            // Visual effect for double jump
            this.createJumpEffect();
        }
    }
    
    performDash() {
        if (this.spiritualEnergy >= 20) {
            const dashPower = 300;
            const direction = this.facingRight ? 1 : -1;
            this.setVelocityX(dashPower * direction);
            this.spiritualEnergy -= 20;
            
            // Brief invincibility during dash
            this.setTint(0x00ffff);
            this.scene.time.delayedCall(200, () => {
                this.clearTint();
            });
        }
    }
    
    handleAttack(keys) {
        if ((Phaser.Input.Keyboard.JustDown(keys.SPACE) && this.isGrounded) || 
            this.scene.input.activePointer.isDown) {
            
            if (this.canAttack && !this.isAttacking) {
                this.performAttack();
            }
        }
    }
    
    performAttack() {
        this.isAttacking = true;
        this.canAttack = false;
        
        // Basic attack
        const attackRange = 50;
        const attackX = this.facingRight ? this.x + attackRange : this.x - attackRange;
        
        // Create attack hitbox
        const attackHitbox = this.scene.physics.add.sprite(attackX, this.y, null);
        attackHitbox.setSize(40, 40);
        attackHitbox.setVisible(false);
        
        // Check for enemy hits
        this.scene.physics.add.overlap(attackHitbox, this.scene.enemies, (hitbox, enemy) => {
            this.hitEnemy(enemy);
        });
        
        // Enhanced attacks based on chakras
        if (this.chakraAbilities.manipura) {
            this.performFireAttack();
        }
        
        if (this.chakraAbilities.vishuddha) {
            this.performSoundAttack();
        }
        
        if (this.chakraAbilities.ajna) {
            this.performEnergyBlast();
        }
        
        // Cleanup attack hitbox
        this.scene.time.delayedCall(100, () => {
            attackHitbox.destroy();
        });
        
        // Attack cooldown
        this.scene.time.delayedCall(this.attackCooldown, () => {
            this.isAttacking = false;
            this.canAttack = true;
        });
        
        // Visual effect
        this.createAttackEffect();
    }
    
    performFireAttack() {
        if (this.spiritualEnergy >= 30) {
            // Create fire projectile
            const fireProjectile = this.scene.physics.add.sprite(this.x, this.y, 'chakra-orb');
            fireProjectile.setTint(0xff4500);
            fireProjectile.setScale(1.5);
            
            const direction = this.facingRight ? 1 : -1;
            fireProjectile.setVelocity(300 * direction, -50);
            fireProjectile.setData('damage', this.attackPower * 1.5);
            fireProjectile.setData('type', 'fire');
            
            this.projectiles.add(fireProjectile);
            this.spiritualEnergy -= 30;
            
            // Destroy after time
            this.scene.time.delayedCall(2000, () => {
                if (fireProjectile.active) {
                    fireProjectile.destroy();
                }
            });
        }
    }
    
    performSoundAttack() {
        if (this.spiritualEnergy >= 25) {
            // Create sound wave
            const soundWave = this.scene.physics.add.sprite(this.x, this.y, 'chakra-orb');
            soundWave.setTint(0x87ceeb);
            soundWave.setScale(2);
            soundWave.setAlpha(0.7);
            
            // Expand sound wave
            this.scene.tweens.add({
                targets: soundWave,
                scaleX: 5,
                scaleY: 5,
                alpha: 0,
                duration: 1000,
                onComplete: () => {
                    soundWave.destroy();
                }
            });
            
            // Damage all nearby enemies
            this.scene.physics.add.overlap(soundWave, this.scene.enemies, (wave, enemy) => {
                this.hitEnemy(enemy, this.attackPower * 0.8);
            });
            
            this.spiritualEnergy -= 25;
        }
    }
    
    performEnergyBlast() {
        if (this.spiritualEnergy >= 40) {
            // Create multiple energy projectiles
            for (let i = -1; i <= 1; i++) {
                const energyBlast = this.scene.physics.add.sprite(this.x, this.y, 'chakra-orb');
                energyBlast.setTint(0x9400d3);
                energyBlast.setScale(1.2);
                
                const direction = this.facingRight ? 1 : -1;
                energyBlast.setVelocity(250 * direction, -100 * i);
                energyBlast.setData('damage', this.attackPower * 1.2);
                energyBlast.setData('type', 'energy');
                
                this.projectiles.add(energyBlast);
                
                // Destroy after time
                this.scene.time.delayedCall(3000, () => {
                    if (energyBlast.active) {
                        energyBlast.destroy();
                    }
                });
            }
            
            this.spiritualEnergy -= 40;
        }
    }
    
    handleSpecialAbilities(keys) {
        // Healing with Anahata chakra
        if (Phaser.Input.Keyboard.JustDown(keys.H) && this.chakraAbilities.anahata) {
            this.performHealing();
        }
        
        // Divine shield with Sahasrara chakra
        if (Phaser.Input.Keyboard.JustDown(keys.S) && this.chakraAbilities.sahasrara) {
            this.activateDivineShield();
        }
        
        // Chakra meditation to restore energy
        if (keys.M.isDown) {
            this.enterMeditation();
        } else {
            this.exitMeditation();
        }
    }
    
    performHealing() {
        if (this.spiritualEnergy >= 50 && gameState.playerStats.health < gameState.playerStats.maxHealth) {
            const healAmount = 30;
            gameState.playerStats.health = Math.min(
                gameState.playerStats.maxHealth,
                gameState.playerStats.health + healAmount
            );
            
            this.spiritualEnergy -= 50;
            
            // Visual healing effect
            this.createHealingEffect();
            
            // Update UI
            this.scene.updateHealthUI();
        }
    }
    
    activateDivineShield() {
        if (this.spiritualEnergy >= 60 && !this.divineShield) {
            this.divineShield = true;
            this.divineShieldTimer = 5000; // 5 seconds
            this.spiritualEnergy -= 60;
            
            // Visual shield effect
            this.setTint(0xffd700);
            this.createShieldEffect();
        }
    }
    
    handleMeditation(keys) {
        if (keys.M.isDown && this.isGrounded) {
            this.enterMeditation();
        } else {
            this.exitMeditation();
        }
    }
    
    enterMeditation() {
        if (!this.isMeditating && this.isGrounded) {
            this.isMeditating = true;
            this.setVelocity(0, 0);
            
            // Meditation restores spiritual energy faster
            this.scene.time.addEvent({
                delay: 100,
                callback: () => {
                    if (this.isMeditating) {
                        this.spiritualEnergy = Math.min(this.maxSpiritualEnergy, this.spiritualEnergy + 2);
                        
                        // Slowly restore health with Anahata chakra
                        if (this.chakraAbilities.anahata) {
                            gameState.playerStats.health = Math.min(
                                gameState.playerStats.maxHealth,
                                gameState.playerStats.health + 0.5
                            );
                        }
                    }
                },
                repeat: -1
            });
            
            // Visual meditation effect
            this.createMeditationEffect();
        }
    }
    
    exitMeditation() {
        if (this.isMeditating) {
            this.isMeditating = false;
        }
    }
    
    updateChakraAbilities() {
        // Update abilities based on chakra levels
        Object.keys(gameState.chakras).forEach(chakra => {
            this.chakraAbilities[chakra] = gameState.chakras[chakra] >= 100;
        });
        
        // Update stats based on activated chakras
        if (this.chakraAbilities.muladhara) {
            this.jumpPower = 450; // Enhanced jumping
        }
        
        if (this.chakraAbilities.manipura) {
            this.attackPower = 15; // Enhanced attack
        }
        
        if (this.chakraAbilities.ajna) {
            this.maxSpiritualEnergy = 150; // Enhanced spiritual energy
        }
    }
    
    updateVisualEffects() {
        // Update chakra aura based on activated chakras
        let auraColor = 0xffffff;
        
        if (this.chakraAbilities.sahasrara) {
            auraColor = 0x9400d3; // Purple for crown chakra
        } else if (this.chakraAbilities.ajna) {
            auraColor = 0x4b0082; // Indigo for third eye
        } else if (this.chakraAbilities.vishuddha) {
            auraColor = 0x4169e1; // Blue for throat chakra
        } else if (this.chakraAbilities.anahata) {
            auraColor = 0x32cd32; // Green for heart chakra
        } else if (this.chakraAbilities.manipura) {
            auraColor = 0xffd700; // Yellow for solar plexus
        } else if (this.chakraAbilities.svadhisthana) {
            auraColor = 0xff8c00; // Orange for sacral chakra
        } else if (this.chakraAbilities.muladhara) {
            auraColor = 0xdc143c; // Red for root chakra
        }
        
        // Apply subtle aura effect
        if (auraColor !== 0xffffff) {
            this.setTint(auraColor);
            this.alpha = 0.9 + Math.sin(this.scene.time.now * 0.01) * 0.1;
        }
    }
    
    regenerateSpiritualEnergy() {
        if (this.spiritualEnergy < this.maxSpiritualEnergy) {
            this.spiritualEnergy += 0.2; // Slow regeneration
            
            // Faster regeneration with higher chakras
            if (this.chakraAbilities.ajna) {
                this.spiritualEnergy += 0.3;
            }
            
            if (this.chakraAbilities.sahasrara) {
                this.spiritualEnergy += 0.5;
            }
        }
    }
    
    updateDivineShield() {
        if (this.divineShield) {
            this.divineShieldTimer -= this.scene.game.loop.delta;
            
            if (this.divineShieldTimer <= 0) {
                this.divineShield = false;
                this.clearTint();
            }
        }
    }
    
    updateAnimations() {
        if (this.isMeditating) {
            this.anims.play('player-meditate', true);
        } else if (this.isAttacking) {
            this.anims.play('player-attack', true);
        } else if (!this.isGrounded) {
            this.anims.play('player-jump', true);
        } else if (this.isMoving) {
            this.anims.play('player-walk', true);
        } else {
            this.anims.play('player-idle', true);
        }
    }
    
    hitEnemy(enemy, damage = this.attackPower) {
        if (enemy.takeDamage) {
            enemy.takeDamage(damage);
            
            // Award karma for defeating enemies peacefully vs violently
            const karmaGain = this.chakraAbilities.anahata ? 10 : 5;
            gameState.karmaPoints += karmaGain;
            
            // Show damage number
            this.scene.add.text(enemy.x, enemy.y - 30, `-${damage}`, {
                fontSize: '14px',
                color: '#ff0000'
            }).setAlpha(1);
        }
    }
    
    takeDamage(damage) {
        if (this.divineShield) {
            damage = Math.floor(damage * 0.2); // 80% damage reduction
        }
        
        gameState.playerStats.health -= damage;
        
        // Visual feedback
        this.setTint(0xff0000);
        this.scene.time.delayedCall(200, () => {
            this.clearTint();
        });
        
        // Knockback effect
        const knockbackPower = 100;
        this.body.setVelocity(
            this.facingRight ? -knockbackPower : knockbackPower,
            -knockbackPower
        );
        
        return gameState.playerStats.health <= 0;
    }
    
    // Visual Effect Methods
    createJumpEffect() {
        const effect = this.scene.add.circle(this.x, this.y + 20, 5, 0x87ceeb);
        this.scene.tweens.add({
            targets: effect,
            radius: 30,
            alpha: 0,
            duration: 300,
            onComplete: () => effect.destroy()
        });
    }
    
    createAttackEffect() {
        const effectX = this.facingRight ? this.x + 30 : this.x - 30;
        const effect = this.scene.add.circle(effectX, this.y, 10, 0xffd700);
        this.scene.tweens.add({
            targets: effect,
            radius: 40,
            alpha: 0,
            duration: 200,
            onComplete: () => effect.destroy()
        });
    }
    
    createHealingEffect() {
        for (let i = 0; i < 5; i++) {
            const healParticle = this.scene.add.circle(
                this.x + Phaser.Math.Between(-20, 20),
                this.y + Phaser.Math.Between(-20, 20),
                3,
                0x32cd32
            );
            
            this.scene.tweens.add({
                targets: healParticle,
                y: healParticle.y - 50,
                alpha: 0,
                duration: 1000,
                onComplete: () => healParticle.destroy()
            });
        }
    }
    
    createShieldEffect() {
        const shield = this.scene.add.circle(this.x, this.y, 40, 0xffd700, 0.3);
        shield.setStrokeStyle(3, 0xffd700);
        
        this.scene.tweens.add({
            targets: shield,
            scaleX: 1.2,
            scaleY: 1.2,
            duration: 1000,
            yoyo: true,
            repeat: -1
        });
        
        // Remove shield visual when divine shield ends
        this.scene.time.delayedCall(5000, () => {
            shield.destroy();
        });
    }
    
    createMeditationEffect() {
        // Create floating Om symbols around player
        for (let i = 0; i < 3; i++) {
            const angle = (i * 120) * Math.PI / 180;
            const radius = 40;
            const x = this.x + Math.cos(angle) * radius;
            const y = this.y + Math.sin(angle) * radius;
            
            const omSymbol = this.scene.add.text(x, y, 'ॐ', {
                fontSize: '16px',
                color: '#ffd700',
                alpha: 0.7
            }).setOrigin(0.5);
            
            // Rotate around player
            this.scene.tweens.add({
                targets: omSymbol,
                angle: 360,
                duration: 3000,
                repeat: -1,
                ease: 'Linear'
            });
        }
    }
}