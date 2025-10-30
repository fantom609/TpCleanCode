export const resultDicesCalculation = (rolls) => {

    for(let i = 0; i < rolls.length; i++) {
        const counts = new Map();

        for (const dice of rolls[i]) {
            counts.set(dice, (counts.get(dice) || 0) + 1);
        }

        let hasThree = false;
        let hasTwo = false;

        for (const count of counts.values()) {
            if (count === 4) return 35;
            if (count === 3) hasThree = true;
            if (count === 2) hasTwo = true;
            if (count === 5) return 50;
        }

        const sorted = [...new Set(rolls[i])].sort((a, b) => a - b);
        if (
            sorted.length === 5 &&
            sorted[4] - sorted[0] === 4
        ) {
            return 40;
        }

        if (hasThree && hasTwo) return 30;
        if (hasThree) return 28;
    }
}