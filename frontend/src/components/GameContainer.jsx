import React, { useEffect, useRef } from 'react';
import Phaser from 'phaser';
import createPhaserConfig from '../game/config/PhaserConfig';
import BootScene from '../game/scenes/BootScene';
import GameScene from '../game/scenes/GameScene';

const GameContainer = () => {
    const gameContainerRef = useRef(null);
    const gameRef = useRef(null);

    useEffect(() => {
        // Only initialize the game if it hasn't been already
        if (!gameRef.current && gameContainerRef.current) {
            const config = createPhaserConfig(gameContainerRef.current);

            // Inject scenes into the config
            config.scene = [BootScene, GameScene];

            // Initialize Phaser
            gameRef.current = new Phaser.Game(config);
        }

        // Cleanup when component unmounts
        return () => {
            if (gameRef.current) {
                gameRef.current.destroy(true);
                gameRef.current = null;
            }
        };
    }, []);

    return (
        <div id="game-container" className="game-container" ref={gameContainerRef}>
            {/* Phaser will automatically inject the canvas here */}
        </div>
    );
};

export default GameContainer;
