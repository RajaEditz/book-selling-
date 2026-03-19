import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { mockBooks } from '../data/mockBooks';
import { MapPin, MessageCircle, ShoppingCart, ShieldCheck } from 'lucide-react';

const BookDetails = () => {
  const { id } = useParams();
  const { t, language } = useLanguage();
  
  const book = mockBooks.find(b => b.id === id);

  if (!book) {
    return <div style={{ textAlign: 'center', padding: '4rem' }}>Book not found!</div>;
  }

  return (
    <div className="detail-container">
      <div>
        <img src={book.image} alt={book.title} className="detail-image" />
      </div>
      
      <div className="detail-info">
        <h1 className="detail-title">{book.title}</h1>
        <p className="detail-author">{t('author')}: {book.author}</p>
        
        <p className="detail-price">₹{book.price}</p>
        
        <div className="detail-meta">
          <div className="detail-meta-item">
            <span className="detail-meta-label">{t('condition')}</span>
            <span className="detail-meta-value">{book.condition === 'new' ? t('new') : t('used')}</span>
          </div>
          <div className="detail-meta-item">
            <span className="detail-meta-label">{t('category')}</span>
            <span className="detail-meta-value">{t(book.category)}</span>
          </div>
          <div className="detail-meta-item">
            <span className="detail-meta-label">{t('location')}</span>
            <span className="detail-meta-value" style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
              <MapPin size={16} />
              {language === 'ta' && book.locationTa ? book.locationTa : book.location}
            </span>
          </div>
          <div className="detail-meta-item">
            <span className="detail-meta-label">{t('language')}</span>
            <span className="detail-meta-value">{book.language}</span>
          </div>
        </div>

        <h3 style={{ marginBottom: '0.5rem' }}>{t('description')}</h3>
        <p className="detail-desc">{book.description}</p>
        
        <div className="seller-card">
          <div className="seller-header">
            <div className="seller-avatar">
              {book.seller.charAt(0)}
            </div>
            <div>
              <div className="seller-name">{book.seller}</div>
              <div className="seller-joined">Member since {book.sellerJoined}</div>
            </div>
            <div style={{ marginLeft: 'auto', color: 'var(--primary-color)' }}>
              <ShieldCheck size={24} title="Verified Seller" />
            </div>
          </div>
        </div>

        <div className="detail-actions">
          <button className="btn btn-outline">
            <MessageCircle size={20} />
            {t('contactSeller')}
          </button>
          <button className="btn btn-primary">
            <ShoppingCart size={20} />
            {t('buyNow')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
