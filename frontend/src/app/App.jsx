import { useState, useEffect } from 'react';
import GameContainer from '../components/GameContainer';

function App() {
    const [debugMode, setDebugMode] = useState(false);
    const [playerState, setPlayerState] = useState({
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        facing: 'down',
        speed: 160,
        animation: 'none',
        frame: 0
    });

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'F1') {
                e.preventDefault();
                setDebugMode((prev) => !prev);
            }
        };

        const handlePlayerState = (e) => {
            setPlayerState(e.detail);
        };

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('player-debug-state', handlePlayerState);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('player-debug-state', handlePlayerState);
        };
    }, []);

    return (
        <div className="app-shell">
            <GameContainer />

            {debugMode && (
                <div className="debug-layer">
                    <h3>DEV MODE</h3>
                    <p>PLAYER: TANISHA</p>
                    <p>Scene: GameScene</p>
                    <p>Player X: {playerState.x}</p>
                    <p>Player Y: {playerState.y}</p>
                    <p>Velocity: ({playerState.vx}, {playerState.vy})</p>
                    <p>Facing: {playerState.facing.toUpperCase()}</p>
                    <p>Speed: {playerState.speed}</p>
                    <p>Animation: {playerState.animation}</p>
                    <p>Frame: {playerState.frame}</p>
                    <p>Viewport: 960 × 640</p>
                </div>
            )}
        </div>
    );
}

export default App;
