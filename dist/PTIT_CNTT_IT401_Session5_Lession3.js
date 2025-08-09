"use strict";
(() => {
    class Employee {
        constructor(name, company, phone) {
            this.name = name;
            this.company = company;
            this.phone = phone;
        }
        printInfo() {
            const details = `SDT: ${this.phone}, Cong ty: ${this.company}, Nhan vien: ${this.name}`;
            console.log(details);
        }
    }
    const employee = new Employee("An", "Rikkei", "0123456789");
    employee.printInfo();
})();
