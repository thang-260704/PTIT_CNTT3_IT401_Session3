"use strict";
(() => {
    class Vehicle {
        constructor(name, year, company) {
            this.name = name;
            this.year = year;
            this.company = company;
        }
        displayInfo() {
            const info = `Hang: ${this.company}, Ten xe: ${this.name}, Nam san xuat: ${this.year}`;
            console.log(info);
        }
    }
    const vehicle2 = new Vehicle("Camry", 2022, "Toyota");
    const vehicle1 = new Vehicle("Civic", 2020, "Honda");
    vehicle1.displayInfo();
    vehicle2.displayInfo();
})();
