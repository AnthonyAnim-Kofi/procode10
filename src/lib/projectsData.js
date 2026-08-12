
import pythonCode from './projects/python_adventure.py?raw';
import jsCode from './projects/javascript_guessing_game.js?raw';

export const projects = [
  {
    id: 'python-adventure',
    language: 'Python',
    title: 'The Quest for the Golden Key',
    description: 'A classic text-based adventure game. Explore rooms, find items, and unlock the treasure. This project demonstrates dictionaries, loops, and conditional logic.',
    code: pythonCode,
  },
  {
    id: 'js-guessing-game',
    language: 'JavaScript',
    title: 'Guess the Number (AI Simulation)',
    description: 'A simulation of the classic "Guess the Number" game where the computer uses a binary search algorithm to find a number. It showcases loops and a fundamental search algorithm.',
    code: jsCode,
  },
  // We will add more projects here...
];
