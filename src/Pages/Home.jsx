import { useState, useEffect } from "react";
import BookForm from "../Components/BookForm";
import BookList from "../Components/BookList";

const STORAGE_KEY = "book-list-books";

function loadBooks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function Home() {
  const [books, setBooks] = useState(loadBooks);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
  }, [books]);

  const addBook = (book) => {
    setBooks([...books, { ...book, id: Date.now() }]);
  };

  const updateStatus = (id, newStatus) => {
    setBooks(
      books.map((book) =>
        book.id === id ? { ...book, status: newStatus } : book,
      ),
    );
  };

  const deleteBook = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  return (
    <>
      <header className="hero">
        <h1 className="hero-title">Kitap Listem</h1>
      </header>

      <div className="container py-4">
        <BookForm onAdd={addBook} />
        <BookList
          books={books}
          onUpdateStatus={updateStatus}
          onDelete={deleteBook}
        />
      </div>
    </>
  );
}

export default Home;
