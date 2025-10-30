const YAMS_VALUE = 5
const FOUR_SAME_VALUE = 4
const THREE_SAME_VALUE = 3
const PAIR_VALUE = 2

const YAMS_POINT = 50
const FOUR_SAME_VALUE_POINT = 35
const THREE_SAME_VALUE_POINT = 28
const THREE_SAME_AND_PAIR_VALUE_POINT = 30

const getCombination = (roll) => {
    const frequency = new Map();
    for (const dice of roll) {
        frequency.set(dice, (frequency.get(dice) || 0) + 1);
    }

    const sorted = [...new Set(roll)].sort((a, b) => a - b);

    const values = [...frequency.values()];
    const hasThree = values.includes(THREE_SAME_VALUE);
    const hasTwo = values.includes(PAIR_VALUE);

    if (values.includes(YAMS_VALUE)) return 'YAMS';
    if (values.includes(FOUR_SAME_VALUE)) return 'FOUR_SAME';
    if (sorted.length === 5 && sorted[4] - sorted[0] === 4) return 'STRAIGHT';
    if (hasThree && hasTwo) return 'FULL';
    if (hasThree) return 'THREE_SAME';

    return 'NONE';
};

export const calculateDiceScore = (roll) => {
        const combination = getCombination(roll);

        switch (combination) {
            case 'YAMS': return YAMS_POINT;
            case 'FOUR_SAME': return FOUR_SAME_VALUE_POINT;
            case 'FULL': return THREE_SAME_AND_PAIR_VALUE_POINT;
            case 'THREE_SAME': return THREE_SAME_VALUE_POINT;
            case 'STRAIGHT': return 40;
            case 'NONE': return roll.reduce((a, b) => a + b, 0);
        }
};

export const resultsForAllRolls = (rolls) => {
    let score = 0;
    for (const roll of rolls) {
        score += calculateDiceScore(roll);
    }
    return score;
};