import { useBooks } from '../hooks/useBooks';
import { BookCard } from '../components/Book/BookCard';

export const BooksPage = () => {
  const { books, loading } = useBooks();

  if (loading) return <p>Loading...</p>;

  return (
    <div className="grid">
      {books.map(b => <BookCard key={b.id} book={b} />)}
    </div>
  );
};
