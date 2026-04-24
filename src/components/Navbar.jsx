// src/components/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../services/firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';

export default function Navbar() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // This hook listens to Firebase. It updates the 'user' state instantly when someone logs in or out.
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe(); // Cleanup the listener when the component unmounts
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/'); // Send them back to the home page after logging out
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <Link to="/">One-Stop Advisor</Link>
      </div>
      <ul className="nav-links" style={{ alignItems: 'center' }}>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/quiz10">Quiz 10th</Link></li>
        <li><Link to="/quiz12">Quiz 12th</Link></li>
        <li><Link to="/career-paths">Career Paths</Link></li>
        <li><Link to="/colleges">Colleges</Link></li>
        
        {/* Conditional Rendering based on Authentication State */}
        {user ? (
          <>
            {/* Display the part of their email before the @ symbol */}
            <li style={{ color: '#0056b3', fontWeight: 'bold' }}>Hi, {user.email.split('@')[0]}</li>
            <li>
              <button 
                onClick={handleLogout} 
                className="btn btn-secondary" 
                style={{ padding: '8px 16px', fontSize: '0.9rem' }}
              >
                Logout
              </button>
            </li>
          </>
        ) : (
          <li>
            <Link to="/login" className="btn btn-primary" style={{ color: 'white', padding: '8px 16px' }}>
              Login
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
}