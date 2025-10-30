import { describe, expect, it } from "vitest";

import {calculateDiceScore, resultsForAllRolls} from "./index";
describe('Yans test', () => {

    it('pass 3 dice have the same value return 28', () => {
        expect(calculateDiceScore([2,2,2,4,5])).toBe(28);
    })

    it('pass 4 dice have the same value return 35', () => {
        expect(calculateDiceScore([2,2,2,2,5])).toBe(35);
    })

    it('pass 3 dice have the same and 2 dice have the same value return 30', () => {
        expect(calculateDiceScore([2,2,2,4,4])).toBe(30);
    })

    it('takes 5 dice whose values follow each other and returns 40', () => {
        expect(calculateDiceScore([1,2,3,4,5])).toBe(40);
    })

    it('pass 5 dice have the same value return 35', () => {
        expect(calculateDiceScore([1,1,1,1,1])).toBe(50);
    })

    it('no figure', () => {
        expect(calculateDiceScore([1,3,3,4,6])).toBe(17);
    })

    it.each([
        [[[1,1,1,1,1],[1,3,3,4,6]], 67],
        [[[1,1,1,1,1],[2,2,2,4,4]], 80],
        [[[2,2,2,2,5],[2,2,2,2,5]], 70],
        [[[1,2,3,4,5],[2,2,2,4,4]], 70],
    ])("add results value %s results %s", (input, output) => {
        expect(resultsForAllRolls(input)).toBe(output)
    })
})