import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { BookOpen, Search, LogIn, PlusCircle, Globe } from 'lucide-react';

const Navbar = () => {
  const { language, toggleLanguage, t } = useLanguage();
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="nav-brand">
          <BookOpen color="var(--primary-color)" />
          Namma Book Shop
        </Link>
        
        <div className="search-bar">
          <input 
            type="text" 
            className="search-input" 
            placeholder={t('searchPlaceholder')}
          />
          <button className="icon-btn" aria-label="Search">
            <Search size={20} />
          </button>
        </div>

        <div className="nav-actions">
          <button onClick={toggleLanguage} className="lang-toggle">
            <Globe size={18} />
            {language === 'en' ? 'தமிழ்' : 'English'}
          </button>
          
          {/* Mock login for now, we can link it to a dashboard later */}
          <Link to="/dashboard" className="btn btn-outline" style={{ padding: '0.4rem 1rem' }}>
            <LogIn size={18} />
            {t('login')}
          </Link>
          
          <Link to="/sell" className="btn btn-primary">
            <PlusCircle size={18} />
            {t('sellBook')}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
