"use strict";
(() => {
    let strValue = "2";
    let numValue = 2;
    console.log(strValue == numValue); //true
    console.log(strValue === numValue); //false
    /*
    Giải thích:
    
    == (so sánh lỏng):
      tu dung ep kieu de hai ben co cung kieu du lieu truoc khi so sanh
    
    === (so sánh chặt):
      so sanh ca kieu du lieu ca gia tri
    */
})();
