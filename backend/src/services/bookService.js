const { v4: uuid } = require('uuid');
const db = require('../data/db');

class BookService {
  getAll() {
    return db.getBooks();
  }

  getById(id) {
    return db.getBooks().find(b => b.id === id);
  }

  create(data) {
    const book = { id: uuid(), ...data };
    const books = db.getBooks();
    books.push(book);
    db.setBooks(books);
    return book;
  }

  update(id, data) {
    const books = db.getBooks();
    const index = books.findIndex(b => b.id === id);
    if (index === -1) return null;
    books[index] = { ...books[index], ...data };
    db.setBooks(books);
    return books[index];
  }

  delete(id) {
    const books = db.getBooks().filter(b => b.id !== id);
    db.setBooks(books);
  }
}

module.exports = new BookService();
