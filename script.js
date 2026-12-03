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

class Book {
  constructor(title, author, pages, read) {
    this.id= crypto.randomUUID();
    this.title=title;
    this.author=author;
    this.pages=pages;
    this.read= read;

}
  info(){
    return `${this.title} by ${this.author}, ${this.pages} pages, ${this.read? 'read':'not read yet'}.`
  }

  toggleRead(){
    this.read = !this.read;
  }
}


class Library {

#books=[];

addBook(book) {
  this.#books.push(book);
}

removeBook(book){
  this.#books = this.#books.filter((item) => item.id !== book.id);
}

getBooks(){
  return[...this.#books];
}

}

class displayLibrary {
  constructor (library) {
    this.library = library;
    this.libraryContainer = document.querySelector('#bookshelf');
  }

  render(){
    this.libraryContainer.replaceChildren();

    this.library.getBooks().forEach((book) => {
      const card = this.#createBookDiv(book);
      this.libraryContainer.appendChild(card);
    });
  }

  #createBookDiv(book) {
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
      library.removeBook(book)
      app.render();
    });

    const changeReadBtn = document.createElement('button');
    changeReadBtn.className='change-read-status';
    changeReadBtn.textContent='Mark (un-)read'
    changeReadBtn.dataset.id=book.id;

    changeReadBtn.addEventListener('click', () => {
      book.toggleRead();
      app.render();
    })

    btnDiv.appendChild(deleteBtn);
    btnDiv.appendChild(changeReadBtn);

    newBookContainer.appendChild(btnDiv);
    return newBookContainer;
  }
}

const library = new Library();
const app = new displayLibrary(library);

addButton.addEventListener("click", () => {
  newBookForm.showModal();
});


formContent.addEventListener("submit", (event) => {
  event.preventDefault();

  const book = new Book(
    modalTitle.value,
    modalAuthor.value,
    modalPages.value,
    modalIsRead.checked
  );

  library.addBook(book); 
  formContent.reset();
  newBookForm.close();
  app.render();
});

cancelBtn.addEventListener("click", () => {
  formContent.reset();
  newBookForm.close();
});

