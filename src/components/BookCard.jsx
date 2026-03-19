import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { MapPin } from 'lucide-react';

const BookCard = ({ book }) => {
  const { t, language } = useLanguage();
  
  return (
    <Link to={`/book/${book.id}`} className="book-card">
      <div className="book-image-container">
        <img 
          src={book.image} 
          alt={book.title} 
          className="book-image"
          loading="lazy"
        />
        <span className="book-condition-badge">
          {book.condition === 'new' ? t('new') : t('used')}
        </span>
      </div>
      
      <div className="book-info">
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">{book.author}</p>
        <p className="book-price">₹{book.price}</p>
        
        <div className="book-meta">
          <span className="book-meta-item">
            <MapPin size={14} />
            {language === 'ta' && book.locationTa ? book.locationTa : book.location}
          </span>
          <span className="book-meta-item text-secondary" style={{ fontSize: '0.8rem' }}>
            {book.seller}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default BookCard;
