// ─── Boot Scene ─ Procedural Asset Generation ───────────────────
import Phaser from 'phaser';
import { GAME_WIDTH, GAME_HEIGHT, PLAYER_WIDTH, PLAYER_HEIGHT } from '../constants';

export class BootScene extends Phaser.Scene {
    constructor() {
        super({ key: 'BootScene' });
    }

    preload(): void {
        // Loading bar
        const barW = 320;
        const barH = 20;
        const barX = (GAME_WIDTH - barW) / 2;
        const barY = GAME_HEIGHT / 2;

        const bg = this.add.rectangle(barX + barW / 2, barY, barW, barH, 0x333333);
        const fill = this.add.rectangle(barX + 2, barY, 0, barH - 4, 0x00ff88);
        fill.setOrigin(0, 0.5);

        this.load.on('progress', (p: number) => {
            fill.width = (barW - 4) * p;
        });

        const loadText = this.add.text(GAME_WIDTH / 2, barY - 30, 'Loading...', {
            fontSize: '16px',
            color: '#ffffff',
            fontFamily: 'monospace',
        });
        loadText.setOrigin(0.5);
    }

    create(): void {
        this.generateTextures();
        this.scene.start('MenuScene');
    }

    private generateTextures(): void {
        // ─── Player Sprite ───
        this.createPlayerTextures();
        this.createPrincessTextures();
        this.createBossTextures();
        this.createCageTexture();
        this.createUITextures();
    }

    private createPlayerTextures(): void {
        const w = PLAYER_WIDTH;
        const h = PLAYER_HEIGHT;

        // Idle frame
        const idle = this.make.graphics({ x: 0, y: 0, add: false } as any);
        this.drawPlayerFrame(idle, w, h, 0x3399ff, 0xff3333, false);
        idle.generateTexture('player_idle_0', w, h);
        idle.destroy();

        // Idle breathe frame
        const idle2 = this.make.graphics({ x: 0, y: 0, add: false } as any);
        this.drawPlayerFrame(idle2, w, h + 2, 0x3399ff, 0xff3333, false);
        idle2.generateTexture('player_idle_1', w, h + 2);
        idle2.destroy();

        // Run frames
        for (let i = 0; i < 4; i++) {
            const run = this.make.graphics({ x: 0, y: 0, add: false } as any);
            const lean = i % 2 === 0 ? 1 : -1;
            this.drawPlayerFrame(run, w, h, 0x3399ff, 0xff3333, false, lean);
            run.generateTexture(`player_run_${i}`, w, h);
            run.destroy();
        }

        // Jump frame
        const jump = this.make.graphics({ x: 0, y: 0, add: false } as any);
        this.drawPlayerFrame(jump, w, h - 2, 0x3399ff, 0xff3333, true);
        jump.generateTexture('player_jump_0', w, h - 2);
        jump.destroy();

        // Fall frame
        const fall = this.make.graphics({ x: 0, y: 0, add: false } as any);
        this.drawPlayerFrame(fall, w + 2, h + 2, 0x3399ff, 0xff3333, true);
        fall.generateTexture('player_fall_0', w + 2, h + 2);
        fall.destroy();

        // Climb frame
        const climb = this.make.graphics({ x: 0, y: 0, add: false } as any);
        this.drawPlayerFrame(climb, w, h, 0x3399ff, 0xff3333, false, 0);
        climb.generateTexture('player_climb_0', w, h);
        climb.destroy();

        // Celebrate frame
        const cel = this.make.graphics({ x: 0, y: 0, add: false } as any);
        this.drawPlayerCelebrate(cel, w, h);
        cel.generateTexture('player_celebrate_0', w, h);
        cel.destroy();

        // Single 'player' texture for the sprite constructor
        const pl = this.make.graphics({ x: 0, y: 0, add: false } as any);
        this.drawPlayerFrame(pl, w, h, 0x3399ff, 0xff3333, false);
        pl.generateTexture('player', w, h);
        pl.destroy();

        // Create animations
        this.anims.create({
            key: 'player_idle',
            frames: [{ key: 'player_idle_0' }, { key: 'player_idle_1' }],
            frameRate: 3,
            repeat: -1,
        });

        this.anims.create({
            key: 'player_run',
            frames: [
                { key: 'player_run_0' },
                { key: 'player_run_1' },
                { key: 'player_run_2' },
                { key: 'player_run_3' },
            ],
            frameRate: 10,
            repeat: -1,
        });

        this.anims.create({
            key: 'player_jump',
            frames: [{ key: 'player_jump_0' }],
            frameRate: 1,
            repeat: 0,
        });

        this.anims.create({
            key: 'player_fall',
            frames: [{ key: 'player_fall_0' }],
            frameRate: 1,
            repeat: 0,
        });

        this.anims.create({
            key: 'player_climb',
            frames: [{ key: 'player_climb_0' }],
            frameRate: 1,
            repeat: 0,
        });

        this.anims.create({
            key: 'player_celebrate',
            frames: [{ key: 'player_celebrate_0' }],
            frameRate: 1,
            repeat: 0,
        });
    }

    private drawPlayerFrame(
        g: Phaser.GameObjects.Graphics,
        w: number,
        h: number,
        bodyColor: number,
        shoeColor: number,
        armsUp: boolean,
        lean: number = 0
    ): void {
        // Head (large, classic platformer)
        g.fillStyle(0xffcc88); // skin
        g.fillRect(w / 2 - 6, 0, 12, 10);

        // Eyes
        g.fillStyle(0x000000);
        g.fillRect(w / 2 - 4, 3, 3, 3);
        g.fillRect(w / 2 + 1, 3, 3, 3);

        // Body (vest)
        g.fillStyle(bodyColor);
        g.fillRect(w / 2 - 5 + lean, 10, 10, 10);

        // Gloves / Arms
        g.fillStyle(0xffffff);
        if (armsUp) {
            g.fillRect(w / 2 - 8, 8, 4, 4);
            g.fillRect(w / 2 + 4, 8, 4, 4);
        } else {
            g.fillRect(w / 2 - 8 + lean, 12, 4, 6);
            g.fillRect(w / 2 + 4 + lean, 12, 4, 6);
        }

        // Legs
        g.fillStyle(0x222266);
        g.fillRect(w / 2 - 4 + lean, 20, 3, 6);
        g.fillRect(w / 2 + 1 + lean, 20, 3, 6);

        // Shoes (oversized)
        g.fillStyle(shoeColor);
        g.fillRect(w / 2 - 6 + lean, h - 6, 5, 6);
        g.fillRect(w / 2 + 1 + lean, h - 6, 5, 6);
    }

    private drawPlayerCelebrate(
        g: Phaser.GameObjects.Graphics,
        w: number,
        h: number
    ): void {
        // Head
        g.fillStyle(0xffcc88);
        g.fillRect(w / 2 - 6, 0, 12, 10);
        // Happy eyes
        g.fillStyle(0x000000);
        g.fillRect(w / 2 - 4, 3, 3, 2);
        g.fillRect(w / 2 + 1, 3, 3, 2);
        // Smile
        g.fillRect(w / 2 - 3, 7, 6, 1);
        // Body
        g.fillStyle(0x3399ff);
        g.fillRect(w / 2 - 5, 10, 10, 10);
        // Arms up!
        g.fillStyle(0xffffff);
        g.fillRect(w / 2 - 9, 4, 4, 4);
        g.fillRect(w / 2 + 5, 4, 4, 4);
        // Legs
        g.fillStyle(0x222266);
        g.fillRect(w / 2 - 4, 20, 3, 6);
        g.fillRect(w / 2 + 1, 20, 3, 6);
        // Shoes
        g.fillStyle(0xff3333);
        g.fillRect(w / 2 - 6, h - 6, 5, 6);
        g.fillRect(w / 2 + 1, h - 6, 5, 6);
    }

    private createPrincessTextures(): void {
        const w = 24;
        const h = 32;

        const states = ['help', 'waving', 'crying', 'joy'];
        const dressColors = [0xff69b4, 0xff69b4, 0xff69b4, 0xffb6c1];

        states.forEach((state, idx) => {
            const g = this.make.graphics({ x: 0, y: 0, add: false } as any);

            // Crown
            g.fillStyle(0xffd700);
            g.fillRect(w / 2 - 4, 0, 8, 4);
            g.fillRect(w / 2 - 2, -2, 1, 2);
            g.fillRect(w / 2 + 1, -2, 1, 2);

            // Head
            g.fillStyle(0xffcc88);
            g.fillRect(w / 2 - 5, 4, 10, 8);

            // Eyes
            g.fillStyle(0x000000);
            if (state === 'crying') {
                // Tear eyes
                g.fillRect(w / 2 - 3, 7, 2, 3);
                g.fillRect(w / 2 + 1, 7, 2, 3);
                g.fillStyle(0x5599ff);
                g.fillRect(w / 2 - 3, 10, 2, 2);
                g.fillRect(w / 2 + 1, 10, 2, 2);
            } else if (state === 'joy') {
                g.fillRect(w / 2 - 3, 7, 2, 2);
                g.fillRect(w / 2 + 1, 7, 2, 2);
                g.fillStyle(0xff3366);
                g.fillRect(w / 2 - 2, 10, 4, 1);
            } else {
                g.fillRect(w / 2 - 3, 7, 2, 2);
                g.fillRect(w / 2 + 1, 7, 2, 2);
            }

            // Dress
            g.fillStyle(dressColors[idx]);
            g.fillRect(w / 2 - 6, 12, 12, 14);

            // Arms
            g.fillStyle(0xffcc88);
            if (state === 'waving' || state === 'joy') {
                g.fillRect(w / 2 - 9, 8, 3, 6);
                g.fillRect(w / 2 + 6, 4, 3, 6); // arm up waving
            } else {
                g.fillRect(w / 2 - 9, 12, 3, 8);
                g.fillRect(w / 2 + 6, 12, 3, 8);
            }

            // Shoes
            g.fillStyle(0xffffff);
            g.fillRect(w / 2 - 5, h - 6, 4, 6);
            g.fillRect(w / 2 + 1, h - 6, 4, 6);

            g.generateTexture(`princess_${state}_0`, w, h);
            g.destroy();

            this.anims.create({
                key: `princess_${state}`,
                frames: [{ key: `princess_${state}_0` }],
                frameRate: 1,
                repeat: 0,
            });
        });

        // Default princess texture
        const pg = this.make.graphics({ x: 0, y: 0, add: false } as any);
        pg.fillStyle(0xff69b4);
        pg.fillRect(0, 0, w, h);
        pg.generateTexture('princess', w, h);
        pg.destroy();
    }

    private createBossTextures(): void {
        const w = 32;
        const h = 36;

        const bossStates = ['idle', 'throw', 'laugh', 'angry'];

        bossStates.forEach((state) => {
            const g = this.make.graphics({ x: 0, y: 0, add: false } as any);

            // Body — big and menacing
            g.fillStyle(0x663300);
            g.fillRect(w / 2 - 10, 8, 20, 18);

            // Head
            g.fillStyle(0x884400);
            g.fillRect(w / 2 - 8, 0, 16, 12);

            // Eyes
            if (state === 'angry') {
                g.fillStyle(0xff0000);
                g.fillRect(w / 2 - 5, 3, 4, 4);
                g.fillRect(w / 2 + 1, 3, 4, 4);
            } else if (state === 'laugh') {
                g.fillStyle(0xffffff);
                g.fillRect(w / 2 - 5, 3, 4, 3);
                g.fillRect(w / 2 + 1, 3, 4, 3);
                g.fillStyle(0x000000);
                g.fillRect(w / 2 - 4, 8, 8, 2); // laughing mouth
            } else {
                g.fillStyle(0xffffff);
                g.fillRect(w / 2 - 5, 3, 4, 4);
                g.fillRect(w / 2 + 1, 3, 4, 4);
                g.fillStyle(0x000000);
                g.fillRect(w / 2 - 4, 4, 2, 2);
                g.fillRect(w / 2 + 2, 4, 2, 2);
            }

            // Arms
            g.fillStyle(0x663300);
            if (state === 'throw') {
                g.fillRect(w / 2 - 14, 6, 4, 8);  // left arm
                g.fillRect(w / 2 + 10, 2, 4, 8);  // right arm up (throwing)
            } else {
                g.fillRect(w / 2 - 14, 10, 4, 10);
                g.fillRect(w / 2 + 10, 10, 4, 10);
            }

            // Legs
            g.fillStyle(0x442200);
            g.fillRect(w / 2 - 7, 26, 5, 10);
            g.fillRect(w / 2 + 2, 26, 5, 10);

            g.generateTexture(`boss_${state}_0`, w, h);
            g.destroy();

            this.anims.create({
                key: `boss_${state}`,
                frames: [{ key: `boss_${state}_0` }],
                frameRate: 1,
                repeat: 0,
            });
        });

        // Default boss texture
        const bg = this.make.graphics({ x: 0, y: 0, add: false } as any);
        bg.fillStyle(0x663300);
        bg.fillRect(0, 0, w, h);
        bg.generateTexture('boss', w, h);
        bg.destroy();
    }

    private createUITextures(): void {
        // Heart
        const heart = this.make.graphics({ x: 0, y: 0, add: false } as any);
        heart.fillStyle(0xff0000);
        heart.fillRect(1, 2, 3, 3);
        heart.fillRect(6, 2, 3, 3);
        heart.fillRect(0, 4, 10, 3);
        heart.fillRect(1, 7, 8, 2);
        heart.fillRect(2, 9, 6, 1);
        heart.fillRect(3, 10, 4, 1);
        heart.fillRect(4, 11, 2, 1);
        heart.generateTexture('heart', 10, 12);
        heart.destroy();

        // Heart empty
        const heartEmpty = this.make.graphics({ x: 0, y: 0, add: false } as any);
        heartEmpty.fillStyle(0x440000);
        heartEmpty.fillRect(1, 2, 3, 3);
        heartEmpty.fillRect(6, 2, 3, 3);
        heartEmpty.fillRect(0, 4, 10, 3);
        heartEmpty.fillRect(1, 7, 8, 2);
        heartEmpty.fillRect(2, 9, 6, 1);
        heartEmpty.fillRect(3, 10, 4, 1);
        heartEmpty.fillRect(4, 11, 2, 1);
        heartEmpty.generateTexture('heart_empty', 10, 12);
        heartEmpty.destroy();
    }

    private createCageTexture(): void {
        const w = 40;
        const h = 48;
        const g = this.make.graphics({ x: 0, y: 0, add: false } as any);

        // Bars
        g.lineStyle(2, 0x888888);
        g.strokeRect(0, 0, w, h);
        g.beginPath();
        g.moveTo(10, 0); g.lineTo(10, h);
        g.moveTo(20, 0); g.lineTo(20, h);
        g.moveTo(30, 0); g.lineTo(30, h);
        g.strokePath();

        // Lock
        g.fillStyle(0xffd700);
        g.fillRect(w - 12, h / 2 - 6, 8, 10);

        g.generateTexture('cage', w, h);
        g.destroy();
    }
}
