// src/pages/CollegeDetail.jsx
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

// A mock database containing deep-dive details. 
const detailedDatabase = {
  "1": { 
    name: 'IIT Gandhinagar', 
    website: 'https://iitgn.ac.in/',
    ranking: '#18 in NIRF Engineering', 
    admission: 'JEE Advanced -> JoSAA Counseling', 
    timeline: 'Exams in May, Counseling in June-July', 
    faculties: 'International PhD faculty pool', 
    hospital: 'On-campus medical center', 
    rating: 4.9 
  },
  "2": { 
    name: 'DA-IICT', 
    website: 'https://www.daiict.ac.in/',
    ranking: '#1 in ICT specialized institutes', 
    admission: 'GUJCET / JEE Main -> ACPC Counseling', 
    timeline: 'Admission starts June', 
    faculties: 'Experts in Information Technology', 
    hospital: 'Available', 
    rating: 4.7 
  },
  "3": { 
    name: 'Rashtriya Raksha University', 
    website: 'https://rru.ac.in/',
    location: 'Lavad, Gujarat',
    ranking: 'Institute of National Importance', 
    admission: 'RRU Entrance Test / Merit', 
    timeline: 'Applications open March-June', 
    faculties: 'Specialists in Internal Security', 
    hospital: 'On-campus health center', 
    rating: 4.8 
  },
  "4": { 
    name: 'GMERS Medical College', 
    ranking: '#1 in Medical', 
    admission: 'NEET UG', 
    timeline: 'Exam in May, Counseling in July', 
    faculties: 'Top doctors and surgeons of India', 
    hospital: '2000+ bed super-specialty hospital attached', 
    rating: 4.5 
  },
  "5": { 
    name: 'L.D. College of Engineering', 
    website: 'https://ldce.ac.in/',
    ranking: 'Oldest & Premier Govt College in Gujarat', 
    admission: 'ACPC Merit (GUJCET/JEE)', 
    timeline: 'Starts after 12th results', 
    faculties: 'Experienced Government Appointed Professors', 
    hospital: 'Nearby Govt Hospitals', 
    rating: 4.6 
  }
};

export default function CollegeDetail() {
  const { id } = useParams(); // This grabs the ID from the website URL
  const navigate = useNavigate();
  
  const college = detailedDatabase[id];

  if (!college) {
    return (
      <main className="container" style={{ padding: '40px 20px', textAlign: 'center' }}>
        <h2>College Not Found</h2>
        <button className="button" onClick={() => navigate('/colleges')}>Back to Colleges</button>
      </main>
    );
  }

  return (
    <main className="container" style={{ padding: '40px 20px', minHeight: '60vh' }}>
      <button className="button" onClick={() => navigate('/colleges')} style={{ marginBottom: '20px', background: '#6c757d' }}>
        &larr; Back to List
      </button>

      <div className="card" style={{ padding: '30px' }}>
        <h1 style={{ marginTop: 0, color: '#007bff' }}>{college.name}</h1>
        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', marginBottom: '20px' }}>
          <span style={{ background: '#ffc107', padding: '5px 10px', borderRadius: '5px', fontWeight: 'bold' }}>⭐ {college.rating}/5.0</span>
          <span style={{ background: '#17a2b8', color: 'white', padding: '5px 10px', borderRadius: '5px', fontWeight: 'bold' }}>🏆 {college.ranking}</span>
        </div>

        <hr style={{ border: '0', borderTop: '1px solid #eee', margin: '20px 0' }} />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
          <div>
            <h3 style={{ color: '#333' }}>📝 Admission Process</h3>
            <p style={{ color: '#555', lineHeight: '1.6' }}>{college.admission}</p>
          </div>
          
          <div>
            <h3 style={{ color: '#333' }}>📅 Timelines & Deadlines</h3>
            <p style={{ color: '#555', lineHeight: '1.6' }}>{college.timeline}</p>
          </div>

          <div>
            <h3 style={{ color: '#333' }}>👨‍🏫 Faculty Info</h3>
            <p style={{ color: '#555', lineHeight: '1.6' }}>{college.faculties}</p>
          </div>

          <div>
            <h3 style={{ color: '#333' }}>🏥 Hospital / Medical Facilities</h3>
            <p style={{ color: '#555', lineHeight: '1.6' }}>{college.hospital}</p>
          </div>
        </div>

        <div style={{ marginTop: '30px', textAlign: 'center' }}>
          {college.website ? (
            <a 
              href={college.website} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="button" 
              style={{ 
                padding: '15px 40px', 
                fontSize: '1.2rem', 
                display: 'inline-block',
                backgroundColor: '#28a745', // Green for "Apply"
                color: 'white',
                textDecoration: 'none'
              }}
            >
              Apply Now / Visit Official Website
            </a>
          ) : (
            <button className="button" disabled style={{ background: '#ccc' }}>
              Website Not Available
            </button>
          )}
        </div>
      </div>
    </main>
  );
}