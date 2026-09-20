import Phaser from 'phaser';

import tanishaSprite from '../../assets/characters/tanisha/tanisha_runtime.png';
import commonRoomBg from '../../assets/environments/common_room/common_room_bg.png';

export default class BootScene extends Phaser.Scene {
    constructor() {
        super('BootScene');
    }

    preload() {
        this.load.spritesheet('tanisha', tanishaSprite, {
            frameWidth: 314,
            frameHeight: 314
        });

        this.load.image('common_room_bg', commonRoomBg);
    }

    create() {
        // ROW 1: Walk Down
        this.anims.create({
            key: 'tanisha-walk-down',
            frames: this.anims.generateFrameNumbers('tanisha', { start: 0, end: 3 }),
            frameRate: 6,
            repeat: -1
        });

        // ROW 2: Walk Left
        this.anims.create({
            key: 'tanisha-walk-left',
            frames: this.anims.generateFrameNumbers('tanisha', { start: 4, end: 7 }),
            frameRate: 6,
            repeat: -1
        });

        // ROW 3: Walk Right
        this.anims.create({
            key: 'tanisha-walk-right',
            frames: this.anims.generateFrameNumbers('tanisha', { start: 8, end: 11 }),
            frameRate: 6,
            repeat: -1
        });

        // ROW 4: Walk Up
        this.anims.create({
            key: 'tanisha-walk-up',
            frames: this.anims.generateFrameNumbers('tanisha', { start: 12, end: 15 }),
            frameRate: 6,
            repeat: -1
        });

        this.scene.start('GameScene');
    }
}
