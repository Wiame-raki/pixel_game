// ─── Ghost Projectile ─────────────────────────────────────────────
import Phaser from 'phaser';

export class Projectile extends Phaser.Physics.Arcade.Sprite {
    private lifeTime: number = 0;
    private maxLifeTime: number = 10000; // 10 seconds (long life for ghosts)

    constructor(
        scene: Phaser.Scene,
        x: number,
        y: number,
        color: number
    ) {
        super(scene, x, y, 'projectile'); // Start with a placeholder, but draw graphics

        // Create custom texture on the fly if needed, or use a tinted rect
        this.setTexture('boss_throw_0'); // Reuse boss throw temporarily or make a new one
        this.setTint(color);

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.setCollideWorldBounds(true);
        this.setBounce(1, 1); // Perfect bounce
        this.setSize(16, 16);

        const body = this.body as Phaser.Physics.Arcade.Body;
        body.allowGravity = false; // Define gravity to make it float like a ghost
    }

    update(time: number, delta: number): void {
        this.lifeTime += delta;
        if (this.lifeTime > this.maxLifeTime) {
            this.destroy();
            return;
        }

        // Ghostly float/wobble effect
        this.rotation += 0.05;
    }
}
