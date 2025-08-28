import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginForm from './components/LoginForm';
import RegistrationForm from './components/RegistrationForm';
import ElectricalCourses from './components/ElectricalCourses';
import './components/FormStyles.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showLogin, setShowLogin] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);

  const handleLogin = (loginData) => {
    // Handle login logic here
    console.log('User logged in:', loginData);
    setCurrentUser({ username: loginData.username });
    setIsAuthenticated(true);
  };

  const handleRegister = (registrationData) => {
    // Handle registration logic here
    console.log('User registered:', registrationData);
    setCurrentUser({ username: registrationData.name || registrationData.email });
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  if (isAuthenticated) {
    return (
      <Router>
        <Routes>
          <Route path="/courses" element={<ElectricalCourses onLogout={handleLogout} currentUser={currentUser} />} />
          <Route path="*" element={<Navigate to="/courses" replace />} />
        </Routes>
      </Router>
    );
  }

  return (
    <div className="App">
      {showLogin ? (
        <LoginForm 
          onLogin={handleLogin} 
          onSwitchToRegister={() => setShowLogin(false)} 
        />
      ) : (
        <RegistrationForm 
          onRegister={handleRegister} 
          onSwitchToLogin={() => setShowLogin(true)} 
        />
      )}
    </div>
  );
}

export default App;
