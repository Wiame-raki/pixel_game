// ─── Heart Particle Explosion ────────────────────────────────────
import Phaser from 'phaser';

export function spawnHeartParticles(
    scene: Phaser.Scene,
    x: number,
    y: number,
    count: number = 12
): void {
    for (let i = 0; i < count; i++) {
        const heart = scene.add.text(x, y, '❤️', {
            fontSize: '16px',
        });
        heart.setOrigin(0.5);

        const angle = (Math.PI * 2 * i) / count;
        const speed = 100 + Math.random() * 150;
        const vx = Math.cos(angle) * speed;
        const vy = Math.sin(angle) * speed - 100;

        scene.tweens.add({
            targets: heart,
            x: x + vx * 0.8,
            y: y + vy * 0.8,
            alpha: 0,
            scale: { from: 1.2, to: 0 },
            duration: 800 + Math.random() * 400,
            ease: 'Cubic.easeOut',
            onComplete: () => heart.destroy(),
        });
    }
}
