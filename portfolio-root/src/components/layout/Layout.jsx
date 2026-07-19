import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../navigation/Header';
import Footer from '../layout/Footer';
import ScrollProgress from '../ui/ScrollProgress';
import BackToTop from '../ui/BackToTop';
import ThemeProvider from '../theme/ThemeProvider';

function Layout({ children }) {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location]);

  return (
    <ThemeProvider>
      <ScrollProgress />
      <Header />
      <main className="main-content">
        {children}
      </main>
      <Footer />
      <BackToTop />
    </ThemeProvider>
  );
}

export default Layout;
