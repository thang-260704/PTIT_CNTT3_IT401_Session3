"use strict";
(() => {
    let firstName1 = "john";
    let lastName = "doe";
    function upperCase(word = ""): string {
        if (word.length === 0) {
            return "";
        }
        else {
            return word.charAt(0).toUpperCase() + word.slice(1);
        }
    }
    let fullName = upperCase(firstName1) + " " + upperCase(lastName);
    console.log(fullName);
})();