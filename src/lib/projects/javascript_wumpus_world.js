// Welcome to Wumpus World - A Console-Based AI Simulation
// This script demonstrates a simple AI agent navigating a dangerous world.

// --- Helper Functions and Constants ---
const SIZE = 4; // The world is a 4x4 grid
const ACTIONS = ['move', 'shoot'];

// --- The World Class ---
// Manages the state of the game world (Wumpus, pits, gold)
class WumpusWorld {
    constructor() {
        this.agentPos = { x: 0, y: 0 };
        this.agentHasGold = false;
        this.wumpusPos = this.getRandomPosition();
        this.goldPos = this.getRandomPosition([this.wumpusPos]);
        this.pits = [this.getRandomPosition([this.wumpusPos, this.goldPos])];
        this.wumpusAlive = true;
    }

    // Get a random position, avoiding existing object positions
    getRandomPosition(exclude = []) {
        let pos;
        do {
            pos = { x: Math.floor(Math.random() * SIZE), y: Math.floor(Math.random() * SIZE) };
        } while (pos.x === 0 && pos.y === 0 || exclude.some(p => p.x === pos.x && p.y === pos.y));
        return pos;
    }

    // Get perceptions for the agent at its current position
    getPercepts() {
        const percepts = { stench: false, breeze: false, glitter: false, bump: false, scream: false };
        const { x, y } = this.agentPos;

        // Check for glitter (gold)
        if (x === this.goldPos.x && y === this.goldPos.y) {
            percepts.glitter = true;
        }

        // Check for stench (Wumpus)
        const neighbors = this.getNeighbors(x, y);
        if (neighbors.some(n => n.x === this.wumpusPos.x && n.y === this.wumpusPos.y)) {
            percepts.stench = true;
        }

        // Check for breeze (pits)
        if (neighbors.some(n => this.pits.some(p => p.x === n.x && p.y === n.y))) {
            percepts.breeze = true;
        }

        return percepts;
    }

    // Get neighboring cells
    getNeighbors(x, y) {
        const neighbors = [];
        if (x > 0) neighbors.push({ x: x - 1, y });
        if (x < SIZE - 1) neighbors.push({ x: x + 1, y });
        if (y > 0) neighbors.push({ x, y: y - 1 });
        if (y < SIZE - 1) neighbors.push({ x, y: y + 1 });
        return neighbors;
    }

    // Execute an action from the agent
    executeAction(action) {
        if (action.type === 'move') {
            this.agentPos = action.pos;
            console.log(`Agent moves to (${this.agentPos.x}, ${this.agentPos.y}).`);
            // Check for game over conditions
            if (this.pits.some(p => p.x === this.agentPos.x && p.y === this.agentPos.y)) {
                return { gameOver: true, message: "Agent fell into a pit! Game Over." };
            }
            if (this.wumpusAlive && this.agentPos.x === this.wumpusPos.x && this.agentPos.y === this.wumpusPos.y) {
                return { gameOver: true, message: "Agent was eaten by the Wumpus! Game Over." };
            }
        } else if (action.type === 'grab') {
            if (this.agentPos.x === this.goldPos.x && this.agentPos.y === this.goldPos.y) {
                this.agentHasGold = true;
                console.log("Agent grabs the gold!");
            }
        }
        return { gameOver: false };
    }
}

// --- The Agent Class ---
// Contains the AI logic to make decisions
class Agent {
    constructor(world) {
        this.world = world;
        this.knowledge = Array(SIZE).fill(null).map(() => Array(SIZE).fill('?'));
        this.visited = Array(SIZE).fill(null).map(() => Array(SIZE).fill(false));
        this.path = [{ x: 0, y: 0 }];
        this.markSafe(0, 0);
    }

    markSafe(x, y) {
        if (this.knowledge[x][y] === '?') {
            this.knowledge[x][y] = 'S'; // Mark as Safe
        }
    }

    // The main decision-making loop
    chooseAction() {
        const currentPos = this.world.agentPos;
        this.visited[currentPos.x][currentPos.y] = true;
        const percepts = this.world.getPercepts();

        console.log(`Percepts at (${currentPos.x}, ${currentPos.y}): ${JSON.stringify(percepts)}`);

        if (percepts.glitter) {
            return { type: 'grab' };
        }

        // Update knowledge based on percepts
        const neighbors = this.world.getNeighbors(currentPos.x, currentPos.y);
        if (!percepts.stench && !percepts.breeze) {
            neighbors.forEach(n => this.markSafe(n.x, n.y));
            console.log(`No danger perceived. Marking neighbors as safe.`);
        }

        // Find a safe, unvisited neighbor to move to
        const safeNeighbors = neighbors.filter(n => this.knowledge[n.x][n.y] === 'S' && !this.visited[n.x][n.y]);

        if (safeNeighbors.length > 0) {
            const nextMove = safeNeighbors[0];
            this.path.push(nextMove);
            return { type: 'move', pos: nextMove };
        }

        // If no safe unvisited neighbors, backtrack
        if (this.path.length > 1) {
            console.log("No safe options. Backtracking...");
            this.path.pop();
            const lastPos = this.path[this.path.length-1];
            return { type: 'move', pos: lastPos };
        }

        // If all else fails, it's trapped.
        return { type: 'give_up' };
    }
}

// --- Main Simulation ---
function runSimulation() {
    console.log("--- Wumpus World Simulation ---");
    const world = new WumpusWorld();
    const agent = new Agent(world);

    console.log("Initial World State (for debugging):");
    console.log("Wumpus at:", world.wumpusPos);
    console.log("Gold at:", world.goldPos);
    console.log("Pits at:", world.pits);
    console.log("---------------------------------");

    let maxSteps = 50;
    let result = {};
    while (maxSteps-- > 0) {
        const action = agent.chooseAction();
        if (action.type === 'give_up') {
            console.log("Agent is trapped and gives up.");
            break;
        }

        result = world.executeAction(action);
        if (result.gameOver) {
            console.log(result.message);
            break;
        }

        if (world.agentHasGold && world.agentPos.x === 0 && world.agentPos.y === 0) {
            console.log("Agent returned to the entrance with the gold! VICTORY!");
            break;
        }
        console.log(""); // Newline for readability
    }

    if (maxSteps <= 0) {
        console.log("Simulation ended: Maximum steps reached.");
    }
}

runSimulation();
