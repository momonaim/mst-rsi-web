import React, { useState } from 'react';

function App() {
  const [url, setUrl] = useState('https://books.toscrape.com');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleScrape = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`http://localhost:3333/api/scrape?url=${encodeURIComponent(url)}`);
      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      const result = await response.json();
      setData(result);
      console.log('Scraped data:', result);
      console.log('Scraped data:', data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const BookCard = ({ book }) => (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '8px',
      padding: '20px',
      margin: '20px 0',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      display: 'flex',
      gap: '20px'
    }}>
      <div style={{ minWidth: '150px' }}>
        {book.imageUrl && (
          <img
            src={book.imageUrl}
            alt={book.title}
            style={{
              width: '150px',
              height: 'auto',
              borderRadius: '4px'
            }}
          />
        )}
      </div>
      <div>
        <h2 style={{ margin: '0 0 10px 0', color: '#2c3e50' }}>{book.title}</h2>
        <p style={{ color: '#16a34a', fontWeight: 'bold', fontSize: '1.2em' }}>{book.price}</p>
        <p><strong>Category:</strong> {book.category}</p>
        <p style={{ color: book.availability.includes('In stock') ? '#16a34a' : '#dc2626' }}>
          {book.availability}
        </p>
        <a
          href={book.url}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-block',
            padding: '8px 16px',
            backgroundColor: '#3b82f6',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '4px'
          }}
        >
          View Book
        </a>
      </div>
    </div>
  );

  return (
    <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
      <form onSubmit={handleScrape} style={{ marginBottom: '20px' }}>
        <input
          type="url"
          placeholder="Enter URL (e.g., https://books.toscrape.com)"
          value={url}
          onChange={e => setUrl(e.target.value)}
          style={{
            width: '400px',
            padding: '8px 12px',
            borderRadius: '4px',
            border: '1px solid #ddd',
            marginRight: '8px'
          }}
          required
        />
        <button
          type="submit"
          style={{
            padding: '8px 16px',
            backgroundColor: '#3b82f6',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
          disabled={loading}
        >
          {loading ? 'Scraping...' : 'Scrape'}
        </button>
      </form>

      {error && (
        <div style={{ color: '#dc2626', marginTop: '20px' }}>
          Error: {error}
        </div>
      )}

      {data && (
        <div>
          <h1 style={{ color: '#2c3e50', marginBottom: '20px', textAlign: 'center' }}>
            Books - Page {data.page}
          </h1>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {data.books && data.books.map((book, index) => (
              <BookCard key={book.url || index} book={book} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
