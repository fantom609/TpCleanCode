const YAMS_VALUE = 5
const FOUR_SAME_VALUE = 4
const THREE_SAME_VALUE = 3
const PAIR_VALUE = 2

const YAMS_POINT = 50
const FOUR_SAME_VALUE_POINT = 35
const THREE_SAME_VALUE_POINT = 28
const THREE_SAME_AND_PAIR_VALUE_POINT = 30

export const resultDicesCalculation = (rolls) => {

    for(let i = 0; i < rolls.length; i++) {
        const counts = new Map();
        const roll = rolls[i];
        for (const dice of roll) {
            counts.set(dice, (counts.get(dice) || 0) + 1);
        }

        let hasThree = false;
        let hasTwo = false;

        for (const count of counts.values()) {
            if (count === FOUR_SAME_VALUE) return FOUR_SAME_VALUE_POINT;
            if (count === THREE_SAME_VALUE) hasThree = true;
            if (count === PAIR_VALUE) hasTwo = true;
            if (count === YAMS_VALUE) return YAMS_POINT;
        }

        const sorted = [...new Set(roll)].sort((a, b) => a - b);
        if (
            sorted.length === 5 &&
            sorted[4] - sorted[0] === 4
        ) {
            return 40;
        }

        if (hasThree && hasTwo) return THREE_SAME_AND_PAIR_VALUE_POINT;
        if (hasThree) return THREE_SAME_VALUE_POINT;

        return rolls[i].reduce((a, b) => a + b, 0);
    }
}