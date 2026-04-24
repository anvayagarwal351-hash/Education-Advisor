// src/components/ScienceActionPlan.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function ScienceActionPlan() {
  const navigate = useNavigate();

  const handleChoice = (path) => {
    // Navigate to the colleges page and pass the specific path (Engineering or Medical)
    navigate('/colleges', { state: { recommendation: path } });
  };

  return (
    <div style={{ marginTop: '30px', textAlign: 'left', borderTop: '2px solid #eee', paddingTop: '30px' }}>
      <h3 style={{ color: '#0056b3', textAlign: 'center', marginBottom: '15px', fontSize: '1.8rem' }}>
        The Science Path: Choose Your Focus
      </h3>
      <p style={{ textAlign: 'center', marginBottom: '30px', color: '#555', fontSize: '1.1rem' }}>
        Science is a massive field. To give you the best college and career recommendations, tell us which of these sounds more like you:
      </p>

      <div className="features-grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        
        {/* PCM Card (Engineering/Tech) */}
        <div className="card" style={{ borderTop: '4px solid #0056b3', textAlign: 'center' }}>
          <h4 style={{ fontSize: '1.4rem', color: '#1a1a1a', marginBottom: '10px' }}>Tech & Logic (PCM)</h4>
          <p style={{ color: '#666', fontSize: '0.95rem', marginBottom: '15px' }}>
            "I love solving equations, coding, and figuring out how machines work."
          </p>
          <ul style={{ listStyle: 'none', padding: 0, marginBottom: '20px', color: '#444', fontSize: '0.9rem' }}>
            <li><strong>Subjects:</strong> Physics, Chemistry, Math</li>
            <li><strong>Target Exams:</strong> JEE Main, BITSAT</li>
            <li><strong>Careers:</strong> Software Engineer, Architect</li>
          </ul>
          <button 
            className="btn btn-primary" 
            style={{ width: '100%' }}
            onClick={() => handleChoice('Engineering')}
          >
            Explore Tech Colleges
          </button>
        </div>

        {/* PCB Card (Medical/Life Sciences) */}
        <div className="card" style={{ borderTop: '4px solid #28a745', textAlign: 'center' }}>
          <h4 style={{ fontSize: '1.4rem', color: '#1a1a1a', marginBottom: '10px' }}>Life & Medical (PCB)</h4>
          <p style={{ color: '#666', fontSize: '0.95rem', marginBottom: '15px' }}>
            "I am fascinated by the human body, nature, and healthcare."
          </p>
          <ul style={{ listStyle: 'none', padding: 0, marginBottom: '20px', color: '#444', fontSize: '0.9rem' }}>
            <li><strong>Subjects:</strong> Physics, Chemistry, Biology</li>
            <li><strong>Target Exams:</strong> NEET, AIIMS</li>
            <li><strong>Careers:</strong> Doctor, Biotechnologist</li>
          </ul>
          <button 
            className="btn btn-primary" 
            style={{ width: '100%', backgroundColor: '#28a745' }}
            onClick={() => handleChoice('Medical')}
          >
            Explore Medical Colleges
          </button>
        </div>

      </div>
    </div>
  );
}