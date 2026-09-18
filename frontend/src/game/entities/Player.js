import Phaser from 'phaser';

export default class Player extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y) {
        super(scene, x, y, 'shriya');
        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.body.setCollideWorldBounds(true);

        // Scale character to ~48-64 logical pixels height
        // Since frame is 207 tall, scaling by 0.3 yields ~62 pixels.
        this.setScale(0.3);

        // Set physics body size to focus purely on the feet area
        // The visual frame is 328x207. 
        // Let's create a bounding box of roughly 100x60 around the feet in the unscaled frame space.
        // 328/2 = 164. Offset to center X.
        // 207 - 60 = 147. Offset to bottom Y.
        this.body.setSize(100, 60);
        this.body.setOffset(114, 140);

        // Assure drawing depth is sufficient to stay above grid 
        this.setDepth(10);

        this.speed = 160;
        this.facing = 'down';

        // Set starting animation
        this.play('idle-down');

        // Setup input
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

        let isMoving = false;

        if (up) {
            this.body.setVelocityY(-this.speed);
            this.facing = 'up';
            isMoving = true;
        } else if (down) {
            this.body.setVelocityY(this.speed);
            this.facing = 'down';
            isMoving = true;
        }

        if (left) {
            this.body.setVelocityX(-this.speed);
            this.facing = 'left';
            isMoving = true;
        } else if (right) {
            this.body.setVelocityX(this.speed);
            this.facing = 'right';
            isMoving = true;
        }

        // Normalize diagonal movement speed
        this.body.velocity.normalize().scale(this.speed);

        // Update animations based on movement state
        if (isMoving) {
            this.play(`walk-${this.facing}`, true);
        } else {
            this.play(`idle-${this.facing}`, true);
        }
    }
}
