import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { UploadCloud, CheckCircle } from 'lucide-react';

const SellBook = () => {
  const { t } = useLanguage();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    // Real app would upload to Firebase/MongoDB here
  };

  if (isSubmitted) {
    return (
      <div className="form-container" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
        <CheckCircle size={64} color="var(--primary-color)" style={{ margin: '0 auto 1.5rem auto' }} />
        <h2 className="form-title" style={{ marginBottom: '1rem' }}>Listing Created Successfully!</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Your book has been successfully added to the marketplace.</p>
        <button className="btn btn-primary" onClick={() => window.location.href = '/'}>
          Return to Home
        </button>
      </div>
    );
  }

  return (
    <div className="form-container">
      <h1 className="form-title">{t('postAd')}</h1>
      
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">{t('bookTitle')}*</label>
            <input type="text" className="form-input" required placeholder="e.g. Harry Potter" />
          </div>
          <div className="form-group">
            <label className="form-label">{t('author')}*</label>
            <input type="text" className="form-input" required placeholder="e.g. J.K. Rowling" />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">{t('category')}*</label>
            <select className="form-select" required>
              <option value="">Select Category</option>
              <option value="education">{t('education')}</option>
              <option value="novel">{t('novel')}</option>
              <option value="comics">{t('comics')}</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">{t('price')}*</label>
            <input type="number" className="form-input" required min="0" placeholder="0.00" />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">{t('condition')}*</label>
            <select className="form-select" required>
              <option value="used">{t('used')}</option>
              <option value="new">{t('new')}</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">{t('language')}</label>
            <select className="form-select">
              <option value="English">English</option>
              <option value="Tamil">Tamil</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">{t('imageUpload')}</label>
          <div 
            style={{ 
              border: '2px dashed var(--border-color)', 
              borderRadius: 'var(--radius-md)', 
              padding: '2rem', 
              textAlign: 'center',
              backgroundColor: '#f8fafc',
              marginBottom: '1rem',
              cursor: 'pointer'
            }}
          >
            <UploadCloud size={48} color="var(--text-secondary)" style={{ margin: '0 auto 1rem auto' }} />
            <p style={{ color: 'var(--text-secondary)' }}>Click to upload cover image</p>
          </div>
          <input type="url" className="form-input" placeholder="Or provide an image URL" />
        </div>

        <div className="form-group">
          <label className="form-label">{t('description')}*</label>
          <textarea 
            className="form-textarea" 
            required 
            placeholder="Describe the condition of the book, any missing pages, etc."
          ></textarea>
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%', fontSize: '1.1rem', padding: '1rem' }}>
          {t('submit')}
        </button>
      </form>
    </div>
  );
};

export default SellBook;
