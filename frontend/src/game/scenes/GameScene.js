import Phaser from 'phaser';
import Player from '../entities/Player';
import InteractionSystem from '../systems/InteractionSystem';
import { gameState } from '../state/gameState';

export default class GameScene extends Phaser.Scene {
    constructor() {
        super('GameScene');
    }

    create() {
        // 1. Setup World
        const worldWidth = 2000;
        const worldHeight = 2000;
        this.physics.world.setBounds(0, 0, worldWidth, worldHeight);
        this.cameras.main.setBounds(0, 0, worldWidth, worldHeight);

        // Draw an unmistakable visible background (dark green instead of grey)
        this.cameras.main.setBackgroundColor('#004400');

        // Draw some environment grid so we have a frame of reference when moving
        this.drawGrid(worldWidth, worldHeight);

        // 2. Setup Player
        this.player = new Player(this, worldWidth / 2, worldHeight / 2);

        // 3. Setup Camera follow
        this.cameras.main.startFollow(this.player, true, 0.1, 0.1);

        // 4. Setup Interaction System
        this.interactionSystem = new InteractionSystem(this, this.player);
        this.interactionSystem.addInteractable(worldWidth / 2 + 100, worldHeight / 2, 60, () => {
            console.log('Interaction triggered!');
            // For visual feedback
            const text = this.add.text(worldWidth / 2 + 100, worldHeight / 2 - 20, 'Interaction triggered', {
                fontFamily: 'monospace', fontSize: '14px', color: '#00ff00'
            }).setOrigin(0.5);
            this.time.delayedCall(1500, () => text.destroy());
        });
    }

    update() {
        this.player.update();
        this.interactionSystem.update();

        // Export simplified positional data out to the React App for debug view
        // Rather than Redux, dispatch a custom DOM event.
        window.dispatchEvent(new CustomEvent('player-debug-state', {
            detail: {
                x: Math.round(this.player.x),
                y: Math.round(this.player.y),
                facing: this.player.facing,
                speed: this.player.speed
            }
        }));
    }

    drawGrid(width, height) {
        const graphics = this.add.graphics();
        graphics.lineStyle(2, 0x00ff00, 1);

        // Draw grid lines
        const gridSize = 100;
        for (let x = 0; x <= width; x += gridSize) {
            graphics.moveTo(x, 0);
            graphics.lineTo(x, height);
        }
        for (let y = 0; y <= height; y += gridSize) {
            graphics.moveTo(0, y);
            graphics.lineTo(width, y);
        }
        graphics.strokePath();

        // Outer boundary
        graphics.lineStyle(8, 0xff0000, 1);
        graphics.strokeRect(0, 0, width, height);
    }
}
