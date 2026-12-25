// Simple interaction foundation
import Phaser from 'phaser';

export default class InteractionSystem {
    constructor(scene, player) {
        this.scene = scene;
        this.player = player;
        this.interactables = []; // { x, y, radius, onInteract, graphic }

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
    }

    addInteractable(x, y, radius, onInteract) {
        const graphic = this.scene.add.rectangle(x, y, 40, 40, 0xff9900).setVisible(false);
        graphic.setDepth(5);
        const label = this.scene.add.text(x, y - 10, '?', {
            fontFamily: 'monospace',
            fontSize: '24px',
            color: '#ffffff',
            align: 'center'
        }).setOrigin(0.5).setDepth(6).setVisible(false);
        this.interactables.push({ x, y, radius, onInteract, graphic, label });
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
}
