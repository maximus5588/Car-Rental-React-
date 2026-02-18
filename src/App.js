import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './Landing';
import LoginForm from './LoginForm';
import FormPage from './FormPage';
import BookingsPage from './BookingsPage'; 

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route
          path="/loginForm"
          element={<LoginForm setIsAuthenticated={setIsAuthenticated} />}
        />
        <Route
          path="/FormPage"
          element={
            isAuthenticated ? <FormPage /> : <Navigate to="/loginForm" replace />

            
          }
        />
        <Route path="/bookings" element={<BookingsPage />} /> 
      </Routes>
    </Router>
  );
}

export default App;
