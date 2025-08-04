import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const BookDetailsPage = () => {
  const { id } = useParams();
  const book = useSelector(state => 
    state.books.find(b => b.id === parseInt(id))
  );

  if (!book) {
    return <div>Book not found!</div>;
  }

  return (
    <div>
      <Link to="/books">Back to Browse</Link>
      <h1>{book.title}</h1>
      <h2>by {book.author}</h2>
      <p>Category: {book.category}</p>
      <p>Description: {book.description}</p>
      <p>Rating: {book.rating}</p>
    </div>
  );
};

export default BookDetailsPage;