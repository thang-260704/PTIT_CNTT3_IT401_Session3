(() => {
    class Book {
        constructor(
            private id: number,
            private title: string,
            private author: string
        ) {}

        getInfo(): string {
            return `${this.author} - ${this.title} - ${this.id}`;
        }

        getId(): number {
            return this.id;
        }

        setTitle(input: string): void {
            if (input === "") {
                console.log(`Vui long nhap input hop le`);
            } else {
                this.title = input;
            }
        }

        setAuthor(input: string): void {
            if (input === "") {
                console.log(`Vui long nhap input hop le`);
            } else {
                this.author = input;
            }
        }

        getTitle(): string {
            return this.title;
        }
    }

    class Library {
        books: Book[] = [];

        addBook(input: Book): void {
            this.books.push(input);
        }

        display(): void {
            console.log(`Danh sach sach trong thu vien:`);
            this.books.forEach(book => console.log(book.getInfo()));
        }

        updateBook(id: number, newTitle: string, newAuthor: string): void {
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