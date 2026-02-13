// ─── Play Scene — Main Game Loop ─────────────────────────────────
import Phaser from 'phaser';
import { GAME_WIDTH, GAME_HEIGHT, HITSTOP_DURATION } from '../constants';
import { MILESTONES, MilestoneData } from '../levels/LevelData';
import { Player } from '../entities/Player';
import { Princess } from '../entities/Princess';
import { Boss } from '../entities/Boss';
import { getRandomDialogue } from '../utils/DialogueBank';
import { spawnHeartParticles } from '../utils/ParticleEffects';

export class PlayScene extends Phaser.Scene {
    private player!: Player;
    private princess!: Princess;
    private boss!: Boss;
    private platforms!: Phaser.Physics.Arcade.StaticGroup;
    private ladders!: Phaser.Physics.Arcade.StaticGroup;
    private milestone!: MilestoneData;
    private milestoneIndex: number = 0;
    private hearts: number = 3;
    private timerSeconds: number = 90;
    private timerEvent!: Phaser.Time.TimerEvent;
    private isGameOver: boolean = false;
    private isVictory: boolean = false;
    private invincible: boolean = false;
    private cameraOffsetX: number = 0;

    constructor() {
        super({ key: 'PlayScene' });
    }

    init(data: { milestoneIndex: number }): void {
        this.milestoneIndex = data.milestoneIndex ?? 0;
        this.milestone = MILESTONES[this.milestoneIndex];
        this.hearts = 3;
        this.timerSeconds = this.milestone.timerSeconds;
        this.isGameOver = false;
        this.isVictory = false;
        this.invincible = false;
    }

    create(): void {
        // Background
        this.cameras.main.setBackgroundColor(this.milestone.colors.bg);
        this.cameras.main.fadeIn(500);

        // Parallax background layers
        this.createParallax();

        // Platforms
        this.platforms = this.physics.add.staticGroup();
        this.milestone.platforms.forEach((p) => {
            const platform = this.add.rectangle(
                p.x + p.width / 2,
                p.y + p.height / 2,
                p.width,
                p.height,
                this.milestone.colors.platform
            );

            // Add accent stripe
            const stripe = this.add.rectangle(
                p.x + p.width / 2,
                p.y + 2,
                p.width,
                3,
                this.milestone.colors.accent,
                0.6
            );
            stripe.setDepth(1);

            this.physics.add.existing(platform, true);
            this.platforms.add(platform);
        });

        // Ladders
        this.ladders = this.physics.add.staticGroup();
        this.milestone.ladders.forEach((l) => {
            // Draw ladder rungs
            const segments = Math.floor(l.height / 12);
            for (let i = 0; i < segments; i++) {
                const rungY = l.y + i * 12;

                // Side rails
                const railL = this.add.rectangle(l.x - 6, rungY + 6, 2, 12, 0xaa8844);
                railL.setDepth(2);
                const railR = this.add.rectangle(l.x + 6, rungY + 6, 2, 12, 0xaa8844);
                railR.setDepth(2);

                // Rung
                if (i % 2 === 0) {
                    const rung = this.add.rectangle(l.x, rungY + 6, 12, 2, 0xccaa66);
                    rung.setDepth(2);
                }
            }

            // Invisible ladder hitbox
            const ladderZone = this.add.rectangle(
                l.x,
                l.y + l.height / 2,
                16,
                l.height,
                0x000000,
                0
            );
            this.physics.add.existing(ladderZone, true);
            this.ladders.add(ladderZone);
        });

        // Player
        this.player = new Player(
            this,
            this.milestone.playerStart.x,
            this.milestone.playerStart.y
        );
        this.physics.add.collider(
            this.player,
            this.platforms,
            undefined,
            () => {
                // Only skip collision if the player is explicitly climbing
                return !this.player.isClimbing;
            },
            this
        );

        // Ladder overlap
        this.physics.add.overlap(
            this.player,
            this.ladders,
            () => {
                this.player.onLadder = true;
            },
            undefined,
            this
        );

        // Princess
        this.princess = new Princess(
            this,
            this.milestone.princessPosition.x,
            this.milestone.princessPosition.y
        );
        this.physics.add.collider(this.princess, this.platforms);

        // Princess rescue overlap
        this.physics.add.overlap(
            this.player,
            this.princess,
            () => this.onRescuePrincess(),
            undefined,
            this
        );

        // Boss
        this.boss = new Boss(
            this,
            this.milestone.bossPosition.x,
            this.milestone.bossPosition.y,
            this.milestone.id,
            this.milestone.projectileColor
        );
        this.physics.add.collider(this.boss, this.platforms);

        // Projectile collisions
        this.physics.add.collider(this.boss.getProjectiles(), this.platforms);
        this.physics.add.overlap(
            this.player,
            this.boss.getProjectiles(),
            (_player, projectile) => {
                if (projectile.active) {
                    projectile.destroy();
                    this.onPlayerHit();
                }
            },
            undefined,
            this
        );

        // Start UI scene
        this.scene.launch('UIScene', {
            hearts: this.hearts,
            timer: this.timerSeconds,
        });

        // Timer countdown
        this.timerEvent = this.time.addEvent({
            delay: 1000,
            callback: () => {
                if (this.isGameOver || this.isVictory) return;
                this.timerSeconds--;
                this.events.emit('timerUpdate', this.timerSeconds);
                if (this.timerSeconds <= 0) {
                    this.onGameOver();
                }
            },
            loop: true,
        });

        // Fall off screen detection
        this.physics.world.setBounds(0, 0, GAME_WIDTH, GAME_HEIGHT + 100);
    }

    update(time: number, delta: number): void {
        if (this.isGameOver || this.isVictory) return;

        // Check for ladder overlap explicitly every frame
        if (this.physics.overlap(this.player, this.ladders)) {
            this.player.onLadder = true;
        } else {
            this.player.onLadder = false;
        }

        this.player.update(time, delta);
        this.princess.update(time, delta);
        this.boss.update(time, delta);

        // Fall off screen check
        if (this.player.y > GAME_HEIGHT + 20) {
            this.onGameOver();
        }

        // Princess proximity (joy sprite)
        const dist = Phaser.Math.Distance.Between(
            this.player.x,
            this.player.y,
            this.princess.x,
            this.princess.y
        );
        if (dist < 80) {
            this.princess.showJoy();
        }

        // Camera lead
        const targetOffsetX =
            this.player.body!.velocity.x > 10
                ? 40
                : this.player.body!.velocity.x < -10
                    ? -40
                    : 0;
        this.cameraOffsetX += (targetOffsetX - this.cameraOffsetX) * 0.05;
    }

    private onPlayerHit(): void {
        if (this.invincible || this.isGameOver || this.isVictory) return;

        this.hearts--;
        this.events.emit('heartsUpdate', this.hearts);

        if (this.hearts <= 0) {
            this.onGameOver();
            return;
        }

        // Brief invincibility
        this.invincible = true;

        // Flash effect
        this.tweens.add({
            targets: this.player,
            alpha: { from: 0.3, to: 1 },
            duration: 100,
            repeat: 8,
            onComplete: () => {
                this.invincible = false;
                this.player.setAlpha(1);
            },
        });

        // Knockback
        this.player.setVelocityY(-200);

        // Boss laughs
        this.boss.victoryLaugh();
        this.time.delayedCall(1000, () => {
            if (this.boss.active) this.boss.play('boss_idle', true);
        });
    }

    private onGameOver(): void {
        if (this.isGameOver) return;
        this.isGameOver = true;

        this.player.setCanControl(false);
        this.timerEvent.remove();

        // Player death animation
        this.player.setTint(0xff0000);
        this.tweens.add({
            targets: this.player,
            alpha: 0,
            y: this.player.y - 40,
            duration: 600,
            ease: 'Cubic.easeOut',
            onComplete: () => {
                this.time.delayedCall(400, () => {
                    this.scene.stop('UIScene');
                    this.scene.start('GameOverScene', {
                        milestoneIndex: this.milestoneIndex,
                    });
                });
            },
        });
    }

    private onRescuePrincess(): void {
        if (this.isVictory || this.isGameOver) return;
        this.isVictory = true;

        this.player.setCanControl(false);
        this.timerEvent.remove();

        // Boss frustrated grumble
        this.boss.frustratedGrumble();

        // Hitstop effect (freeze)
        this.physics.pause();
        this.princess.rescue();
        this.player.celebrate();

        this.time.delayedCall(HITSTOP_DURATION, () => {
            // Heart particles
            spawnHeartParticles(
                this,
                (this.player.x + this.princess.x) / 2,
                (this.player.y + this.princess.y) / 2,
                16
            );

            // Speech bubble
            const dialogue = getRandomDialogue(this.milestone.dialogues);
            this.showSpeechBubble(this.princess.x, this.princess.y - 50, dialogue);

            this.time.delayedCall(2500, () => {
                this.scene.stop('UIScene');
                this.scene.start('VictoryScene', {
                    milestoneIndex: this.milestoneIndex,
                    dialogue: dialogue,
                });
            });
        });
    }

    private showSpeechBubble(x: number, y: number, text: string): void {
        // Bubble background
        const padding = 12;
        const textObj = this.add.text(x, y, text, {
            fontSize: '14px',
            color: '#000000',
            fontFamily: 'monospace',
            fontStyle: 'bold',
            wordWrap: { width: 200 },
        });
        textObj.setOrigin(0.5);
        textObj.setDepth(100);

        const bg = this.add.rectangle(
            x,
            y,
            textObj.width + padding * 2,
            textObj.height + padding * 2,
            0xffffff,
            0.95
        );
        bg.setStrokeStyle(3, 0xff69b4);
        bg.setDepth(99);

        // Tail triangle
        const tail = this.add.triangle(
            x,
            y + textObj.height / 2 + padding + 8,
            0, 0,
            10, 16,
            -10, 16,
            0xffffff
        );
        tail.setDepth(99);

        // Animate in
        bg.setScale(0);
        textObj.setScale(0);
        tail.setScale(0);

        this.tweens.add({
            targets: [bg, textObj, tail],
            scale: 1,
            duration: 300,
            ease: 'Back.easeOut',
        });
    }

    private createParallax(): void {
        const m = this.milestone;

        // Layer 2 (far) — large rectangles representing far background elements
        for (let i = 0; i < 5; i++) {
            const rect = this.add.rectangle(
                80 + i * 180,
                GAME_HEIGHT - 100 - Math.random() * 300,
                40 + Math.random() * 60,
                100 + Math.random() * 200,
                m.parallax.layer2Color,
                0.3
            );
            rect.setDepth(0);
        }

        // Layer 1 (close) — smaller details
        for (let i = 0; i < 8; i++) {
            const rect = this.add.rectangle(
                50 + i * 110,
                GAME_HEIGHT - 60 - Math.random() * 200,
                20 + Math.random() * 30,
                40 + Math.random() * 80,
                m.parallax.layer1Color,
                0.4
            );
            rect.setDepth(0);
        }

        // Environment-specific decorations
        if (m.setting === 'Museum') {
            // Arched windows with moonlight
            for (let i = 0; i < 3; i++) {
                const window = this.add.rectangle(
                    150 + i * 250,
                    120,
                    50,
                    80,
                    0x334466,
                    0.4
                );
                window.setDepth(0);
                const moonlight = this.add.rectangle(
                    150 + i * 250,
                    160,
                    30,
                    120,
                    0xffffee,
                    0.08
                );
                moonlight.setDepth(0);
            }
            // Display cases
            for (let i = 0; i < 4; i++) {
                const caseRect = this.add.rectangle(
                    100 + i * 200,
                    GAME_HEIGHT - 40,
                    30,
                    20,
                    0xffd700,
                    0.2
                );
                caseRect.setDepth(0);
            }
        } else if (m.setting === 'Forest') {
            // Giant tree silhouettes
            for (let i = 0; i < 6; i++) {
                const trunk = this.add.rectangle(
                    60 + i * 140,
                    GAME_HEIGHT - 200,
                    12,
                    300,
                    0x2a3a2a,
                    0.3
                );
                trunk.setDepth(0);
                const canopy = this.add.circle(
                    60 + i * 140,
                    GAME_HEIGHT - 350,
                    30 + Math.random() * 20,
                    0x1a3a1a,
                    0.3
                );
                canopy.setDepth(0);
            }
            // Fireflies
            for (let i = 0; i < 15; i++) {
                const firefly = this.add.circle(
                    Math.random() * GAME_WIDTH,
                    Math.random() * GAME_HEIGHT,
                    2,
                    0xe6e200,
                    0.6
                );
                firefly.setDepth(1);
                this.tweens.add({
                    targets: firefly,
                    alpha: { from: 0.6, to: 0.1 },
                    x: firefly.x + (Math.random() - 0.5) * 40,
                    y: firefly.y + (Math.random() - 0.5) * 40,
                    duration: 2000 + Math.random() * 3000,
                    yoyo: true,
                    repeat: -1,
                });
            }
        } else if (m.setting === 'Zootopia') {
            // Neon strips on ground
            for (let i = 0; i < 10; i++) {
                const neon = this.add.rectangle(
                    i * 85 + 40,
                    GAME_HEIGHT - 10,
                    60,
                    4,
                    i % 2 === 0 ? 0xff00ff : 0x00ffff,
                    0.4
                );
                neon.setDepth(0);
                this.tweens.add({
                    targets: neon,
                    alpha: { from: 0.4, to: 0.1 },
                    duration: 800 + Math.random() * 600,
                    yoyo: true,
                    repeat: -1,
                });
            }
            // Holographic billboard shapes
            for (let i = 0; i < 3; i++) {
                const billboard = this.add.rectangle(
                    120 + i * 280,
                    80 + Math.random() * 60,
                    70,
                    40,
                    0xff00ff,
                    0.15
                );
                billboard.setStrokeStyle(1, 0x00ffff, 0.3);
                billboard.setDepth(0);
                this.tweens.add({
                    targets: billboard,
                    alpha: { from: 0.15, to: 0.25 },
                    duration: 1500,
                    yoyo: true,
                    repeat: -1,
                });
            }
            // Skyscraper silhouettes
            for (let i = 0; i < 5; i++) {
                const building = this.add.rectangle(
                    70 + i * 170,
                    GAME_HEIGHT - 200,
                    50 + Math.random() * 30,
                    250 + Math.random() * 150,
                    0x1a1a2e,
                    0.4
                );
                building.setDepth(0);
            }
        }
    }
}
