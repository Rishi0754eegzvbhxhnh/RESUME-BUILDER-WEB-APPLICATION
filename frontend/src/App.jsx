import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Editor from './pages/Editor';
import Dashboard from './pages/Dashboard';

function App() {
  React.useEffect(() => {
    // Set initial theme
    document.body.classList.add('theme-light');
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Editor />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="*" element={<div className="p-10 font-bold">404 - Not Found</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
