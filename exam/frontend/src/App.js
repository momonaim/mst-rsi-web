import React, { useState } from 'react';
import './App.css';

function App() {
  const [url, setUrl] = useState('https://books.toscrape.com');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const handleScrape = async (e, customPage) => {
    if (e) e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`http://localhost:3333/api/scrape?url=${encodeURIComponent(url)}&page=${customPage || page}`);
      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      const result = await response.json();
      setData(result);
      setTotalPages(result.totalPages || 1);
      setPage(result.page || 1);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Fetch on page or url change
  React.useEffect(() => {
    handleScrape(null);
    // eslint-disable-next-line
  }, [page, url]);

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;
    setPage(newPage);
  };

  const BookCard = ({ book }) => (
    <div className="book-card">
      <div>
        {book.imageUrl && (
          <img
            className="book-image"
            src={book.imageUrl}
            alt={book.title}
          />
        )}
      </div>
      <div className="book-details">
        <h2 className="book-title">{book.title}</h2>
        <p className="book-price">{book.price}</p>
        <p className="book-category"><strong>Category:</strong> {book.category}</p>
        <p className={`book-availability ${book.availability.includes('In stock') ? 'in-stock' : 'out-stock'}`}>{book.availability}</p>
        <a
          className="book-link"
          href={book.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          View Book
        </a>
      </div>
    </div>
  );

  return (
    <div className="app-container">
      <form onSubmit={handleScrape} className="scrape-form">
        <input
          type="url"
          placeholder="Enter URL (e.g., https://books.toscrape.com)"
          value={url}
          onChange={e => setUrl(e.target.value)}
          className="scrape-input"
          required
        />
        <button
          type="submit"
          className="scrape-btn"
          disabled={loading}
        >
          {loading ? 'Scraping...' : 'Scrape'}
        </button>
      </form>

      {error && (
        <div className="error-message">
          Error: {error}
        </div>
      )}

      {data && (
        <div>
          <h1 className="books-title">
            Books - Page {data.page}
          </h1>
          <div className="books-list">
            {data.books && data.books.map((book, index) => (
              <BookCard key={book.url || index} book={book} />
            ))}
          </div>
          {/* Pagination Controls */}
          <div style={{ display: 'flex', justifyContent: 'center', margin: '32px 0 0 0', gap: '8px', flexWrap: 'wrap' }}>
            <button className="scrape-btn" style={{ padding: '6px 14px' }} onClick={() => handlePageChange(page - 1)} disabled={page <= 1 || loading}>Prev</button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).slice(Math.max(0, page - 3), Math.min(totalPages, page + 2)).map(p => (
              <button
                key={p}
                className="scrape-btn"
                style={{
                  background: p === page ? '#2563eb' : '',
                  fontWeight: p === page ? 'bold' : 'normal',
                  padding: '6px 14px'
                }}
                onClick={() => handlePageChange(p)}
                disabled={p === page || loading}
              >
                {p}
              </button>
            ))}
            <button className="scrape-btn" style={{ padding: '6px 14px' }} onClick={() => handlePageChange(page + 1)} disabled={page >= totalPages || loading}>Next</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
