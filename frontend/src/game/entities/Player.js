import Phaser from 'phaser';
import { CHARACTER_SCALE } from '../config/PhaserConfig';

const FOOTSTEP_POOL_SIZE = 12;
const FOOTSTEP_COOLDOWN_MS = 190;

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
        // Unscaled 108x54 -> ~28x14 world px at 0.26 scale, anchored at bottom center
        this.body.setSize(108, 54);
        this.body.setOffset(103, 260);

        this.speed = 160;
        this.facing = 'down';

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
        this.lastFootstepTime = 0;
        this.footstepSide = 1;

        this.cursors = scene.input.keyboard.createCursorKeys();
        this.wasd = scene.input.keyboard.addKeys({
            up: Phaser.Input.Keyboard.KeyCodes.W,
            down: Phaser.Input.Keyboard.KeyCodes.S,
            left: Phaser.Input.Keyboard.KeyCodes.A,
            right: Phaser.Input.Keyboard.KeyCodes.D
        });
    }

    spawnFootstep(vx, vy) {
        const dust = this.footstepPool.find((item) => !item.active);
        if (!dust) return;

        // Alternate left/right foot perpendicular to movement direction
        this.footstepSide *= -1;
        const isHorizontal = Math.abs(vx) > Math.abs(vy);
        const offsetX = isHorizontal ? 0 : this.footstepSide * 5;
        const offsetY = isHorizontal ? this.footstepSide * 3 : 0;

        // Slightly behind the direction of travel
        const dirX = vx !== 0 ? Math.sign(vx) : 0;
        const dirY = vy !== 0 ? Math.sign(vy) : 0;

        dust.setPosition(this.x + offsetX - dirX * 4, this.y + 2 + offsetY - dirY * 2);
        dust.setScale(0.9);
        dust.setAlpha(0.65);
        dust.setDepth(this.y - 2);
        dust.setActive(true);
        dust.setVisible(true);

        this.scene.tweens.add({
            targets: dust,
            x: dust.x - dirX * 6,
            y: dust.y - dirY * 4,
            scale: 1.3,
            alpha: 0,
            duration: 280,
            ease: 'Quad.easeOut',
            onComplete: () => {
                dust.setActive(false);
                dust.setVisible(false);
            }
        });
    }

    update(time = 0) {
        this.body.setVelocity(0);

        const up = this.cursors.up.isDown || this.wasd.up.isDown;
        const down = this.cursors.down.isDown || this.wasd.down.isDown;
        const left = this.cursors.left.isDown || this.wasd.left.isDown;
        const right = this.cursors.right.isDown || this.wasd.right.isDown;

        // 1. INPUT -> VELOCITY
        if (left) this.body.setVelocityX(-this.speed);
        else if (right) this.body.setVelocityX(this.speed);

        if (up) this.body.setVelocityY(-this.speed);
        else if (down) this.body.setVelocityY(this.speed);

        this.body.velocity.normalize().scale(this.speed);

        // 2. VELOCITY -> FACING & ANIMATION
        const vx = this.body.velocity.x;
        const vy = this.body.velocity.y;

        if (vx !== 0 || vy !== 0) {
            if (Math.abs(vx) > Math.abs(vy) + 0.1) {
                if (vx > 0) this.facing = 'right';
                else if (vx < 0) this.facing = 'left';
            } else {
                if (vy > 0) this.facing = 'down';
                else if (vy < 0) this.facing = 'up';
            }

            const desiredAnim = `tanisha-walk-${this.facing}`;
            if (!this.anims.isPlaying || this.anims.currentAnim.key !== desiredAnim) {
                this.play(desiredAnim);
            }

            if (time - this.lastFootstepTime >= FOOTSTEP_COOLDOWN_MS) {
                this.lastFootstepTime = time;
                this.spawnFootstep(vx, vy);
            }
        } else {
            this.anims.stop();
            this.lastFootstepTime = 0;
            switch (this.facing) {
                case 'down': this.setFrame(0); break;
                case 'left': this.setFrame(4); break;
                case 'right': this.setFrame(8); break;
                case 'up': this.setFrame(12); break;
            }
        }

        // 3. Y-BASED DEPTH & SHADOW SYNC
        this.setDepth(this.y);
        this.shadow.setPosition(this.x, this.y - 2);
        this.shadow.setDepth(this.y - 1);
    }

    destroy(fromScene) {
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
