// ─── Boss Entity ─────────────────────────────────────────────────
import Phaser from 'phaser';
import { SPEED_INCREASE_PER_MILESTONE } from '../constants';
import { Projectile } from './Projectile';

export class Boss extends Phaser.Physics.Arcade.Sprite {
    private throwTimer: number = 0;
    private throwInterval: number = 5000; // ms (Spawns every 5 seconds)
    private milestoneId: number;
    private projectileColor: number;
    private projectiles: Phaser.Physics.Arcade.Group;
    private isAngry: boolean = false;

    constructor(
        scene: Phaser.Scene,
        x: number,
        y: number,
        milestoneId: number,
        projectileColor: number
    ) {
        super(scene, x, y, 'boss');
        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.milestoneId = milestoneId;
        this.projectileColor = projectileColor;
        this.setCollideWorldBounds(true);
        this.setSize(28, 32);
        this.setDepth(10);
        this.setImmovable(true);

        const body = this.body as Phaser.Physics.Arcade.Body;
        body.allowGravity = true;

        // Projectile group
        this.projectiles = scene.physics.add.group({
            allowGravity: false,
            collideWorldBounds: true,
        });

        this.play('boss_idle', true);
    }

    getProjectiles(): Phaser.Physics.Arcade.Group {
        return this.projectiles;
    }

    update(_time: number, delta: number): void {
        this.throwTimer += delta;

        if (this.throwTimer >= this.throwInterval) {
            this.throwTimer = 0;
            this.throwProjectile();
        }
    }

    private throwProjectile(): void {
        const speedMultiplier =
            1 + SPEED_INCREASE_PER_MILESTONE * (this.milestoneId - 1);

        // Spawn at random X at the top of the screen
        const randomX = Phaser.Math.Between(50, 750);
        const spawnY = 20;

        const proj = new Projectile(
            this.scene,
            randomX,
            spawnY,
            this.projectileColor
        );
        this.projectiles.add(proj);

        const projBody = proj.body as Phaser.Physics.Arcade.Body;

        // Give it a random initial velocity to bounce around
        const angle = Math.random() * Math.PI * 2;
        const speed = (150 + Math.random() * 50) * speedMultiplier;

        projBody.setVelocity(
            Math.cos(angle) * speed,
            Math.sin(angle) * speed
        );
        projBody.setBounce(1, 1);
        projBody.setCollideWorldBounds(true);

        // Play throw anim (boss still does the pose even if spawn is remote)
        this.play('boss_throw', true);
        this.scene.time.delayedCall(400, () => {
            if (this.active) this.play('boss_idle', true);
        });
    }

    victoryLaugh(): void {
        this.isAngry = false;
        this.play('boss_laugh', true);
    }

    frustratedGrumble(): void {
        this.isAngry = true;
        this.play('boss_angry', true);
    }
}
