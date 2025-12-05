import React, { useState, useEffect } from 'react';
import { PageRoute } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Contact } from './pages/Contact';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageRoute>(PageRoute.HOME);

  // Simple SEO Title management
  useEffect(() => {
    switch (currentPage) {
      case PageRoute.HOME:
        document.title = "Skavighna Limited | IT Consultancy & Software Development";
        break;
      case PageRoute.ABOUT:
        document.title = "About Us | Skavighna Limited";
        break;
      case PageRoute.CONTACT:
        document.title = "Contact Us | Skavighna Limited";
        break;
    }
    // Scroll to top on page change
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case PageRoute.HOME:
        return <Home onNavigate={setCurrentPage} />;
      case PageRoute.ABOUT:
        return <About onNavigate={setCurrentPage} />;
      case PageRoute.CONTACT:
        return <Contact onNavigate={setCurrentPage} />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen font-sans text-slate-900">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer onNavigate={setCurrentPage} />
    </div>
  );
};

export default App;