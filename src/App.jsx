import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import SubliminalWrapper from './components/SubliminalWrapper';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<SubliminalWrapper />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
