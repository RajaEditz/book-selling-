import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import BookDetails from './pages/BookDetails';
import SellBook from './pages/SellBook';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <LanguageProvider>
      <Router>
        <div className="app-container">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/book/:id" element={<BookDetails />} />
              <Route path="/sell" element={<SellBook />} />
              <Route path="/dashboard" element={<Dashboard />} />
            </Routes>
          </main>
          
          <footer style={{ backgroundColor: 'var(--card-bg)', padding: '2rem', textAlign: 'center', marginTop: 'auto', borderTop: '1px solid var(--border-color)' }}>
            <p style={{ color: 'var(--text-secondary)' }}>&copy; {new Date().getFullYear()} Namma Book Shop - Second Hand Book Marketplace.</p>
          </footer>
        </div>
      </Router>
    </LanguageProvider>
  );
}

export default App;
