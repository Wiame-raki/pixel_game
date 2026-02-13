// ─── Menu Scene ──────────────────────────────────────────────────
import Phaser from 'phaser';
import { GAME_WIDTH, GAME_HEIGHT } from '../constants';
import { MILESTONES } from '../levels/LevelData';

export class MenuScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MenuScene' });
    }

    create(): void {
        // Background
        this.cameras.main.setBackgroundColor('#0a0a1a');

        // Starfield
        for (let i = 0; i < 80; i++) {
            const star = this.add.rectangle(
                Math.random() * GAME_WIDTH,
                Math.random() * GAME_HEIGHT,
                2,
                2,
                0xffffff,
                0.3 + Math.random() * 0.7
            );
            this.tweens.add({
                targets: star,
                alpha: { from: star.alpha, to: 0.1 },
                duration: 1000 + Math.random() * 2000,
                yoyo: true,
                repeat: -1,
            });
        }

        // Title
        const title = this.add.text(GAME_WIDTH / 2, 80, '🚀 THE GREAT\nRETRIEVAL', {
            fontSize: '40px',
            color: '#ffd700',
            fontFamily: 'monospace',
            fontStyle: 'bold',
            align: 'center',
            stroke: '#000',
            strokeThickness: 4,
        });
        title.setOrigin(0.5);

        // Subtitle
        const sub = this.add.text(GAME_WIDTH / 2, 160, 'Save the Princess!', {
            fontSize: '16px',
            color: '#ff69b4',
            fontFamily: 'monospace',
        });
        sub.setOrigin(0.5);

        // Pulsing title
        this.tweens.add({
            targets: title,
            scaleX: { from: 1, to: 1.05 },
            scaleY: { from: 1, to: 1.05 },
            duration: 1200,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut',
        });

        // Milestone buttons
        const buttonColors = [0xffd700, 0x4a7856, 0xff00ff];
        const buttonY = [260, 340, 420];

        MILESTONES.forEach((milestone, index) => {
            // Button background
            const btnBg = this.add.rectangle(
                GAME_WIDTH / 2,
                buttonY[index],
                340,
                55,
                buttonColors[index],
                0.15
            );
            btnBg.setStrokeStyle(2, buttonColors[index]);
            btnBg.setInteractive({ useHandCursor: true });

            // Hover effects
            btnBg.on('pointerover', () => {
                btnBg.setFillStyle(buttonColors[index], 0.35);
                btnBg.setScale(1.05);
                btnText.setScale(1.05);
                btnSub.setScale(1.05);
            });
            btnBg.on('pointerout', () => {
                btnBg.setFillStyle(buttonColors[index], 0.15);
                btnBg.setScale(1);
                btnText.setScale(1);
                btnSub.setScale(1);
            });

            // Click
            btnBg.on('pointerdown', () => {
                this.cameras.main.fadeOut(400, 0, 0, 0);
                this.time.delayedCall(400, () => {
                    this.scene.start('PlayScene', { milestoneIndex: index });
                });
            });

            // Button label
            const btnText = this.add.text(
                GAME_WIDTH / 2,
                buttonY[index] - 8,
                `M${milestone.id}: ${milestone.name}`,
                {
                    fontSize: '18px',
                    color: '#ffffff',
                    fontFamily: 'monospace',
                    fontStyle: 'bold',
                }
            );
            btnText.setOrigin(0.5);

            const btnSub = this.add.text(
                GAME_WIDTH / 2,
                buttonY[index] + 14,
                milestone.setting,
                {
                    fontSize: '12px',
                    color: '#aaaaaa',
                    fontFamily: 'monospace',
                }
            );
            btnSub.setOrigin(0.5);
        });

        // Controls hint
        const controls = this.add.text(
            GAME_WIDTH / 2,
            GAME_HEIGHT - 60,
            '🎮 Arrows/WASD: Move  |  Space/Z: Jump  |  Up: Climb',
            {
                fontSize: '12px',
                color: '#666666',
                fontFamily: 'monospace',
            }
        );
        controls.setOrigin(0.5);

        const credits = this.add.text(GAME_WIDTH / 2, GAME_HEIGHT - 35, 'v2.0 — A Pixel-Clamber Adventure', {
            fontSize: '10px',
            color: '#444444',
            fontFamily: 'monospace',
        });
        credits.setOrigin(0.5);
    }
}
