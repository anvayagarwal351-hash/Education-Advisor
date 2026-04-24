// src/pages/CareerPaths.jsx
import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';

const careerData = {
  Science: {
    color: '#0056b3',
    milestones: [
      { stage: '11th & 12th', goal: 'Focus on Physics, Chemistry, Math/Bio. Prepare for JEE/NEET.' },
      { stage: 'College', goal: 'Pursue B.Tech, MBBS, or B.Sc in high-demand fields like AI or Biotech.' },
      { stage: 'Career', goal: 'Software Engineer, Doctor, Scientist, or Data Analyst.' }
    ]
  },
  Commerce: {
    color: '#28a745',
    milestones: [
      { stage: '11th & 12th', goal: 'Master Accountancy, Business Studies, and Economics.' },
      { stage: 'College', goal: 'Aim for CA, CS, B.Com (Hons), or specialized BBA programs.' },
      { stage: 'Career', goal: 'Chartered Accountant, Investment Banker, or Marketing Manager.' }
    ]
  },
  Arts: {
    color: '#dc3545',
    milestones: [
      { stage: '11th & 12th', goal: 'Study Political Science, Psychology, and History.' },
      { stage: 'College', goal: 'Pursue Law (LLB), Bachelor of Design, or B.A. in Psychology.' },
      { stage: 'Career', goal: 'Lawyer, IAS/UPSC Officer, UX Designer, or Psychologist.' }
    ]
  }
};

export default function CareerPaths() {
  const location = useLocation();
  
  // State to hold which stream to show
  const [activeStream, setActiveStream] = useState(location.state?.recommendation || 'Science');
  
  const data = careerData[activeStream];

  return (
    <main className="container" style={{ padding: '40px 20px', minHeight: '80vh' }}>
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h1>Career Roadmaps</h1>
        <p>Select a stream to see your 3-stage journey to success.</p>
        
        {/* Stream Selector Buttons */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '20px' }}>
          {['Science', 'Commerce', 'Arts'].map(stream => (
            <button 
              key={stream}
              onClick={() => setActiveStream(stream)}
              style={{
                padding: '10px 20px',
                borderRadius: '5px',
                border: 'none',
                cursor: 'pointer',
                backgroundColor: activeStream === stream ? careerData[stream].color : '#e0e0e0',
                color: activeStream === stream ? 'white' : 'black',
                fontWeight: 'bold'
              }}
            >
              {stream}
            </button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
        {data.milestones.map((item, index) => (
          <div key={index} style={{ 
            display: 'flex', 
            marginBottom: '20px', 
            background: '#fff', 
            borderRadius: '10px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            overflow: 'hidden',
            borderLeft: `8px solid ${data.color}`
          }}>
            <div style={{ padding: '20px' }}>
              <span style={{ fontWeight: 'bold', color: data.color }}>STAGE {index + 1}: {item.stage}</span>
              <h3 style={{ marginTop: '5px' }}>{item.goal}</h3>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}