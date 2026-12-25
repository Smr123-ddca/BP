import Phaser from 'phaser';

import tanishaSprite from '../../assets/characters/tanisha/tanisha_runtime.png';
import commonRoomBg from '../../assets/environments/common_room/common_room_bg.png';

import overlayBirthdayTableTopChairs from '../../assets/environments/common_room/overlays/birthday_table_top_chairs.png';
import overlayBirthdayTable from '../../assets/environments/common_room/overlays/birthday_table.png';
import overlayCafeCounter from '../../assets/environments/common_room/overlays/cafe_counter.png';
import overlayCafeChalkboard from '../../assets/environments/common_room/overlays/cafe_chalkboard.png';
import overlaySofaHorizBack from '../../assets/environments/common_room/overlays/sofa_horiz_back.png';
import overlaySofaVertArm from '../../assets/environments/common_room/overlays/sofa_vert_arm.png';
import overlayCoffeeTable from '../../assets/environments/common_room/overlays/coffee_table.png';
import overlayLoungePoufBotL from '../../assets/environments/common_room/overlays/lounge_pouf_bot_l.png';
import overlayLoungePoufBotR from '../../assets/environments/common_room/overlays/lounge_pouf_bot_r.png';
import overlayLoungePoufRight from '../../assets/environments/common_room/overlays/lounge_pouf_right.png';
import overlayPhotoBalloons from '../../assets/environments/common_room/overlays/photo_balloons.png';
import overlayPhotoSayCheeseCamera from '../../assets/environments/common_room/overlays/photo_saycheese_camera.png';
import overlayEntrancePillarLeft from '../../assets/environments/common_room/overlays/entrance_pillar_left.png';
import overlayEntrancePillarRight from '../../assets/environments/common_room/overlays/entrance_pillar_right.png';
import overlayLaptopDesk from '../../assets/environments/common_room/overlays/laptop_desk.png';
import overlayRoundTable from '../../assets/environments/common_room/overlays/round_table.png';
import overlayGiftShelves from '../../assets/environments/common_room/overlays/gift_shelves.png';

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

        // Foreground occlusion overlays extracted from common_room_bg.png
        this.load.image('overlay_birthday_table_top_chairs', overlayBirthdayTableTopChairs);
        this.load.image('overlay_birthday_table', overlayBirthdayTable);
        this.load.image('overlay_cafe_counter', overlayCafeCounter);
        this.load.image('overlay_cafe_chalkboard', overlayCafeChalkboard);
        this.load.image('overlay_sofa_horiz_back', overlaySofaHorizBack);
        this.load.image('overlay_sofa_vert_arm', overlaySofaVertArm);
        this.load.image('overlay_coffee_table', overlayCoffeeTable);
        this.load.image('overlay_lounge_pouf_bot_l', overlayLoungePoufBotL);
        this.load.image('overlay_lounge_pouf_bot_r', overlayLoungePoufBotR);
        this.load.image('overlay_lounge_pouf_right', overlayLoungePoufRight);
        this.load.image('overlay_photo_balloons', overlayPhotoBalloons);
        this.load.image('overlay_photo_saycheese_camera', overlayPhotoSayCheeseCamera);
        this.load.image('overlay_entrance_pillar_left', overlayEntrancePillarLeft);
        this.load.image('overlay_entrance_pillar_right', overlayEntrancePillarRight);
        this.load.image('overlay_laptop_desk', overlayLaptopDesk);
        this.load.image('overlay_round_table', overlayRoundTable);
        this.load.image('overlay_gift_shelves', overlayGiftShelves);
    }

    create() {
        this.createProceduralTextures();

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

    createProceduralTextures() {
        // Soft stepped pixel-art ground shadow (32x14) matching warm cozy palette
        const shadowGfx = this.make.graphics({ x: 0, y: 0, add: false });
        shadowGfx.fillStyle(0x2a1b2e, 0.35);
        shadowGfx.fillEllipse(16, 7, 30, 12);
        shadowGfx.fillStyle(0x2a1b2e, 0.45);
        shadowGfx.fillEllipse(16, 7, 22, 8);
        shadowGfx.generateTexture('player_shadow', 32, 14);
        shadowGfx.destroy();

        // Subtle pixel-art dust puff for footsteps (6x6)
        const dustGfx = this.make.graphics({ x: 0, y: 0, add: false });
        dustGfx.fillStyle(0xe8d5b7, 0.85);
        dustGfx.fillRect(1, 1, 4, 4);
        dustGfx.fillStyle(0xc9b08e, 0.7);
        dustGfx.fillRect(2, 0, 2, 1);
        dustGfx.fillRect(2, 5, 2, 1);
        dustGfx.fillRect(0, 2, 1, 2);
        dustGfx.fillRect(5, 2, 1, 2);
        dustGfx.generateTexture('footstep_dust', 6, 6);
        dustGfx.destroy();
    }
}
