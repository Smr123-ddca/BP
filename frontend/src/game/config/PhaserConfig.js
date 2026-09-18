import Phaser from 'phaser';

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
