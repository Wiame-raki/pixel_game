// ─── Victory Scene ───────────────────────────────────────────────
import Phaser from 'phaser';
import { GAME_WIDTH, GAME_HEIGHT } from '../constants';
import { MILESTONES } from '../levels/LevelData';

export class VictoryScene extends Phaser.Scene {
    private milestoneIndex: number = 0;
    private dialogue: string = '';

    constructor() {
        super({ key: 'VictoryScene' });
    }

    init(data: { milestoneIndex: number; dialogue: string }): void {
        this.milestoneIndex = data.milestoneIndex ?? 0;
        this.dialogue = data.dialogue ?? 'My hero!';
    }

    create(): void {
        const milestone = MILESTONES[this.milestoneIndex];
        this.cameras.main.setBackgroundColor(0x111122);
        this.cameras.main.fadeIn(500);

        // Hearts background
        for (let i = 0; i < 30; i++) {
            const heart = this.add.text(
                Math.random() * GAME_WIDTH,
                GAME_HEIGHT + 20 + Math.random() * 200,
                '❤️',
                { fontSize: `${10 + Math.random() * 12}px` }
            );
            this.tweens.add({
                targets: heart,
                y: -40,
                x: heart.x + (Math.random() - 0.5) * 60,
                duration: 4000 + Math.random() * 3000,
                repeat: -1,
            });
        }

        // Polaroid frame
        const polaroidW = 280;
        const polaroidH = 320;
        const polaroidX = GAME_WIDTH / 2;
        const polaroidY = GAME_HEIGHT / 2 - 30;

        // White frame
        const frame = this.add.rectangle(
            polaroidX,
            polaroidY,
            polaroidW,
            polaroidH,
            0xffffff,
            0.95
        );
        frame.setDepth(10);

        // Inner "photo" area
        const photo = this.add.rectangle(
            polaroidX,
            polaroidY - 25,
            polaroidW - 30,
            polaroidH - 80,
            milestone.colors.bg
        );
        photo.setDepth(11);

        // Characters in photo
        const heroSprite = this.add.sprite(polaroidX - 20, polaroidY - 20, 'player');
        heroSprite.setScale(3);
        heroSprite.setDepth(12);
        heroSprite.play('player_celebrate');

        const princessSprite = this.add.sprite(
            polaroidX + 25,
            polaroidY - 20,
            'princess'
        );
        princessSprite.setScale(3);
        princessSprite.setDepth(12);
        princessSprite.play('princess_joy');

        // Environment label on photo
        const envLabel = this.add.text(
            polaroidX,
            polaroidY + 60,
            `📍 ${milestone.setting}`,
            {
                fontSize: '12px',
                color: '#888888',
                fontFamily: 'monospace',
            }
        );
        envLabel.setOrigin(0.5);
        envLabel.setDepth(12);

        // Polaroid caption
        const caption = this.add.text(
            polaroidX,
            polaroidY + polaroidH / 2 - 20,
            `"${this.dialogue}"`,
            {
                fontSize: '13px',
                color: '#333333',
                fontFamily: 'monospace',
                fontStyle: 'italic',
                wordWrap: { width: polaroidW - 40 },
                align: 'center',
            }
        );
        caption.setOrigin(0.5);
        caption.setDepth(12);

        // Polaroid entrance animation
        frame.setScale(0);
        photo.setScale(0);
        heroSprite.setScale(0);
        princessSprite.setScale(0);
        envLabel.setScale(0);
        caption.setScale(0);

        this.tweens.add({
            targets: frame,
            scale: 1,
            duration: 500,
            ease: 'Back.easeOut',
        });
        this.tweens.add({
            targets: photo,
            scale: 1,
            duration: 500,
            delay: 100,
            ease: 'Back.easeOut',
        });
        this.tweens.add({
            targets: [heroSprite, princessSprite],
            scale: 3,
            duration: 500,
            delay: 200,
            ease: 'Back.easeOut',
        });
        this.tweens.add({
            targets: [envLabel, caption],
            scale: 1,
            duration: 400,
            delay: 400,
            ease: 'Back.easeOut',
        });

        // Victory title
        const title = this.add.text(GAME_WIDTH / 2, 30, '🎉 MILESTONE COMPLETE!', {
            fontSize: '24px',
            color: '#ffd700',
            fontFamily: 'monospace',
            fontStyle: 'bold',
            stroke: '#000',
            strokeThickness: 3,
        });
        title.setOrigin(0.5);
        title.setDepth(20);

        this.tweens.add({
            targets: title,
            scaleX: { from: 1, to: 1.08 },
            scaleY: { from: 1, to: 1.08 },
            duration: 800,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut',
        });

        // Buttons
        const nextMilestone = this.milestoneIndex < MILESTONES.length - 1;

        if (nextMilestone) {
            const nextBg = this.add.rectangle(
                GAME_WIDTH / 2,
                GAME_HEIGHT - 70,
                240,
                45,
                0x44bb44,
                0.25
            );
            nextBg.setStrokeStyle(2, 0x44bb44);
            nextBg.setInteractive({ useHandCursor: true });
            nextBg.setDepth(20);

            const nextText = this.add.text(
                GAME_WIDTH / 2,
                GAME_HEIGHT - 70,
                `▶ Next: ${MILESTONES[this.milestoneIndex + 1].name}`,
                {
                    fontSize: '15px',
                    color: '#ffffff',
                    fontFamily: 'monospace',
                    fontStyle: 'bold',
                }
            );
            nextText.setOrigin(0.5);
            nextText.setDepth(20);

            nextBg.on('pointerover', () => {
                nextBg.setFillStyle(0x44bb44, 0.45);
                nextBg.setScale(1.05);
                nextText.setScale(1.05);
            });
            nextBg.on('pointerout', () => {
                nextBg.setFillStyle(0x44bb44, 0.25);
                nextBg.setScale(1);
                nextText.setScale(1);
            });
            nextBg.on('pointerdown', () => {
                this.cameras.main.fadeOut(400, 0, 0, 0);
                this.time.delayedCall(400, () => {
                    this.scene.start('PlayScene', {
                        milestoneIndex: this.milestoneIndex + 1,
                    });
                });
            });
        }

        // Back to menu
        const menuBg = this.add.rectangle(
            GAME_WIDTH / 2,
            GAME_HEIGHT - 25,
            160,
            30,
            0x333344,
            0.3
        );
        menuBg.setStrokeStyle(1, 0x666688);
        menuBg.setInteractive({ useHandCursor: true });
        menuBg.setDepth(20);

        const menuText = this.add.text(GAME_WIDTH / 2, GAME_HEIGHT - 25, '🏠 Menu', {
            fontSize: '12px',
            color: '#aaaacc',
            fontFamily: 'monospace',
        });
        menuText.setOrigin(0.5);
        menuText.setDepth(20);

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
