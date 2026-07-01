const Calculator = require("../src/Calculator.js");

describe("Calculator", () => {
    let calc = null;
    beforeEach(() => {
        calc = new Calculator();
    });

    test("Adds two numbers", () => {
        expect(calc.add(3, 9)).toBe(12);
        expect(calc.add(3, -10)).toBe(-7);
        expect(calc.add(0, 0)).toBe(0);
    });

    test("Substracts two numbers", () => {
        expect(calc.substract(3, 9)).toBe(-6);
        expect(calc.substract(3, -10)).toBe(13);
        expect(calc.substract(0, 0)).toBe(0);
    });

    test("Multiplies two numbers", () => {
        expect(calc.multiply(3, 9)).toBe(27);
        expect(calc.multiply(3, -10)).toBe(-30);
        expect(calc.multiply(10, 0)).toBe(0);
    });

    test("Devides two numbers", () => {
        expect(calc.devide(3, 9)).toBe(0.333333333333333333);
        expect(calc.devide(3, -10)).toBe(-0.3);
        expect(() => calc.devide(10, 0)).toThrow("Can not devide by 0");
    });
});
