import Phaser from 'phaser';
import { CHARACTER_SCALE } from '../config/PhaserConfig';

const FOOTSTEP_POOL_SIZE = 12;
const FOOTSTEP_DISTANCE_PX = 26;
const MAX_SPEED = 160;
const ACCELERATION = 1400; // px/s^2 (~114ms to reach max speed)
const DECELERATION = 1800; // px/s^2 (~89ms to stop cleanly)
const STOP_EPSILON = 4;    // px/s snap-to-zero threshold
const MOVE_EPSILON = 0.08; // px per frame minimum post-collision displacement

export default class Player extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y) {
        super(scene, x, y, 'tanisha');
        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.body.setCollideWorldBounds(true);

        // Scale character (~18% larger than 0.22) while preserving 1:1 proportions
        this.setScale(CHARACTER_SCALE);

        // Feet rest near the bottom of the 314x314 frame (maxY = 313)
        this.setOrigin(0.5, 0.94);

        // Physics footprint around feet/lower body:
        // Unscaled 108x54 -> ~28x14 world px at 0.26 scale, anchored at bottom center.
        // Feet pixels across all 4 rows center at x ≈ 155..158 (103 + 54 = 157).
        this.body.setSize(108, 54);
        this.body.setOffset(103, 260);

        this.speed = MAX_SPEED;
        this.facing = 'down';
        this.velX = 0;
        this.velY = 0;
        this.prevX = x;
        this.prevY = y;

        // Ground shadow attached to character feet
        this.shadow = scene.add.image(x, y - 2, 'player_shadow')
            .setOrigin(0.5, 0.5)
            .setAlpha(0.45)
            .setDepth(y - 1);

        this.setDepth(y);
        this.setFrame(0); // Idle down

        // Fixed-size footstep dust pool to avoid allocations and memory leaks
        this.footstepPool = [];
        for (let i = 0; i < FOOTSTEP_POOL_SIZE; i++) {
            const dust = scene.add.image(0, 0, 'footstep_dust')
                .setActive(false)
                .setVisible(false);
            this.footstepPool.push(dust);
        }
        this.distanceSinceFootstep = 0;
        this.footstepSide = 1;

        this.cursors = scene.input.keyboard.createCursorKeys();
        this.wasd = scene.input.keyboard.addKeys({
            up: Phaser.Input.Keyboard.KeyCodes.W,
            down: Phaser.Input.Keyboard.KeyCodes.S,
            left: Phaser.Input.Keyboard.KeyCodes.A,
            right: Phaser.Input.Keyboard.KeyCodes.D
        });

        // Evaluate actual movement, animation, footsteps, and depth after physics step
        scene.events.on(Phaser.Scenes.Events.POST_UPDATE, this.postUpdate, this);
    }

    spawnFootstep(dx, dy) {
        const dust = this.footstepPool.find((item) => !item.active);
        if (!dust) return;

        this.footstepSide *= -1;
        const len = Math.hypot(dx, dy) || 1;
        const dirX = dx / len;
        const dirY = dy / len;

        // Perpendicular offset for alternating left/right foot
        const perpX = -dirY * this.footstepSide * 4;
        const perpY = dirX * this.footstepSide * 2.5;

        dust.setPosition(this.x + perpX - dirX * 4, this.y - 1 + perpY - dirY * 2);
        dust.setScale(0.9);
        dust.setAlpha(0.6);
        dust.setDepth(this.y - 2);
        dust.setActive(true);
        dust.setVisible(true);

        this.scene.tweens.add({
            targets: dust,
            x: dust.x - dirX * 6,
            y: dust.y - dirY * 4,
            scale: 1.25,
            alpha: 0,
            duration: 260,
            ease: 'Quad.easeOut',
            onComplete: () => {
                dust.setActive(false);
                dust.setVisible(false);
            }
        });
    }

    update(time = 0, delta = 16.67) {
        const dt = Math.min(delta, 50) / 1000;

        const up = this.cursors.up.isDown || this.wasd.up.isDown;
        const down = this.cursors.down.isDown || this.wasd.down.isDown;
        const left = this.cursors.left.isDown || this.wasd.left.isDown;
        const right = this.cursors.right.isDown || this.wasd.right.isDown;

        let inputX = (right ? 1 : 0) - (left ? 1 : 0);
        let inputY = (down ? 1 : 0) - (up ? 1 : 0);

        if (inputX !== 0 && inputY !== 0) {
            const invSqrt2 = Math.SQRT1_2;
            inputX *= invSqrt2;
            inputY *= invSqrt2;
        }

        const targetVX = inputX * this.speed;
        const targetVY = inputY * this.speed;

        if (inputX !== 0 || inputY !== 0) {
            // Accelerate toward target velocity; apply extra responsiveness when reversing
            const diffX = targetVX - this.velX;
            const diffY = targetVY - this.velY;
            const diffLen = Math.hypot(diffX, diffY);

            if (diffLen > 0) {
                const reversing = (this.velX * targetVX + this.velY * targetVY) < 0;
                const rate = reversing ? DECELERATION : ACCELERATION;
                const step = rate * dt;

                if (diffLen <= step) {
                    this.velX = targetVX;
                    this.velY = targetVY;
                } else {
                    this.velX += (diffX / diffLen) * step;
                    this.velY += (diffY / diffLen) * step;
                }
            }
        } else {
            // Decelerate smoothly toward zero when no directional input is held
            const currentSpeed = Math.hypot(this.velX, this.velY);
            const drop = DECELERATION * dt;

            if (currentSpeed <= drop || currentSpeed <= STOP_EPSILON) {
                this.velX = 0;
                this.velY = 0;
            } else {
                const scale = (currentSpeed - drop) / currentSpeed;
                this.velX *= scale;
                this.velY *= scale;
            }
        }

        this.body.setVelocity(this.velX, this.velY);

        // Snapshot pre-step position so postUpdate measures actual post-collision displacement
        this.prevX = this.x;
        this.prevY = this.y;
    }

    postUpdate() {
        if (!this.active || !this.body) return;

        // Sync internal velocity state with Arcade Physics post-collision blocked flags
        if (this.body.blocked.left && this.velX < 0) this.velX = 0;
        if (this.body.blocked.right && this.velX > 0) this.velX = 0;
        if (this.body.blocked.up && this.velY < 0) this.velY = 0;
        if (this.body.blocked.down && this.velY > 0) this.velY = 0;

        const dx = this.x - this.prevX;
        const dy = this.y - this.prevY;
        const dist = Math.hypot(dx, dy);

        if (dist > MOVE_EPSILON) {
            if (Math.abs(dx) > Math.abs(dy) + 0.05) {
                this.facing = dx > 0 ? 'right' : 'left';
            } else {
                this.facing = dy > 0 ? 'down' : 'up';
            }

            const desiredAnim = `tanisha-walk-${this.facing}`;
            if (!this.anims.isPlaying || this.anims.currentAnim.key !== desiredAnim) {
                this.play(desiredAnim);
            }

            this.distanceSinceFootstep += dist;
            if (this.distanceSinceFootstep >= FOOTSTEP_DISTANCE_PX) {
                this.distanceSinceFootstep %= FOOTSTEP_DISTANCE_PX;
                this.spawnFootstep(dx, dy);
            }
        } else {
            this.anims.stop();
            this.distanceSinceFootstep = 0;
            switch (this.facing) {
                case 'down': this.setFrame(0); break;
                case 'left': this.setFrame(4); break;
                case 'right': this.setFrame(8); break;
                case 'up': this.setFrame(12); break;
            }
        }

        // Y-based depth & shadow sync after physics step
        this.setDepth(this.y);
        this.shadow.setPosition(this.x, this.y - 2);
        this.shadow.setDepth(this.y - 1);
    }

    destroy(fromScene) {
        if (this.scene && this.scene.events) {
            this.scene.events.off(Phaser.Scenes.Events.POST_UPDATE, this.postUpdate, this);
        }
        if (this.shadow) {
            this.shadow.destroy();
            this.shadow = null;
        }
        if (this.footstepPool) {
            this.footstepPool.forEach((dust) => dust.destroy());
            this.footstepPool = [];
        }
        super.destroy(fromScene);
    }
}
