import React, { createContext, useState, useContext } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => useContext(LanguageContext);

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');

  const toggleLanguage = () => {
    setLanguage((prevLang) => (prevLang === 'en' ? 'ta' : 'en'));
  };

  const translations = {
    en: {
      searchPlaceholder: "Search by title, author, or category...",
      login: "Login",
      sellBook: "Sell Book",
      heroTitle: "Find Your Next Great Read",
      heroSubtitle: "Buy and sell second-hand books easily.",
      category: "Category",
      allCategories: "All Categories",
      education: "Education",
      novel: "Novel",
      comics: "Comics",
      priceRange: "Price Range",
      allPrices: "All Prices",
      under500: "Under ₹500",
      over500: "Over ₹500",
      location: "Location",
      allLocations: "All Locations",
      chennai: "Chennai",
      bangalore: "Bangalore",
      condition: "Condition",
      new: "New",
      used: "Used",
      buyNow: "Buy Now",
      contactSeller: "Contact Seller",
      seller: "Seller",
      description: "Description",
      language: "Language",
      postAd: "Post Your Book Ad",
      bookTitle: "Book Title",
      author: "Author",
      price: "Price (₹)",
      imageUpload: "Upload Image URL",
      submit: "Submit Listing",
      dashboard: "Dashboard",
      myListings: "My Listings",
      messages: "Messages",
      myProfile: "My Profile"
    },
    ta: {
      searchPlaceholder: "தலைப்பு, ஆசிரியர் அல்லது வகையை தேடவும்...",
      login: "உள்நுழை",
      sellBook: "புத்தகம் விற்க",
      heroTitle: "உங்கள் அடுத்த சிறந்த புத்தகத்தை கண்டறியுங்கள்",
      heroSubtitle: "பழைய புத்தகங்களை எளிதாக வாங்கவும் விற்கவும்.",
      category: "வகை",
      allCategories: "அனைத்து வகைகள்",
      education: "கல்வி",
      novel: "நாவல்",
      comics: "காமிக்ஸ்",
      priceRange: "விலை வரம்பு",
      allPrices: "அனைத்து விலைகளும்",
      under500: "₹500க்கு கீழ்",
      over500: "₹500க்கு மேல்",
      location: "இடம்",
      allLocations: "அனைத்து இடங்களும்",
      chennai: "சென்னை",
      bangalore: "பெங்களூரு",
      condition: "நிலை",
      new: "புதியது",
      used: "பயன்படுத்தியது",
      buyNow: "இப்போது வாங்கு",
      contactSeller: "விற்பனையாளரை தொடர்பு கொள்",
      seller: "விற்பனையாளர்",
      description: "விவரம்",
      language: "மொழி",
      postAd: "உங்கள் புத்தகத்தை விற்கவும்",
      bookTitle: "புத்தகத்தின் தலைப்பு",
      author: "ஆசிரியர்",
      price: "விலை (₹)",
      imageUpload: "படம் URL",
      submit: "பட்டியலிடு",
      dashboard: "முகப்பு",
      myListings: "எனது பட்டியல்கள்",
      messages: "செய்திகள்",
      myProfile: "எனது சுயவிவரம்"
    }
  };

  const t = (key) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
