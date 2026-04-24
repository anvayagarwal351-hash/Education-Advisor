// src/App.jsx
import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { auth } from './services/firebase';
import { onAuthStateChanged } from "firebase/auth";
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Quiz10 from './pages/Quiz10';
import Quiz12 from './pages/Quiz12';
import Colleges from './pages/Colleges';
import CollegeDetail from './pages/CollegeDetail';
import CareerPaths from './pages/CareerPaths';
import Counselors from './pages/Counselors'; 

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // This listener checks if a user is already "saved" in the browser
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false); // Stop showing a blank screen once we know the status
    });

    return () => unsubscribe(); // Cleanup the listener
  }, []);

  if (loading) return <div>Loading your profile...</div>;

  return (
    <>
      <Navbar user={user} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/quiz10" element={<Quiz10 />} />
        <Route path="/quiz12" element={<Quiz12 />} />
        
        {/* Changed path to /career-paths to match the Quiz10 navigation */}
        <Route path="/career-paths" element={<CareerPaths />} /> 
        
        <Route path="/colleges" element={<Colleges />} />
        <Route path="/college/:id" element={<CollegeDetail />} />
        <Route path="/contact" element={<Counselors />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;