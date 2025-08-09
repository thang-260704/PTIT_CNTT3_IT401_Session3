"use strict";
(() => {
    let input = "banana";
    function removeWord(input = ""): string {
        let result = "";
        let seen = new Set();
        for (let char of input) {
            if (!seen.has(char)) {
                seen.add(char);
                result += char;
            }
        }
        return result;
    }
    console.log(removeWord(input));
})();