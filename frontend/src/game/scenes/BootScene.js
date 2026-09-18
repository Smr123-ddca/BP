import Phaser from 'phaser';

export default class BootScene extends Phaser.Scene {
    constructor() {
        super('BootScene');
    }

    preload() {
        // Load the official Shriya master asset.
        // Dimensions are 1312x1199. The top 5 rows are 4x5 grid of 328x207 frames.
        this.load.spritesheet('shriya', 'src/assets/characters/shriya/shriya_master.png.png', {
            frameWidth: 328,
            frameHeight: 207
        });
    }

    create() {
        // Setup Animations

        // IDLE ANIMATIONS (Row 1: indices 0 to 3)
        // index 0: idle-down, 1: idle-left, 2: idle-right, 3: idle-up
        this.anims.create({ key: 'idle-down', frames: [{ key: 'shriya', frame: 0 }], frameRate: 10 });
        this.anims.create({ key: 'idle-left', frames: [{ key: 'shriya', frame: 1 }], frameRate: 10 });
        this.anims.create({ key: 'idle-right', frames: [{ key: 'shriya', frame: 2 }], frameRate: 10 });
        this.anims.create({ key: 'idle-up', frames: [{ key: 'shriya', frame: 3 }], frameRate: 10 });

        // WALK ANIMATIONS (Row 2 to 5)
        // Row 2: Walk-down (4-7)
        this.anims.create({
            key: 'walk-down',
            frames: this.anims.generateFrameNumbers('shriya', { start: 4, end: 7 }),
            frameRate: 6,
            repeat: -1
        });

        // Row 3: Walk-left (8-11)
        this.anims.create({
            key: 'walk-left',
            frames: this.anims.generateFrameNumbers('shriya', { start: 8, end: 11 }),
            frameRate: 6,
            repeat: -1
        });

        // Row 4: Walk-right (12-15)
        this.anims.create({
            key: 'walk-right',
            frames: this.anims.generateFrameNumbers('shriya', { start: 12, end: 15 }),
            frameRate: 6,
            repeat: -1
        });

        // Row 5: Walk-up (16-19)
        this.anims.create({
            key: 'walk-up',
            frames: this.anims.generateFrameNumbers('shriya', { start: 16, end: 19 }),
            frameRate: 6,
            repeat: -1
        });

        this.scene.start('GameScene');
    }
}
