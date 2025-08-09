"use strict";
(() => {
    function parseNumber(input) {
        const num = typeof input === "string" ? parseFloat(input) : input;
        return isNaN(num) ? null : num;
    }
    function Addition(a, b) {
        const numA = parseNumber(a);
        const numB = parseNumber(b);
        if (numA === null || numB === null) {
            return `khong hop le`;
        }
        return numA + numB;
    }
    function Subtraction(a, b) {
        const numA = parseNumber(a);
        const numB = parseNumber(b);
        if (numA === null || numB === null) {
            return `khong hop le`;
        }
        return numA - numB;
    }
    function Multiplication(a, b) {
        const numA = parseNumber(a);
        const numB = parseNumber(b);
        if (numA === null || numB === null) {
            return `khong hop le`;
        }
        return numA * numB;
    }
    function Division(a, b) {
        const numA = parseNumber(a);
        const numB = parseNumber(b);
        if (numA === null || numB === null) {
            return `khong hop le`;
        }
        if (numB === 0) {
            return `Khong the chia cho 0`;
        }
        return numA / numB;
    }
})();
