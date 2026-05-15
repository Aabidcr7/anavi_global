import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Products from './pages/Products';
import Certificates from './pages/Certificates';
import About from './pages/About';
import GlobalPresence from './pages/GlobalPresence';
import Contact from './pages/Contact';
// Our Brand page — uncomment import and Route below to restore
// import OurBrand from './pages/OurBrand';

const App = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-white font-sans text-gray-800 overflow-x-hidden">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/global-presence" element={<GlobalPresence />} />
          <Route path="/certificates" element={<Certificates />} />
          <Route path="/contact" element={<Contact />} />
          {/* <Route path="/our-brand" element={<OurBrand />} /> */}
        </Routes>
        <Footer />
      </div>
    </Router>
  );
};

export default App;