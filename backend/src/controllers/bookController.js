const bookService = require('../services/bookService');

class BookController {
  getAll(req, res) {
    res.json(bookService.getAll());
  }

  getById(req, res) {
    const book = bookService.getById(req.params.id);
    if (!book) return res.status(404).json({ message: 'Not found' });
    res.json(book);
  }

  create(req, res) {
    const book = bookService.create(req.body);
    res.json(book);
  }

  update(req, res) {
    const book = bookService.update(req.params.id, req.body);
    res.json(book);
  }

  delete(req, res) {
    bookService.delete(req.params.id);
    res.json({ message: 'Deleted' });
  }
}

module.exports = new BookController();
