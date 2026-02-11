import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Advisory from './pages/Advisory';
import Dashboard from './pages/Dashboard';
import Contact from './pages/Contact';

import './App.css';

function App() {
  const [recommendations, setRecommendations] = useState(null);

  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route
              path="/advisory"
              element={<Advisory setRecommendations={setRecommendations} />}
            />
            <Route
              path="/dashboard"
              element={<Dashboard data={recommendations} />}
            />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
