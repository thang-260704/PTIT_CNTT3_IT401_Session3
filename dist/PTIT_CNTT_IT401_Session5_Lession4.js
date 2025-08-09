"use strict";
(() => {
    class Vehicle {
        constructor(id, name, year, company) {
            this.id = id;
            this.name = name;
            this.year = year;
            this.company = company;
        }
        displayInfo() {
            const details = `Hang: ${this.company}, Nam san xuat: ${this.year}, Ten xe: ${this.name}, ID: ${this.id}`;
            console.log(details);
        }
    }
    const vehicle2 = new Vehicle(2, "Camry", 2022, "Toyota");
    const vehicle1 = new Vehicle(1, "Civic", 2020, "Honda");
    vehicle1.displayInfo();
    vehicle2.displayInfo();
})();
