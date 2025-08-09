"use strict";
(() => {
    class Student {
        constructor(id, age, email) {
            this.id = id;
            this.age = age;
            this.email = email;
        }
        displayList() {
            console.log(`ID: ${this.id}, Age: ${this.age}, Email: ${this.email}`);
        }
    }
    let students = [];
    students.push(new Student(1, 20, "sv1@example.com"));
    students.push(new Student(2, 21, "sv2@example.com"));
    students.push(new Student(3, 19, "sv3@example.com"));
    for (const stu of students) {
        stu.displayList();
    }
})();
