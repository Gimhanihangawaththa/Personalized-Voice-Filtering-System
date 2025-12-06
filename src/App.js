import React from 'react';
import '@/App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from './components/ui/toaster';
import { Navigation } from './components/Navigation';
import { Landing } from './pages/Landing';
import { CleanVoice } from './pages/CleanVoice';
import { Embedding } from './pages/Embedding';
import { ProcessAudio } from './pages/ProcessAudio';

function App() {
  return (
    <div className="App min-h-screen">
      <BrowserRouter>
        <Navigation />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/clean-voice" element={<CleanVoice />} />
          <Route path="/embedding" element={<Embedding />} />
          <Route path="/process" element={<ProcessAudio />} />
        </Routes>
        <Toaster position="top-right" />
      </BrowserRouter>
    </div>
  );
}

export default App;