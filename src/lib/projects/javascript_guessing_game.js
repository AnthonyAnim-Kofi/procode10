
// Welcome to "Guess the Number" (Simulated)
// This script demonstrates a binary search algorithm to guess a number.

function simulateGuessTheNumber() {
    // --- Configuration ---
    // The number the computer will try to guess.
    // Change this value to see the algorithm work with different numbers!
    const targetNumber = 42;

    // The range of possible numbers.
    const minRange = 1;
    const maxRange = 100;

    // --- Game State ---
    let low = minRange;
    let high = maxRange;
    let guess = -1;
    let guessCount = 0;

    // --- Introduction ---
    console.log("Welcome to the 'Guess the Number' Simulation!");
    console.log(`The computer will try to guess your secret number, which is ${targetNumber}.`);
    console.log(`It will use a binary search algorithm between ${minRange} and ${maxRange}.`);
    console.log("---");

    // --- Main Game Loop (Binary Search) ---
    // The loop continues as long as our search range is valid.
    while (low <= high) {
        guessCount++;

        // Make a guess in the middle of the current range.
        // Math.floor() ensures we get a whole number.
        guess = Math.floor((low + high) / 2);

        console.log(`Guess #${guessCount}: Is it ${guess}?`);

        // --- Check the guess ---
        if (guess === targetNumber) {
            console.log(`\nYes! The number is ${guess}.`);
            console.log(`The computer found the number in ${guessCount} guesses.`);
            console.log("Binary search is very efficient!");
            break; // Exit the loop, the game is won.
        } else if (guess < targetNumber) {
            console.log("...Result: Too low. The number must be higher.");
            // If the guess is too low, we eliminate the lower half of the range.
            // The new 'low' becomes one more than the guess.
            low = guess + 1;
        } else {
            console.log("...Result: Too high. The number must be lower.");
            // If the guess is too high, we eliminate the upper half of the range.
            // The new 'high' becomes one less than the guess.
            high = guess - 1;
        }
        console.log(`New search range: ${low} to ${high}\n`);
    }

    // --- Edge Case: Number not found ---
    // This should not happen if the targetNumber is within the defined range.
    if (guess !== targetNumber) {
        console.log("\nIt seems the number was not found within the specified range.");
        console.log("Please ensure the target number is between " + minRange + " and " + maxRange + ".");
    }
}

// --- Run the simulation ---
simulateGuessTheNumber();
