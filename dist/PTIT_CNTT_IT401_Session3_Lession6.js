"use strict";
(() => {
    let number1 = 10;
    let number2 = 2;
    let number3 = number1 + number2;
    console.log(number3);
    number3 = number1 - number2;
    console.log(number3);
    number3 = number1 * number2;
    console.log(number3);
    number3 = number1 / number2;
    console.log(number3);
    let number4 = "10";
    let number5 = true;
    let result = number4 + number5;
    console.log(result);
    /*
        Giai thich:
        number4 la chuoi "10"
        number5 la boolean true
        khi thuc hien phep cong "10" + true
            -> typescript se ep kieu boolean ve string
            -> true -> "true"
            -> "10" + true -> "10" + "true" = "10true"
        Day la hanh vi ep kieu tu dong trong js
    */
})();
