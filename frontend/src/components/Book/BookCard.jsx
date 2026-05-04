export const BookCard = ({ book }) => {
  return (
    <div className="card">
      <h3>{book.title}</h3>
      <p>{book.author}</p>
    </div>
  );
};
