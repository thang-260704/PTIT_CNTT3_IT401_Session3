"use strict";
(() => {
    class Rectangle {
        constructor(width, height) {
            this.width = width;
            this.height = height;
        }
        getWidth() {
            return this.width;
        }
        getHeight() {
            return this.height;
        }
        setWidth(input) {
            this.width = input;
        }
        setHeight(input) {
            this.height = input;
        }
        getArea() {
            return this.width * this.height;
        }
        getPerimeter() {
            return 2 * (this.width + this.height);
        }
    }
    const rect = new Rectangle(5, 10);
    console.log("Chieu rong:", rect.getWidth());
    console.log("Chieu dai:", rect.getHeight());
    console.log("Chu vi:", rect.getPerimeter());
    console.log("Dien tich:", rect.getArea());
    rect.setWidth(8);
    rect.setHeight(12);
    console.log("Chieu rong:", rect.getWidth());
    console.log("Chieu dai:", rect.getHeight());
    console.log("Chu vi:", rect.getPerimeter());
    console.log("Dien tich:", rect.getArea());
})();
