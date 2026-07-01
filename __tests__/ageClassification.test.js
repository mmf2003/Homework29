const ageClassification = require("../src/ageClassification");

describe("Age classification", () => {
    test("Age less than 0", () => {
        expect(ageClassification(-1)).toBeNull();
        expect(ageClassification(0)).toBeNull();
    });

    test("Returns Childhood", () => {
        expect(ageClassification(1)).toBe("Дитинство");
        expect(ageClassification(24)).toBe("Дитинство");
    });

    test("Returns Youth", () => {
        expect(ageClassification(24.01)).toBe("Молодість");
        expect(ageClassification(44)).toBe("Молодість");
    });

    test("Returns Maturity", () => {
        expect(ageClassification(44.01)).toBe("Зрілість");
        expect(ageClassification(65)).toBe("Зрілість");
    });

    test("Returns Old age", () => {
        expect(ageClassification(65.1)).toBe("Старість");
        expect(ageClassification(75)).toBe("Старість");
    });

    test("Returns Longevity", () => {
        expect(ageClassification(75.01)).toBe("Довголіття");
        expect(ageClassification(90)).toBe("Довголіття");
    });

    test("Returns Record", () => {
        expect(ageClassification(90.01)).toBe("Рекорд");
        expect(ageClassification(122)).toBe("Рекорд");
    });

    test("Age greater than 122", () => {
        expect(ageClassification(122.01)).toBeNull();
        expect(ageClassification(150)).toBeNull();
    });
});
