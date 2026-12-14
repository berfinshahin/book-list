import BookItem from "./BookItem";

function BookList({ books, onUpdateStatus, onDelete }) {
  if (books.length === 0) {
    return (
      <p className="text-muted">
        Henüz kitap eklemedin. Yukarıdaki formdan ilk kitabını ekle! 🪄✨
      </p>
    );
  }

  return (
    <div className="row g-3">
      {books.map((book) => (
        <div className="col-md-6 col-lg-4" key={book.id}>
          <BookItem
            book={book}
            onUpdateStatus={onUpdateStatus}
            onDelete={onDelete}
          />
        </div>
      ))}
    </div>
  );
}

export default BookList;
