// src/pages/Counselors.jsx
import React, { useState } from 'react';

const counselorData = [
  {
    id: 1,
    name: "Dr. Rajesh Mehta",
    specialization: "Science & Engineering",
    experience: "15+ Years",
    location: "Gandhinagar",
    image: "https://via.placeholder.com/150?text=Dr.+Rajesh"
  },
  {
    id: 2,
    name: "Ms. Anjali Shah",
    specialization: "Commerce & CA Coaching",
    experience: "10+ Years",
    location: "Ahmedabad",
    image: "https://via.placeholder.com/150?text=Ms.+Anjali"
  },
  {
    id: 3,
    name: "Prof. Vikram Singh",
    specialization: "Arts, Law & Civil Services",
    experience: "20+ Years",
    location: "Lavad/Dehgam",
    image: "https://via.placeholder.com/150?text=Prof.+Vikram"
  }
];

export default function Counselors() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="container" style={{ padding: '40px 20px' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '40px' }}>Expert Career Counselors</h1>
      
      <div className="features-grid">
        {counselorData.map(c => (
          <div key={c.id} className="card" style={{ textAlign: 'center' }}>
            <img src={c.image} alt={c.name} style={{ borderRadius: '50%', marginBottom: '15px' }} />
            <h3>{c.name}</h3>
            <p style={{ color: '#0056b3', fontWeight: 'bold' }}>{c.specialization}</p>
            <p><strong>Exp:</strong> {c.experience} | 📍 {c.location}</p>
            <button className="button" style={{ width: '100%', marginTop: '10px', background: '#6c757d' }}>
              Book Session
            </button>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '50px', padding: '30px', background: '#f0f4f8', borderRadius: '15px' }}>
        <h2 style={{ textAlign: 'center' }}>Request a Callback</h2>
        {submitted ? (
          <div style={{ textAlign: 'center', color: '#28a745', fontWeight: 'bold', padding: '20px' }}>
            Thank you! A counselor will call you within 24 hours.
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxWidth: '500px', margin: '0 auto' }}>
            <input type="text" placeholder="Your Name" required style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} />
            <input type="tel" placeholder="Mobile Number" required style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} />
            <select style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} required>
              <option value="">Select Your Stream</option>
              <option>Science</option>
              <option>Commerce</option>
              <option>Arts</option>
            </select>
            <button type="submit" className="button" style={{ background: '#0056b3', color: 'white' }}>Submit Request</button>
          </form>
        )}
      </div>
    </main>
  );
}