const body = document.querySelector('body');
const addButton = document.querySelector('#add-book');
const modalTitle = document.querySelector('#title');
const modalAuthor = document.querySelector('#author');
const modalPages = document.querySelector('#pages');
const modalIsRead = document.querySelector('#read');
const newBookForm = document.querySelector('#new-book-modal');
const formContent = document.querySelector('form');
const submitBtn = document.querySelector('#confirm-btn');
const cancelBtn = document.querySelector('#cancel-btn');


let myBooks = [];

function Book(title, author, pages, read) {
    if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
  }
    this.title=title;
    this.author=author;
    this.pages=pages;
    this.read= read;
}

Book.prototype.info = function () {
    return `${this.title} by ${this.author}, ${this.pages} pages, ${this.read? 'read':'not read yet'}.`
  };

Book.prototype.toggleRead = function () {
  this.read = !this.read;
}

function addBookToLibrary(bookObj) {
    bookObj.id = crypto.randomUUID();
    myBooks.push(bookObj);
    displayNewBook(bookObj);
}

function displayNewBook(book){
const newBookContainer = document.createElement('div');
newBookContainer.className = 'book';
newBookContainer.id=book.id;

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
newIsRead.classList.add('is-read');
newIsRead.textContent=book.read ? 'read':'not read yet'; 

newBookInfo.appendChild(newPages);
newBookInfo.appendChild(newIsRead);
newBookContainer.appendChild(newBookInfo);

const btnDiv = document.createElement('div');
btnDiv.className = 'buttons';

const deleteBtn = document.createElement('button');
deleteBtn.className='delete';
deleteBtn.textContent='Delete book';
deleteBtn.dataset.id=book.id;

deleteBtn.addEventListener('click', () => {
  newBookContainer.remove();
  myBooks = myBooks.filter((item) => item.id !== book.id);
});

const changeReadBtn = document.createElement('button');
changeReadBtn.className='change-read-status';
changeReadBtn.textContent='Mark (un-)read'
changeReadBtn.dataset.id=book.id;

changeReadBtn.addEventListener('click', () => {
  book.toggleRead();
  newIsRead.textContent = book.read ? 'read':'not read yet'; 
})

btnDiv.appendChild(deleteBtn);
btnDiv.appendChild(changeReadBtn);

newBookContainer.appendChild(btnDiv);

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
