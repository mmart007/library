function book(title, author, pages, read) {
    this.title=title;
    this.author=author;
    this.pages=pages;
    this.read=read;
    this.info = () => {return `${title} by ${author}, ${pages} pages, ${read? 'read':'not read yet'}.`}
}

const book1 = new book("test","S Fields", 300, false);
console.log(book1.title);
console.log(book1.info());