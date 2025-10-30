import { describe, expect, it } from "vitest";

import { resultDicesCalculation } from "./index";
describe('Yans test', () => {

    it('pass 3 dice have the same value return 28', () => {
        expect(resultDicesCalculation([[2,2,2,4,5], [2,3,4,8,4]])).toBe(28);
    })

    it('pass 4 dice have the same value return 35', () => {
        expect(resultDicesCalculation([[2,2,2,2,5], [2,3,4,8,4]])).toBe(35);
    })

    it('pass 3 dice have the same and 2 dice have the same value return 30', () => {
        expect(resultDicesCalculation([[2,2,2,4,4], [2,3,4,8,4]])).toBe(30);
    })

    it('takes 5 dice whose values follow each other and returns 40', () => {
        expect(resultDicesCalculation([[1,2,3,4,5], [2,3,4,8,4]])).toBe(40);
    })

    it('pass 5 dice have the same value return 35', () => {
        expect(resultDicesCalculation([[1,1,1,1,1], [2,3,4,8,4]])).toBe(50);
    })

    it('no figure', () => {
        expect(resultDicesCalculation([[1,3,3,4,6], [2,3,4,8,4]])).toBe(17);
    })
})