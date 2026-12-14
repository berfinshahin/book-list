import { BOOK_STATUSES } from "../Interfaces/Book";

const STATUS_CLASS = {
  "Okumak istiyorum": "status-want-read",
  Okudum: "status-read",
  "Almak istiyorum": "status-want-buy",
};

function BookItem({ book, onUpdateStatus, onDelete }) {
  const handleDelete = () => {
    if (
      window.confirm(`"${book.title}" kitabını silmek istediğine emin misin?`)
    ) {
      onDelete(book.id);
    }
  };

  const statusClass = STATUS_CLASS[book.status] || "";

  return (
    <div className={`card h-100 book-card ${statusClass}`}>
      <div className="card-body">
        <span className={`status-badge ${statusClass}`}>{book.status}</span>
        <h5 className="card-title">{book.title}</h5>
        <h6 className="card-subtitle mb-2">{book.author}</h6>
        <p className="card-text mb-3">{book.pages} sayfa</p>

        <label className="form-label small mb-1">Durumu değiştir</label>
        <select
          className="form-select form-select-sm mb-3"
          value={book.status}
          onChange={(e) => onUpdateStatus(book.id, e.target.value)}
        >
          {BOOK_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <button
          className="btn btn-outline-danger btn-sm"
          onClick={handleDelete}
        >
          Sil
        </button>
      </div>
    </div>
  );
}

export default BookItem;
