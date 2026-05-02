import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Dashboard } from './components/Dashboard';
import { DynamicGamePlayer } from './components/DynamicGamePlayer';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/:slug" element={<DynamicGamePlayer />} />
      </Routes>
    </BrowserRouter>
  );
}
