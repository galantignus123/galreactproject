import BookCard from "./BookCard";

function BookList({ books, onDeleteBook, onToggleRead }) {
  return (
    <div className="book-grid">
      <h1>My Bookshelf</h1>

     {books.length === 0 ? (
      <p>No books found.</p>
       ) : (
       books.map((book) => (
    <BookCard
      key={book.id}
      book={book}
      onDeleteBook={onDeleteBook}
      onToggleRead={onToggleRead}
    />
  ))
)}
     
    </div>
  );
}

export default BookList;