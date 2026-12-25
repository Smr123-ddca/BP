import Phaser from 'phaser';

// Shared character scale (~18% larger than 0.22) so all characters & future NPCs stay proportional
export const CHARACTER_SCALE = 0.26;

const createPhaserConfig = (parent) => {
    return {
        type: Phaser.AUTO,
        parent: parent,
        width: 960,
        height: 640,
        pixelArt: true, // Prevents blurring when scaling
        scale: {
            mode: Phaser.Scale.FIT,
            autoCenter: Phaser.Scale.CENTER_BOTH
        },
        physics: {
            default: 'arcade',
            arcade: {
                gravity: { y: 0 },
                debug: false
            }
        }
        // We will add scene configuration via the Game component
    };
};

export default createPhaserConfig;
