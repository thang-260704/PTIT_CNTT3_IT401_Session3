"use strict";
(() => {
    class Book {
        constructor(id, title, author) {
            this.id = id;
            this.title = title;
            this.author = author;
        }
        getInfo() {
            return `${this.id} - ${this.title} - ${this.author}`;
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
            console.log(`Danh sach sach trong thu vien: `);
            for (const book of this.books) {
                console.log(book.getInfo());
            }
        }
        updateBook(id, newTitle, newAuthor) {
            let found = false;
            for (const book of this.books) {
                if (book.getId() === id) {
                    book.setTitle(newTitle);
                    book.setAuthor(newAuthor);
                    found = true;
                    console.log(`Sua thanh cong`);
                    break;
                }
            }
            if (found === false) {
                console.log(`Khong tim thay id muon sua`);
            }
        }
        searchBook(input) {
            let newBook = [];
            for (let book of this.books) {
                if (book.getTitle().toLowerCase().includes(input.toLowerCase())) {
                    newBook.push(book);
                }
            }
            if (newBook.length === 0) {
                console.log("Không tìm thấy sách nào.");
            }
            else {
                console.log(`Kết quả tìm kiếm cho "${input}":`);
                for (let book of newBook) {
                    console.log(book.getInfo());
                }
            }
        }
    }
    const b1 = new Book(1, "De men phieu luu ky", "To Hoai");
    const b2 = new Book(2, "Tuoi tho du doi", "Phung Quan");
    const b3 = new Book(3, "Lao hac", "Nam Cao");
    const b4 = new Book(4, "Tat den", "Ngo Tat To");
    const b5 = new Book(5, "Vo nhat", "Kim Lan");
    const library = new Library();
    library.addBook(b1);
    library.addBook(b2);
    library.addBook(b3);
    library.addBook(b4);
    library.addBook(b5);
    library.display();
    library.updateBook(3, "Lao hac (ban moi)", "Nam Cao (bien soan)");
    library.display();
    library.searchBook("vo nhat");
    library.searchBook("tuoi Tho du doi");
    library.searchBook("tat dEn");
    library.searchBook("de men phieu lUU ky");
})();
