import { useState } from "react";
import { BOOK_STATUSES } from "../Interfaces/Book";

function BookForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [pages, setPages] = useState("");
  const [status, setStatus] = useState(BOOK_STATUSES[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({
      title: title.trim(),
      author: author.trim(),
      pages: Number(pages),
      status,
    });
    setTitle("");
    setAuthor("");
    setPages("");
    setStatus(BOOK_STATUSES[0]);
  };

  return (
    <form onSubmit={handleSubmit} className="card card-body mb-4">
      <div className="row g-3">
        <div className="col-md-4">
          <label className="form-label">Kitap adı</label>
          <input
            className="form-control"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div className="col-md-3">
          <label className="form-label">Yazar</label>
          <input
            className="form-control"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required
          />
        </div>
        <div className="col-md-2">
          <label className="form-label">Sayfa sayısı</label>
          <input
            type="number"
            min="1"
            className="form-control"
            value={pages}
            onChange={(e) => setPages(e.target.value)}
            required
          />
        </div>
        <div className="col-md-3">
          <label className="form-label">Durum</label>
          <select
            className="form-select"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            {BOOK_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>
      <button type="submit" className="btn btn-primary mt-3 align-self-start">
        Kitap Ekle
      </button>
    </form>
  );
}

export default BookForm;
