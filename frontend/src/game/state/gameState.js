// A simple foundation for central game state
// This can be expanded into a proper state manager, class, or context provider as the game grows.

export const defaultGameState = {
    charactersInteracted: [],
    miniGamesCompleted: [],
    rewardsUnlocked: [],
    giftsOpened: 0,
    photos: [],
    finalGatheringUnlocked: false,
    photoBoothUnlocked: false
};

class GameStateManager {
    constructor() {
        this.state = { ...defaultGameState };
        this.listeners = new Set();
    }

    getState() {
        return this.state;
    }

    updateState(key, value) {
        if (this.state.hasOwnProperty(key)) {
            this.state[key] = value;
            this.notifyListeners();
        }
    }

    subscribe(listener) {
        this.listeners.add(listener);
        return () => this.listeners.delete(listener);
    }

    notifyListeners() {
        this.listeners.forEach(listener => listener(this.state));
    }

    reset() {
        this.state = { ...defaultGameState };
        this.notifyListeners();
    }
}

export const gameState = new GameStateManager();
