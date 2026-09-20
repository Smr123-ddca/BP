import Phaser from 'phaser';
import Player from '../entities/Player';
import InteractionSystem from '../systems/InteractionSystem';
import { commonRoomCollision } from '../config/commonRoomCollision';

export default class GameScene extends Phaser.Scene {
    constructor() {
        super('GameScene');
        this.debugGraphics = null;
        this.showDebug = false;
    }

    create() {
        // 1. Setup World Bounds matching background asset exactly
        const worldWidth = 1586;
        const worldHeight = 992;
        this.physics.world.setBounds(0, 0, worldWidth, worldHeight);
        this.cameras.main.setBounds(0, 0, worldWidth, worldHeight);

        // Render Background
        this.add.image(0, 0, 'common_room_bg').setOrigin(0, 0).setDepth(0);

        // Setup Collision Group
        this.collisionGroup = this.physics.add.staticGroup();
        this.debugGraphics = this.add.graphics().setDepth(100).setAlpha(0.6).setVisible(false);
        this.debugGraphics.lineStyle(2, 0xff0000, 1);

        const addCollisionRect = (obj) => {
            // physics bodies map from center by default if we use add.rectangle
            const rect = this.add.rectangle(obj.x + obj.w / 2, obj.y + obj.h / 2, obj.w, obj.h, 0x000000, 0);
            this.physics.add.existing(rect, true); // true = isStatic
            this.collisionGroup.add(rect);
            this.debugGraphics.strokeRect(obj.x, obj.y, obj.w, obj.h);
        };

        commonRoomCollision.walls.forEach(addCollisionRect);
        commonRoomCollision.furniture.forEach(addCollisionRect);

        // 2. Setup Player (Spawn at Entrance approx X:750, Y:900)
        this.player = new Player(this, 750, 900);
        this.physics.add.collider(this.player, this.collisionGroup);

        // 3. Setup Camera follow - restrict explicitly to the bounds
        this.cameras.main.startFollow(this.player, true, 0.1, 0.1);

        // 4. Setup interaction system
        this.interactionSystem = new InteractionSystem(this, this.player);

        // Setup interaction targets on walkable floors adjacent to objects
        // Photo Booth Approach
        this.interactionSystem.addInteractable(860 + 90, 220 + 160, 60, () => {
            this.showUIText(860 + 90, 220 + 140, 'Photo Booth Interaction');
        });

        // Cake Table Approach
        this.interactionSystem.addInteractable(670 + 110, 460 + 150, 60, () => {
            this.showUIText(670 + 110, 460 + 130, 'Cake Interaction');
        });

        // 5. Placeholders for NPCs on Walkable areas
        const npcPositions = [
            { x: 300, y: 400 },
            { x: 1300, y: 500 },
            { x: 1000, y: 700 }, // Lounge area approach
            { x: 500, y: 750 },
            { x: 800, y: 650 }
        ];

        npcPositions.forEach((pos, idx) => {
            const npc = this.add.rectangle(pos.x, pos.y, 40, 40, 0x00ffff).setDepth(8);
            this.physics.add.existing(npc, true);
            this.physics.add.collider(this.player, npc);
            this.interactionSystem.addInteractable(pos.x, pos.y + 40, 50, () => {
                this.showUIText(pos.x, pos.y - 20, `Talking to NPC ${idx + 1}`);
            });
        });

        // Setup F1 Debug binding locally for canvas rendering logic
        window.addEventListener('keydown', this.handleF1.bind(this));
    }

    handleF1(e) {
        if (e.key === 'F1') {
            this.showDebug = !this.showDebug;
            if (this.debugGraphics) {
                this.debugGraphics.setVisible(this.showDebug);
            }
        }
    }

    showUIText(x, y, message) {
        const text = this.add.text(x, y, message, {
            fontFamily: 'monospace', fontSize: '14px', color: '#00ff00', backgroundColor: '#000000'
        }).setOrigin(0.5).setDepth(200);
        this.time.delayedCall(1500, () => text.destroy());
    }

    update() {
        this.player.update();
        this.interactionSystem.update();

        window.dispatchEvent(new CustomEvent('player-debug-state', {
            detail: {
                x: Math.round(this.player.x),
                y: Math.round(this.player.y),
                facing: this.player.facing,
                speed: this.player.speed,
                animation: this.player.anims && this.player.anims.currentAnim ? this.player.anims.currentAnim.key : 'none',
                frame: this.player.frame ? this.player.frame.name : -1
            }
        }));
    }
}
