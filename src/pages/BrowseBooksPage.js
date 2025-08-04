import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const BrowseBooksPage = () => {
  const { category } = useParams();
  const [searchTerm, setSearchTerm] = useState('');
  const allBooks = useSelector(state => state.books);

  const filteredBooks = allBooks.filter(book => {
    const matchesCategory = category ? book.category.toLowerCase() === category.toLowerCase() : true;
    const matchesSearch = searchTerm ? 
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      book.author.toLowerCase().includes(searchTerm.toLowerCase()) : true;
    return matchesCategory && matchesSearch;
  });

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Browse Books {category && `in ${category}`}</h1>
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Search by title or author"
          value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: '100%',
            padding: '10px',
            fontSize: '16px',
            border: '2px solid #ddd',
            borderRadius: '5px',
            outline: 'none'
          }}
        />
      </div>
      
      {filteredBooks.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#666', fontSize: '18px' }}>
          No books found {category && `in ${category}`} {searchTerm && `matching "${searchTerm}"`}.
        </p>
      ) : (
        <div>
          <p style={{ color: '#666', marginBottom: '15px' }}>
            Found {filteredBooks.length} book{filteredBooks.length !== 1 ? 's' : ''}
            {category && ` in ${category}`}
            {searchTerm && ` matching "${searchTerm}"`}
          </p>
          <div style={{ display: 'grid', gap: '15px' }}>
            {filteredBooks.map(book => (
              <div 
                key={book.id} 
                style={{
                  border: '1px solid #ddd',
                  borderRadius: '8px',
                  padding: '15px',
                  backgroundColor: '#f9f9f9',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <div>
                  <h3 style={{ margin: '0 0 5px 0', color: '#333' }}>{book.title}</h3>
                  <p style={{ margin: '0 0 5px 0', color: '#666' }}>by {book.author}</p>
                  <p style={{ margin: '0', color: '#888', fontSize: '14px' }}>
                    Category: {book.category} | Rating: {book.rating}/5
                  </p>
                </div>
                <Link 
                  to={`/book/${book.id}`}
                  style={{
                    backgroundColor: '#007bff',
                    color: 'white',
                    padding: '8px 16px',
                    textDecoration: 'none',
                    borderRadius: '5px',
                    fontSize: '14px',
                    fontWeight: 'bold'
                  }}
                >
                  View Details
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default BrowseBooksPage;