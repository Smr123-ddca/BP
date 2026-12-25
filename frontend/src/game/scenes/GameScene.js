import Phaser from 'phaser';
import Player from '../entities/Player';
import InteractionSystem from '../systems/InteractionSystem';
import {
    COLLISION_DEBUG_COLORS,
    commonRoomCollision,
    commonRoomOverlays
} from '../config/commonRoomCollision';

export default class GameScene extends Phaser.Scene {
    constructor() {
        super('GameScene');
        this.staticDebugGraphics = null;
        this.playerDebugGraphics = null;
        this.showDebug = false;
    }

    create() {
        // 1. Setup World Bounds matching background asset exactly (1586 x 992)
        const worldWidth = 1586;
        const worldHeight = 992;
        this.physics.world.setBounds(0, 0, worldWidth, worldHeight);
        this.cameras.main.setBounds(0, 0, worldWidth, worldHeight);

        // Depth 0: Room background
        this.add.image(0, 0, 'common_room_bg').setOrigin(0, 0).setDepth(0);

        // 2. Setup Static Collision Group & Debug Graphics
        this.showDebug = false;
        this.collisionGroup = this.physics.add.staticGroup();
        this.staticDebugGraphics = this.add.graphics()
            .setDepth(1500)
            .setAlpha(0.75)
            .setVisible(false);
        this.playerDebugGraphics = this.add.graphics()
            .setDepth(1501)
            .setVisible(false);

        const addCollisionCategory = (category, items) => {
            const color = COLLISION_DEBUG_COLORS[category] ?? 0xff0000;
            this.staticDebugGraphics.lineStyle(2, color, 1);
            this.staticDebugGraphics.fillStyle(color, 0.14);

            items.forEach((obj) => {
                const rect = this.add.rectangle(
                    obj.x + obj.w / 2,
                    obj.y + obj.h / 2,
                    obj.w,
                    obj.h,
                    0x000000,
                    0
                );
                this.physics.add.existing(rect, true);
                this.collisionGroup.add(rect);

                this.staticDebugGraphics.fillRect(obj.x, obj.y, obj.w, obj.h);
                this.staticDebugGraphics.strokeRect(obj.x, obj.y, obj.w, obj.h);
            });
        };

        Object.entries(commonRoomCollision).forEach(([category, items]) => {
            addCollisionCategory(category, items);
        });

        // 3. Setup Y-sorted Foreground Furniture Overlays
        commonRoomOverlays.forEach((overlay) => {
            this.add.image(overlay.x, overlay.y, overlay.key)
                .setOrigin(0, 0)
                .setDepth(overlay.sortY);
        });

        // 4. Setup Player (Spawn in Entrance corridor)
        this.player = new Player(this, 785, 835);
        this.physics.add.collider(this.player, this.collisionGroup);

        // 5. Setup Camera follow
        this.cameras.main.startFollow(this.player, true, 0.1, 0.1);

        // 6. Setup interaction system for existing room targets
        this.interactionSystem = new InteractionSystem(this, this.player);

        // Photo Booth Approach
        this.interactionSystem.addInteractable(1220, 380, 65, () => {
            this.showUIText(1220, 350, 'Photo Booth Interaction');
        });

        // Cake Table Approach
        this.interactionSystem.addInteractable(790, 560, 65, () => {
            this.showUIText(790, 530, 'Cake Interaction');
        });

        // Setup F1 Debug binding (authoritative owner of debug state)
        this.boundHandleF1 = this.handleF1.bind(this);
        window.addEventListener('keydown', this.boundHandleF1);
        window.dispatchEvent(new CustomEvent('debug-mode-changed', {
            detail: { enabled: this.showDebug }
        }));
        this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
            window.removeEventListener('keydown', this.boundHandleF1);
        });
    }

    handleF1(e) {
        if (e.key === 'F1') {
            e.preventDefault();
            this.showDebug = !this.showDebug;
            if (this.staticDebugGraphics) {
                this.staticDebugGraphics.setVisible(this.showDebug);
            }
            if (this.playerDebugGraphics) {
                this.playerDebugGraphics.setVisible(this.showDebug);
                if (!this.showDebug) {
                    this.playerDebugGraphics.clear();
                }
            }
            window.dispatchEvent(new CustomEvent('debug-mode-changed', {
                detail: { enabled: this.showDebug }
            }));
            if (this.showDebug && this.player) {
                this.dispatchPlayerDebugState();
            }
        }
    }

    dispatchPlayerDebugState() {
        const isMovingAnim = this.player.anims && this.player.anims.isPlaying && this.player.anims.currentAnim;
        window.dispatchEvent(new CustomEvent('player-debug-state', {
            detail: {
                x: Math.round(this.player.x),
                y: Math.round(this.player.y),
                vx: Math.round(this.player.body.velocity.x),
                vy: Math.round(this.player.body.velocity.y),
                facing: this.player.facing,
                speed: this.player.speed,
                animation: isMovingAnim ? this.player.anims.currentAnim.key : `idle (${this.player.facing})`,
                frame: this.player.frame ? this.player.frame.name : -1
            }
        }));
    }

    showUIText(x, y, message) {
        const text = this.add.text(x, y, message, {
            fontFamily: 'monospace',
            fontSize: '14px',
            color: '#00ff00',
            backgroundColor: '#000000'
        }).setOrigin(0.5).setDepth(1300);
        this.time.delayedCall(1500, () => text.destroy());
    }

    update(time, delta) {
        this.player.update(time, delta);
        this.interactionSystem.update();

        if (this.showDebug) {
            if (this.playerDebugGraphics) {
                const body = this.player.body;
                this.playerDebugGraphics.clear();
                this.playerDebugGraphics.lineStyle(2, 0x00ff00, 1);
                this.playerDebugGraphics.fillStyle(0x00ff00, 0.25);
                this.playerDebugGraphics.fillRect(body.x, body.y, body.width, body.height);
                this.playerDebugGraphics.strokeRect(body.x, body.y, body.width, body.height);
                // Draw player origin/depth anchor point
                this.playerDebugGraphics.fillStyle(0xffffff, 1);
                this.playerDebugGraphics.fillCircle(this.player.x, this.player.y, 2);
            }
            this.dispatchPlayerDebugState();
        }
    }
}
