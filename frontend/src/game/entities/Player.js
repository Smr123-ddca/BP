import Phaser from 'phaser';

export default class Player extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y) {
        super(scene, x, y, 'tanisha');
        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.body.setCollideWorldBounds(true);

        // Scale the character to achieve ~48-64 logical pixels height
        // Frame is 314px tall. 314 * 0.22 ≈ 69px (which visually accounts for ~15-30px padding => ~55px)
        this.setScale(0.22);

        // Configure origin to comfortably center the bottom-heavy sprite representation 
        // Origin 0.9 corresponds to local Y = 282.6 (where feet rest inside the 314x314 box)
        this.setOrigin(0.5, 0.9);

        // Apply strict physics bounding mapping only the feet space (approximate)
        this.body.setSize(60, 30);
        // Anchor the physics body directly at the physical bottom (X: 157 - 30, Y: 282 - 15)
        this.body.setOffset(127, 267);

        this.setDepth(10);
        this.speed = 160;
        this.facing = 'down';

        this.setFrame(0); // Idle down mapping

        this.cursors = scene.input.keyboard.createCursorKeys();
        this.wasd = scene.input.keyboard.addKeys({
            up: Phaser.Input.Keyboard.KeyCodes.W,
            down: Phaser.Input.Keyboard.KeyCodes.S,
            left: Phaser.Input.Keyboard.KeyCodes.A,
            right: Phaser.Input.Keyboard.KeyCodes.D
        });
    }

    update() {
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

        // 2. VELOCITY -> FACING
        const vx = this.body.velocity.x;
        const vy = this.body.velocity.y;

        if (vx !== 0 || vy !== 0) {
            // Apply priority. Allow Math.abs(vx) > Math.abs(vy) with a tiny float epsilon
            // so exact diagonals systematically default to Vertical.
            if (Math.abs(vx) > Math.abs(vy) + 0.1) {
                if (vx > 0) this.facing = 'right';
                else if (vx < 0) this.facing = 'left';
            } else {
                if (vy > 0) this.facing = 'down';
                else if (vy < 0) this.facing = 'up';
            }

            // 3. FACING -> ANIMATION (ONLY CHANGE IF DIFFERENT)
            const desiredAnim = `tanisha-walk-${this.facing}`;
            if (!this.anims.isPlaying || this.anims.currentAnim.key !== desiredAnim) {
                this.play(desiredAnim);
            }
        } else {
            // STOPPED -> IDLE
            this.anims.stop();
            switch (this.facing) {
                case 'down': this.setFrame(0); break;
                case 'left': this.setFrame(4); break;
                case 'right': this.setFrame(8); break;
                case 'up': this.setFrame(12); break;
            }
        }
    }
}
