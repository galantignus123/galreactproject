import { useState } from "react";

function BookForm({ onAddBook }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [genre, setGenre] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const newBook = {
      id: Date.now(),
      title: title,
      author: author,
      genre: genre,
      isRead: false
    };

    onAddBook(newBook);

    setTitle("");
    setAuthor("");
    setGenre("");
  }

  return (
    <div>
      <h2>Add a New Book</h2>

      <form className="book-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Book title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Author"
          value={author}
          onChange={(event) => setAuthor(event.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Genre"
          value={genre}
          onChange={(event) => setGenre(event.target.value)}
          required
        />

        <button type="submit">
          Add Book
        </button>
      </form>
    </div>
  );
}

export default BookForm;
