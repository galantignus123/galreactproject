function BookCard({ book, onDeleteBook,onToggleRead }) {
  return (
   <div className="book-card">
      <h2>{book.title}</h2>

      <p>Author: {book.author}</p>

      <p>Genre: {book.genre}</p>

      <p>Status: {book.isRead ? "Read" : "Not read yet"}</p>

        <button
        className="delete-button"
         onClick={() => onDeleteBook(book.id)}>
           Delete
        </button>

        <button
        className="read-button"
         onClick={() => onToggleRead(book.id)}>
         {book.isRead ? "Mark as unread" : "Mark as read"}
        </button>
    </div>
  );
}

export default BookCard;