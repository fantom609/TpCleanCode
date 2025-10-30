export const resultDicesCalculation = (rolls) => {

    for(let i = 0; i < rolls.length; i++) {
        const counts = new Map();

        for (const dice of rolls[i]) {
            counts.set(dice, (counts.get(dice) || 0) + 1);
            if (counts.get(dice) === 3) return 28;
        }

        for (const dice of rolls[i]) {
            counts.set(dice, (counts.get(dice) || 0) + 1);
            if (counts.get(dice) === 4) return 35;
        }
    }
}