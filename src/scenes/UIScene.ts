// ─── UI Scene — Hearts & Timer HUD ──────────────────────────────
import Phaser from 'phaser';
import { GAME_WIDTH } from '../constants';

export class UIScene extends Phaser.Scene {
    private heartImages: Phaser.GameObjects.Image[] = [];
    private timerText!: Phaser.GameObjects.Text;
    private currentHearts: number = 3;
    private currentTimer: number = 90;

    constructor() {
        super({ key: 'UIScene' });
    }

    init(data: { hearts: number; timer: number }): void {
        this.currentHearts = data.hearts ?? 3;
        this.currentTimer = data.timer ?? 90;
    }

    create(): void {
        // Hearts
        for (let i = 0; i < 3; i++) {
            const img = this.add.image(24 + i * 28, 24, 'heart');
            img.setScale(2);
            img.setDepth(100);
            this.heartImages.push(img);
        }

        // Timer
        this.timerText = this.add.text(GAME_WIDTH - 20, 16, `💕 ${this.currentTimer}s`, {
            fontSize: '18px',
            color: '#ff69b4',
            fontFamily: 'monospace',
            fontStyle: 'bold',
            stroke: '#000',
            strokeThickness: 3,
        });
        this.timerText.setOrigin(1, 0);
        this.timerText.setDepth(100);

        // Listen for events from PlayScene
        const playScene = this.scene.get('PlayScene');

        playScene.events.on('heartsUpdate', (hearts: number) => {
            this.currentHearts = hearts;
            this.updateHearts();
        });

        playScene.events.on('timerUpdate', (timer: number) => {
            this.currentTimer = timer;
            this.updateTimer();
        });
    }

    private updateHearts(): void {
        this.heartImages.forEach((img, i) => {
            if (i < this.currentHearts) {
                img.setTexture('heart');
            } else {
                img.setTexture('heart_empty');
                // Shake effect on losing heart
                this.tweens.add({
                    targets: img,
                    x: img.x + 4,
                    duration: 50,
                    yoyo: true,
                    repeat: 3,
                });
            }
        });
    }

    private updateTimer(): void {
        this.timerText.setText(`💕 ${this.currentTimer}s`);

        // Urgency color change
        if (this.currentTimer <= 10) {
            this.timerText.setColor('#ff0000');
            this.tweens.add({
                targets: this.timerText,
                scale: { from: 1.2, to: 1 },
                duration: 200,
            });
        } else if (this.currentTimer <= 30) {
            this.timerText.setColor('#ffaa00');
        }
    }
}
