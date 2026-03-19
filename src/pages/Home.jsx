import React, { useState } from 'react';
import BookCard from '../components/BookCard';
import { useLanguage } from '../context/LanguageContext';
import { mockBooks } from '../data/mockBooks';

const Home = () => {
  const { t } = useLanguage();
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');
  const [location, setLocation] = useState('');
  const [condition, setCondition] = useState('');

  // Filtering logic
  const filteredBooks = mockBooks.filter((book) => {
    let matches = true;
    if (category && book.category !== category) matches = false;
    
    if (price === 'under500' && book.price >= 500) matches = false;
    if (price === 'over500' && book.price < 500) matches = false;
    
    // Simplistic location matching based on English names internally
    if (location && book.location.toLowerCase() !== location) matches = false;
    
    if (condition && book.condition !== condition) matches = false;
    
    return matches;
  });

  return (
    <div>
      <section className="hero-section">
        <h1 className="hero-title">{t('heroTitle')}</h1>
        <p className="hero-subtitle">{t('heroSubtitle')}</p>
      </section>

      <section className="filters-bar">
        <select 
          className="filter-select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">{t('allCategories')}</option>
          <option value="education">{t('education')}</option>
          <option value="novel">{t('novel')}</option>
          <option value="comics">{t('comics')}</option>
        </select>

        <select 
          className="filter-select"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        >
          <option value="">{t('allPrices')}</option>
          <option value="under500">{t('under500')}</option>
          <option value="over500">{t('over500')}</option>
        </select>

        <select 
          className="filter-select"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        >
          <option value="">{t('allLocations')}</option>
          <option value="chennai">{t('chennai')}</option>
          <option value="bangalore">{t('bangalore')}</option>
        </select>

        <select 
          className="filter-select"
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
        >
          <option value="">{t('condition')} - All</option>
          <option value="new">{t('new')}</option>
          <option value="used">{t('used')}</option>
        </select>
      </section>

      <section className="book-grid">
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))
        ) : (
          <p style={{ textAlign: 'center', gridColumn: '1 / -1', padding: '3rem', color: 'var(--text-secondary)' }}>
            No books found matching your filters.
          </p>
        )}
      </section>
    </div>
  );
};

export default Home;
