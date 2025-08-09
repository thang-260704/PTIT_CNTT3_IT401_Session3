(() => {
    class Employee {
        constructor(
            public name: string,
            protected company: string,
            private phone: string
        ) {}

        printInfo(): void {
            const details = `SDT: ${this.phone}, Cong ty: ${this.company}, Nhan vien: ${this.name}`;
            console.log(details);
        }
    }

    const employee = new Employee("An", "Rikkei", "0123456789");
    employee.printInfo();
})();