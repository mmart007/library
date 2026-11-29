const body = document.querySelector('body');
const addButton = document.querySelector('#addBook');
const modalTitle = document.querySelector('#title');
const modalAuthor = document.querySelector('#author');
const modalPages = document.querySelector('#pages');
const modalIsRead = document.querySelector('#read');
const newBookForm = document.querySelector('#newBookModal');
const formContent = document.querySelector('form');
const submitBtn = document.querySelector('#confirmBtn');
const cancelBtn = document.querySelector('#cancelBtn');



let myBooks = [];

function Book(title, author, pages, read) {
    if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
  }
    this.title=title;
    this.author=author;
    this.pages=pages;
    this.read= read? 'read':'not read yet';
    this.info = () => {return `${title} by ${author}, ${pages} pages, ${read}.`}
}

function addBookToLibrary(bookObj) {
    bookObj.id = crypto.randomUUID();
    myBooks.push(bookObj);
    displayNewBook(bookObj);
}

function displayNewBook(book){
const newBookContainer = document.createElement('div');
newBookContainer.className = 'book';

const newBookCover = document.createElement('div');
newBookCover.className = 'cover';

const newTitle = document.createElement('h1');
newTitle.className = 'title';
newTitle.textContent = book.title

const newAuthor = document.createElement('p');
newAuthor.className = 'author';
newAuthor.textContent = book.author;


newBookCover.appendChild(newTitle);
newBookCover.appendChild(newAuthor);
newBookContainer.appendChild(newBookCover)

const newBookInfo = document.createElement('div');
newBookInfo.className = 'book-info';

const newPages = document.createElement('p');
newPages.classList.add('pages');
newPages.textContent = `${book.pages} pages`;

const newIsRead = document.createElement('p');
newIsRead.classList.add('isRead');
newIsRead.textContent=book.read; 

newBookInfo.appendChild(newPages);
newBookInfo.appendChild(newIsRead);
newBookContainer.appendChild(newBookInfo);

body.appendChild(newBookContainer);

}

addButton.addEventListener("click", () => {
  newBookForm.showModal();
});


formContent.addEventListener("submit", (event) => {
  event.preventDefault();

  addBookToLibrary(new Book (modalTitle.value, modalAuthor.value, modalPages.value, modalIsRead.checked));
  formContent.reset();
  newBookForm.close();
});

cancelBtn.addEventListener("click", () => {
  formContent.reset();
  newBookForm.close();
});


addBookToLibrary(new Book('test tile','fake author', 200, true));
