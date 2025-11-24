import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Subliminal from './pages/subliminal';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Subliminal />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
