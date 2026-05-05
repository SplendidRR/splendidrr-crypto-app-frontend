import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/layout/Header';
import Hero from './components/layout/Hero';
import Features from './components/layout/Features';
import CoinbaseOne from './components/layout/CoinbaseOne';
import BaseApp from './components/layout/BaseApp';
import MarketData from './components/layout/MarketData';
import CryptoBasics from './components/layout/CryptoBasics';
import CTA from './components/layout/CTA';
import LegalDisclosure from './components/layout/LegalDisclosure';
import Footer from './components/layout/Footer';
import Signup from './components/layout/Signup';
import Signin from './components/layout/Signin';
import WarningBanner from './components/layout/WarningBanner';
import FooterDisclaimer from './components/layout/FooterDisclaimer';

const HomePage = () => (
  <>
    <WarningBanner />
    <Hero />
    <MarketData />
    <Features />
    <CoinbaseOne />
    <BaseApp />
    <CryptoBasics />
    <CTA />
    <LegalDisclosure />
  </>
);

const AppContent = () => {
  const location = useLocation();
  const isAuthPage = location.pathname === '/signup' || location.pathname === '/signin';

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      {!isAuthPage && <Header />}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/signin" element={<Signin />} />
        </Routes>
      </main>
      {!isAuthPage && <Footer />}
      {!isAuthPage && <FooterDisclaimer />}
    </div>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;