// src/pages/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="landing-bg">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Shape Your Future with Confidence</h1>
          <p>Personalized guidance for students to choose the right stream, courses, colleges, and career paths.<br/>
          Take our quiz or explore career maps to get started!</p>
          <div className="hero-buttons">
            <Link to="/quiz10" className="btn btn-primary">Quiz for Class 10</Link>
            <Link to="/quiz12" className="btn btn-secondary">Quiz for Class 12</Link>
          </div>
        </div>
        <div className="hero-graphic">
          <img src="https://img.freepik.com/free-vector/online-tutorials-concept_52683-37480.jpg?w=826&t=st=1689940000~exp=1689940600~hmac=demo" alt="Career Guidance Illustration" />
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Why Use Our Platform?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>Personalized Quizzes</h3>
            <p>Discover your ideal stream and career path with our expert-designed quizzes.</p>
          </div>
          <div className="feature-card">
            <h3>Course & Career Maps</h3>
            <p>Visualize your journey from school to college to career with interactive maps.</p>
          </div>
          <div className="feature-card">
            <h3>Nearby Colleges</h3>
            <p>Find top government colleges near you with detailed info and cut-offs.</p>
          </div>
          <div className="feature-card">
            <h3>Modern, Easy UI</h3>
            <p>Enjoy a seamless experience on desktop and mobile with our modern design.</p>
          </div>
        </div>
      </section>
    </div>
  );
}