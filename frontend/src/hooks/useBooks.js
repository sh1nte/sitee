import { useEffect, useState } from 'react';
import { getBooks } from '../services/bookService';

export const useBooks = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBooks()
      .then(res => setBooks(res.data))
      .finally(() => setLoading(false));
  }, []);

  return { books, loading };
};
