// Simple interaction foundation
import Phaser from 'phaser';

export default class InteractionSystem {
    constructor(scene, player) {
        this.scene = scene;
        this.player = player;
        this.interactables = []; // { x, y, radius, onInteract }

        // UI indicator (kept at high fixed depth, separate from Y-sorted world objects)
        this.indicator = scene.add.text(0, 0, '[E] Interact', {
            fontFamily: 'monospace',
            fontSize: '12px',
            color: '#ffffff',
            backgroundColor: '#000000',
            padding: { x: 4, y: 2 }
        }).setOrigin(0.5).setDepth(1200).setVisible(false);

        this.currentInteractable = null;

        // Interaction key
        this.interactKey = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E);
        this.interactKey.on('down', this.handleInteract, this);

        // Clean up listeners when the scene shuts down
        scene.events.once(Phaser.Scenes.Events.SHUTDOWN, this.destroy, this);
    }

    addInteractable(x, y, radius, onInteract) {
        this.interactables.push({ x, y, radius, onInteract });
    }

    update() {
        let closest = null;
        let minDist = Infinity;

        for (const obj of this.interactables) {
            const dist = Phaser.Math.Distance.Between(this.player.x, this.player.y, obj.x, obj.y);
            if (dist <= obj.radius && dist < minDist) {
                minDist = dist;
                closest = obj;
            }
        }

        if (closest) {
            this.currentInteractable = closest;
            this.indicator.setPosition(closest.x, closest.y - 30);
            this.indicator.setVisible(true);
        } else {
            this.currentInteractable = null;
            this.indicator.setVisible(false);
        }
    }

    handleInteract() {
        if (this.currentInteractable) {
            this.currentInteractable.onInteract();
        }
    }

    destroy() {
        if (this.interactKey) {
            this.interactKey.off('down', this.handleInteract, this);
            this.interactKey = null;
        }
        if (this.indicator) {
            this.indicator.destroy();
            this.indicator = null;
        }
        this.interactables = [];
        this.currentInteractable = null;
    }
}
