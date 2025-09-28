import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import VideoDownloader from './pages/VideoDownloader';
import StorySaver from './pages/StorySaver';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navigation />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/stories" element={<StorySaver />} />
            <Route path="/video" element={<VideoDownloader />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
