class Calculator {
    add(a, b) {
        return a + b;
    }

    substract(a, b) {
        return a - b;
    }

    devide(a, b) {
        if (b === 0) {
            throw new Error("Can not devide by 0");
        }
        return a / b;
    }

    multiply(a, b) {
        return a * b;
    }
}

module.exports = Calculator;
