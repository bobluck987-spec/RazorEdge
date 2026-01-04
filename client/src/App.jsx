import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

const Home = () => (
  <div>
    <h1>Razor Edge Home</h1>
    <Link to="/picks">Picks</Link>
  </div>
);
const Picks = () => (
  <div>
    <h1>Picks Page</h1>
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/picks" element={<Picks />} />
      </Routes>
    </BrowserRouter>
  );
}
