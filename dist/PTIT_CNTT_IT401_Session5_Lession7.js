"use strict";
(() => {
    class Book {
        constructor(id, title, author) {
            this.id = id;
            this.title = title;
            this.author = author;
        }
        getInfo() {
            return `${this.author} - ${this.title} - ${this.id}`;
        }
        getId() {
            return this.id;
        }
        setTitle(input) {
            if (input === "") {
                console.log(`Vui long nhap input hop le`);
            }
            else {
                this.title = input;
            }
        }
        setAuthor(input) {
            if (input === "") {
                console.log(`Vui long nhap input hop le`);
            }
            else {
                this.author = input;
            }
        }
        getTitle() {
            return this.title;
        }
    }
    class Library {
        constructor() {
            this.books = [];
        }
        addBook(input) {
            this.books.push(input);
        }
        display() {
            console.log(`Danh sach sach trong thu vien:`);
            this.books.forEach(book => console.log(book.getInfo()));
        }
        updateBook(id, newTitle, newAuthor) {
            const found = this.books.some(book => {
                if (book.getId() === id) {
                    book.setTitle(newTitle);
                    book.setAuthor(newAuthor);
                    console.log(`Sua thanh cong`);
                    return true;
                }
                return false;
            });
            if (!found) {
                console.log(`Khong tim thay id muon sua`);
            }
        }
    }
    const b4 = new Book(4, "Tat den", "Ngo Tat To");
    const b2 = new Book(2, "Tuoi tho du doi", "Phung Quan");
    const b5 = new Book(5, "Vo nhat", "Kim Lan");
    const b1 = new Book(1, "De men phieu luu ky", "To Hoai");
    const b3 = new Book(3, "Lao hac", "Nam Cao");
    const library = new Library();
    library.addBook(b1);
    library.addBook(b2);
    library.addBook(b3);
    library.addBook(b4);
    library.addBook(b5);
    library.display();
    library.updateBook(3, "Lao hac (ban moi)", "Nam Cao (bien soan)");
    library.display();
})();
