import { useState } from "react";
import "./App.css";
import BookForm from "./components/BookForm";
import BookList from "./components/BookList";

function App() {
  const [books, setBooks] = useState([
  {
    id: 1,
    title: "Harry Potter",
    author: "J.K. Rowling",
    genre: "Fantasy",
    isRead: false
  },
  {
    id: 2,
    title: "The Hunger Games",
    author: "Suzanne Collins",
    genre: "Dystopian",
    isRead: true
  },
  {
    id: 3,
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    genre: "Fantasy",
    isRead: false
  },
  {
    id: 4,
    title: "The Housemaid",
    author: "Freida McFadden",
    genre: "Psychological Thriller",
    isRead: false
  },
  {
    id: 5,
    title: "The Housemaid's Secret",
    author: "Freida McFadden",
    genre: "Psychological Thriller",
    isRead: false
  },
  {
    id: 6,
    title: "Never Lie",
    author: "Freida McFadden",
    genre: "Thriller",
    isRead: false
  },
  {
    id: 7,
    title: "It Ends with Us",
    author: "Colleen Hoover",
    genre: "Romance",
    isRead: false
  },
  {
    id: 8,
    title: "November 9",
    author: "Colleen Hoover",
    genre: "Romance",
    isRead: false
  },
  {
    id: 9,
    title: "Verity",
    author: "Colleen Hoover",
    genre: "Psychological Thriller",
    isRead: false
  }
]);


  const [searchTerm, setSearchTerm] = useState("");

  function addBook(newBook) {
  setBooks((prevBooks) => [...prevBooks, newBook]);
}
function deleteBook(bookId) {
  setBooks((prevBooks) =>
    prevBooks.filter((book) => book.id !== bookId)
  );
}
function toggleReadStatus(bookId) {
  setBooks((prevBooks) =>
    prevBooks.map((book) =>
      book.id === bookId
        ? { ...book, isRead: !book.isRead }
        : book
    )
  );
}
const filteredBooks = books.filter((book) =>
  book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
  book.author.toLowerCase().includes(searchTerm.toLowerCase()));


  return (
    <div>
      <h1>Welcome to BookShelf</h1>

     <BookForm onAddBook={addBook} />
     <input
         className="search-input"
        type="text"
        placeholder="Search by title or author..."
         value={searchTerm}
         onChange={(event) => setSearchTerm(event.target.value)}
        />

       <BookList
        books={filteredBooks}
        onDeleteBook={deleteBook}
        onToggleRead={toggleReadStatus}
      />
     
    </div>
  );
}

export default App;