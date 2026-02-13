// ─── Princess Entity ─────────────────────────────────────────────
import Phaser from 'phaser';

export class Princess extends Phaser.Physics.Arcade.Sprite {
    private saved: boolean = false;
    private cage!: Phaser.GameObjects.Image;

    constructor(scene: Phaser.Scene, x: number, y: number) {
        super(scene, x, y, 'princess');
        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.setCollideWorldBounds(true);
        this.setSize(20, 28);
        this.setOffset(2, 4);
        this.setDepth(10);

        const body = this.body as Phaser.Physics.Arcade.Body;
        body.allowGravity = true;

        // Create cage
        this.cage = scene.add.image(x, y, 'cage');
        this.cage.setDepth(11);
    }

    update(_time: number, _delta: number): void {
        if (this.saved) {
            // Celebrate/Jump
            if (this.body!.onFloor()) {
                this.setVelocityY(-150);
            }
            return;
        }

        // Idle inside cage
        this.setVelocityX(0);

        // Randomly play help/cry
        if (Math.random() < 0.01) {
            const key = Math.random() > 0.5 ? 'princess_help' : 'princess_crying';
            this.play(key, true);
        } else if (!this.anims.isPlaying) {
            this.play('princess_waving', true);
        }
    }

    showJoy(): void {
        if (!this.saved) {
            this.play('princess_waving', true);
        }
    }

    rescue(): void {
        this.saved = true;
        this.cage.destroy();
        this.play('princess_joy', true);
        this.setVelocityY(-200); // Jump for joy
    }
}
