// src/pages/Login.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../services/firebase';

export default function Login() {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      if (isRegistering) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="login-page">
      <div className="login-card">
        <div className="login-header">
          <h2>{isRegistering ? 'Create an Account' : 'Welcome Back'}</h2>
          <p>{isRegistering ? 'Sign up to start mapping your future.' : 'Log in to continue your journey.'}</p>
        </div>

        <form onSubmit={handleSubmit}>
          {error && <div className="error-message">{error}</div>}

          <div className="input-group">
            <label>Email Address</label>
            <input 
              type="email" 
              placeholder="e.g., student@school.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>
          
          <button type="submit" className="btn btn-primary login-submit-btn">
            {isRegistering ? 'Sign Up' : 'Log In'}
          </button>
        </form>
        
        <div className="login-footer">
          <p>
            {isRegistering ? 'Already have an account?' : "Don't have an account?"} 
            <a href="#toggle" onClick={(e) => {
              e.preventDefault();
              setIsRegistering(!isRegistering);
            }}>
              {isRegistering ? ' Log in here' : ' Create one now'}
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}