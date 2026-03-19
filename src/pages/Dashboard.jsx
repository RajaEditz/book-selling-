import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { User, List, MessageSquare } from 'lucide-react';
import { mockBooks } from '../data/mockBooks';
import BookCard from '../components/BookCard';

const Dashboard = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('listings');

  // Simulating user listings
  const myListings = mockBooks.filter(b => b.sellerId === 'user_1');

  return (
    <div className="detail-container" style={{ gridTemplateColumns: '1fr', padding: '2rem' }}>
      <h1 className="form-title" style={{ textAlign: 'left', marginBottom: '1rem' }}>{t('dashboard')}</h1>
      
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
        <button 
          className={`btn ${activeTab === 'listings' ? 'btn-primary' : ''}`}
          onClick={() => setActiveTab('listings')}
          style={{ background: activeTab !== 'listings' ? 'transparent' : '', color: activeTab !== 'listings' ? 'var(--text-primary)' : '' }}
        >
          <List size={18} />
          {t('myListings')}
        </button>
        <button 
          className={`btn ${activeTab === 'messages' ? 'btn-primary' : ''}`}
          onClick={() => setActiveTab('messages')}
          style={{ background: activeTab !== 'messages' ? 'transparent' : '', color: activeTab !== 'messages' ? 'var(--text-primary)' : '' }}
        >
          <MessageSquare size={18} />
          {t('messages')}
        </button>
        <button 
          className={`btn ${activeTab === 'profile' ? 'btn-primary' : ''}`}
          onClick={() => setActiveTab('profile')}
          style={{ background: activeTab !== 'profile' ? 'transparent' : '', color: activeTab !== 'profile' ? 'var(--text-primary)' : '' }}
        >
          <User size={18} />
          {t('myProfile')}
        </button>
      </div>

      <div>
        {activeTab === 'listings' && (
          <div>
            <h2 style={{ marginBottom: '1.5rem' }}>Your Active Listings</h2>
            <div className="book-grid">
              {myListings.length > 0 ? (
                myListings.map(book => <BookCard key={book.id} book={book} />)
              ) : (
                <p>You haven't listed any books yet.</p>
              )}
            </div>
          </div>
        )}
        
        {activeTab === 'messages' && (
          <div style={{ padding: '2rem', textAlign: 'center', backgroundColor: 'var(--secondary-color)', borderRadius: 'var(--radius-md)' }}>
            <MessageSquare size={48} color="var(--text-secondary)" style={{ margin: '0 auto 1rem auto' }} />
            <h3>No Messages Yet</h3>
            <p className="text-secondary">When buyers contact you, their messages will appear here.</p>
          </div>
        )}
        
        {activeTab === 'profile' && (
          <div className="form-container" style={{ margin: 0, padding: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '2rem' }}>
              <div 
                style={{ 
                  width: '100px', 
                  height: '100px', 
                  borderRadius: '50%', 
                  backgroundColor: 'var(--primary-color)',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2.5rem',
                  fontWeight: 'bold'
                }}
              >
                A
              </div>
              <div>
                <h2>Arun Kumar</h2>
                <p style={{ color: 'var(--text-secondary)' }}>Member since Aug 2023</p>
                <p style={{ color: 'var(--text-secondary)' }}>arun.kumar@example.com</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
