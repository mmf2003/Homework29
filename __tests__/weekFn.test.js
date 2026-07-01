const weekFn = require("../src/weekFn");

describe("Week function", () => {
    test("Returns Monday", () => {
        expect(weekFn(1)).toBe("Понеділок");
    });

    test("Returns Tuesday", () => {
        expect(weekFn(2)).toBe("Вівторок");
    });

    test("Returns Wednesday", () => {
        expect(weekFn(3)).toBe("Середа");
    });

    test("Returns Thursday", () => {
        expect(weekFn(4)).toBe("Четвер");
    });

    test("Returns Friday", () => {
        expect(weekFn(5)).toBe("П'ятниця");
    });

    test("Returns Saturday", () => {
        expect(weekFn(6)).toBe("Субота");
    });

    test("Returns Sunday", () => {
        expect(weekFn(7)).toBe("Неділя");
    });

    test("Returns null for invalid values", () => {
        expect(weekFn(9)).toBeNull();
        expect(weekFn(1.5)).toBeNull();
        expect(weekFn("2")).toBeNull();
    });
});
