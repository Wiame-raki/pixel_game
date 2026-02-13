// ─── Game Over Scene ─────────────────────────────────────────────
import Phaser from 'phaser';
import { GAME_WIDTH, GAME_HEIGHT } from '../constants';

export class GameOverScene extends Phaser.Scene {
    private milestoneIndex: number = 0;

    constructor() {
        super({ key: 'GameOverScene' });
    }

    init(data: { milestoneIndex: number }): void {
        this.milestoneIndex = data.milestoneIndex ?? 0;
    }

    create(): void {
        this.cameras.main.setBackgroundColor('#0a0008');
        this.cameras.main.fadeIn(300);

        // Broken hearts
        for (let i = 0; i < 20; i++) {
            const heart = this.add.text(
                Math.random() * GAME_WIDTH,
                -20 - Math.random() * 200,
                '💔',
                { fontSize: `${12 + Math.random() * 14}px` }
            );
            this.tweens.add({
                targets: heart,
                y: GAME_HEIGHT + 40,
                x: heart.x + (Math.random() - 0.5) * 80,
                rotation: Math.random() * 3,
                duration: 3000 + Math.random() * 2000,
                repeat: -1,
            });
        }

        // Main text
        const title = this.add.text(GAME_WIDTH / 2, 200, '💔 GAME OVER', {
            fontSize: '36px',
            color: '#ff3344',
            fontFamily: 'monospace',
            fontStyle: 'bold',
            stroke: '#000',
            strokeThickness: 4,
        });
        title.setOrigin(0.5);

        const message = this.add.text(
            GAME_WIDTH / 2,
            260,
            "Don't give up on her!",
            {
                fontSize: '18px',
                color: '#ff69b4',
                fontFamily: 'monospace',
            }
        );
        message.setOrigin(0.5);

        // Pulsing effect
        this.tweens.add({
            targets: message,
            alpha: { from: 1, to: 0.4 },
            duration: 1200,
            yoyo: true,
            repeat: -1,
        });

        // Try Again button
        const btnBg = this.add.rectangle(GAME_WIDTH / 2, 350, 200, 50, 0xff3366, 0.2);
        btnBg.setStrokeStyle(2, 0xff3366);
        btnBg.setInteractive({ useHandCursor: true });

        const btnText = this.add.text(
            GAME_WIDTH / 2,
            350,
            '🔄 Try Again',
            {
                fontSize: '20px',
                color: '#ffffff',
                fontFamily: 'monospace',
                fontStyle: 'bold',
            }
        );
        btnText.setOrigin(0.5);

        btnBg.on('pointerover', () => {
            btnBg.setFillStyle(0xff3366, 0.4);
            btnBg.setScale(1.05);
            btnText.setScale(1.05);
        });
        btnBg.on('pointerout', () => {
            btnBg.setFillStyle(0xff3366, 0.2);
            btnBg.setScale(1);
            btnText.setScale(1);
        });
        btnBg.on('pointerdown', () => {
            this.cameras.main.fadeOut(300, 0, 0, 0);
            this.time.delayedCall(300, () => {
                this.scene.start('PlayScene', {
                    milestoneIndex: this.milestoneIndex,
                });
            });
        });

        // Menu button
        const menuBg = this.add.rectangle(GAME_WIDTH / 2, 420, 200, 40, 0x333344, 0.3);
        menuBg.setStrokeStyle(1, 0x666688);
        menuBg.setInteractive({ useHandCursor: true });

        const menuText = this.add.text(GAME_WIDTH / 2, 420, '🏠 Back to Menu', {
            fontSize: '14px',
            color: '#aaaacc',
            fontFamily: 'monospace',
        });
        menuText.setOrigin(0.5);

        menuBg.on('pointerover', () => {
            menuBg.setFillStyle(0x333344, 0.5);
        });
        menuBg.on('pointerout', () => {
            menuBg.setFillStyle(0x333344, 0.3);
        });
        menuBg.on('pointerdown', () => {
            this.scene.start('MenuScene');
        });
    }
}
