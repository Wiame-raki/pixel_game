// ─── Player Entity ───────────────────────────────────────────────
import Phaser from 'phaser';
import {
    PLAYER_SPEED,
    CLIMB_SPEED,
    JUMP_VELOCITY,
    SHORT_HOP_VELOCITY,
    FALL_MULTIPLIER,
    COYOTE_TIME,
    JUMP_BUFFER,
    GRAVITY_Y,
} from '../constants';

export class Player extends Phaser.Physics.Arcade.Sprite {
    private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
    private keyA!: Phaser.Input.Keyboard.Key;
    private keyD!: Phaser.Input.Keyboard.Key;
    private keyW!: Phaser.Input.Keyboard.Key;
    private keyZ!: Phaser.Input.Keyboard.Key;

    private coyoteTimer: number = 0;
    private jumpBufferTimer: number = 0;
    private wasOnFloor: boolean = false;
    public isClimbing: boolean = false;
    private isJumpHeld: boolean = false;
    private canControl: boolean = true;

    public onLadder: boolean = false;

    constructor(scene: Phaser.Scene, x: number, y: number) {
        super(scene, x, y, 'player');
        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.setCollideWorldBounds(true);
        this.setSize(20, 28);
        this.setOffset(2, 4);
        this.setDepth(10);

        // Input
        if (scene.input.keyboard) {
            this.cursors = scene.input.keyboard.createCursorKeys();
            this.keyA = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
            this.keyD = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
            this.keyW = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W);
            this.keyZ = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Z);
        }
    }

    setCanControl(val: boolean): void {
        this.canControl = val;
        if (!val) {
            this.setVelocity(0, 0);
        }
    }

    update(_time: number, delta: number): void {
        if (!this.canControl) return;

        const body = this.body as Phaser.Physics.Arcade.Body;
        const onFloor = body.blocked.down || body.touching.down;

        // ─── Coyote Time ───
        if (onFloor) {
            this.coyoteTimer = COYOTE_TIME;
            this.wasOnFloor = true;
        } else if (this.wasOnFloor) {
            this.coyoteTimer -= delta;
            if (this.coyoteTimer <= 0) {
                this.wasOnFloor = false;
                this.coyoteTimer = 0;
            }
        }

        // ─── Jump Buffer ───
        const jumpPressed =
            Phaser.Input.Keyboard.JustDown(this.cursors.space) ||
            Phaser.Input.Keyboard.JustDown(this.keyZ);

        if (jumpPressed) {
            this.jumpBufferTimer = JUMP_BUFFER;
        } else {
            this.jumpBufferTimer -= delta;
            if (this.jumpBufferTimer < 0) this.jumpBufferTimer = 0;
        }

        // ─── Climbing ───
        if (this.onLadder && (this.cursors.up.isDown || this.keyW.isDown)) {
            this.isClimbing = true;
            body.allowGravity = false;
            this.setVelocityY(-CLIMB_SPEED);
            this.playAnim('climb');
        } else if (this.isClimbing && this.onLadder && this.cursors.down.isDown) {
            body.allowGravity = false;
            this.setVelocityY(CLIMB_SPEED);
            this.playAnim('climb');
        } else if (this.isClimbing && !this.onLadder) {
            this.isClimbing = false;
            body.allowGravity = true;
        } else if (this.isClimbing) {
            this.setVelocityY(0);
            body.allowGravity = false;
            this.playAnim('climb');
        }

        // ─── Horizontal Movement ───
        if (this.cursors.left.isDown || this.keyA.isDown) {
            this.setVelocityX(-PLAYER_SPEED);
            this.setFlipX(true);
            if (onFloor && !this.isClimbing) this.playAnim('run');
        } else if (this.cursors.right.isDown || this.keyD.isDown) {
            this.setVelocityX(PLAYER_SPEED);
            this.setFlipX(false);
            if (onFloor && !this.isClimbing) this.playAnim('run');
        } else {
            this.setVelocityX(0);
            if (onFloor && !this.isClimbing) this.playAnim('idle');
        }

        // ─── Jumping ───
        if (!this.isClimbing) {
            const canJump = onFloor || this.coyoteTimer > 0;

            if (this.jumpBufferTimer > 0 && canJump) {
                this.setVelocityY(JUMP_VELOCITY);
                this.coyoteTimer = 0;
                this.jumpBufferTimer = 0;
                this.wasOnFloor = false;
                this.isJumpHeld = true;

                // Squash on jump start (anticipation)
                this.setScale(1.15, 0.85);
                this.scene.time.delayedCall(80, () => {
                    if (this.active) this.setScale(1, 1);
                });
            }

            // Variable jump height (short hop)
            this.isJumpHeld =
                this.cursors.space.isDown || this.keyZ.isDown;

            if (!this.isJumpHeld && body.velocity.y < SHORT_HOP_VELOCITY) {
                this.setVelocityY(SHORT_HOP_VELOCITY);
            }

            // ─── Weighted Gravity (heavier fall) ───
            if (body.velocity.y > 0) {
                body.velocity.y += (GRAVITY_Y * (FALL_MULTIPLIER - 1) * delta) / 1000;
            }

            // Animation in air
            if (!onFloor) {
                if (body.velocity.y < 0) {
                    this.playAnim('jump');
                } else {
                    this.playAnim('fall');
                }
            }

            // ─── Landing Squash ───
            if (onFloor && !this.wasOnFloor) {
                this.setScale(1.2, 0.8);
                this.scene.time.delayedCall(100, () => {
                    if (this.active) this.setScale(1, 1);
                });
            }
        }

        this.wasOnFloor = onFloor;
    }

    celebrate(): void {
        this.setCanControl(false);
        this.playAnim('celebrate');
    }

    private playAnim(key: string): void {
        const animKey = `player_${key}`;
        if (this.anims.currentAnim?.key !== animKey) {
            this.play(animKey, true);
        }
    }
}
