// src/pages/Colleges.jsx
import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';

export default function Colleges() {
  const [displayedColleges, setDisplayedColleges] = useState([]);
  const [loading, setLoading] = useState(false);
  const location = useLocation();
  const quizRecommendation = location.state?.recommendation || 'University';

  const fetchNearbyColleges = async () => {
    setLoading(true);

    try {
      const { Place } = await window.google.maps.importLibrary('places');

      navigator.geolocation.getCurrentPosition(async (position) => {
        const center = {
          lat: position.coords.latitude,
          lng: position.coords.longitude
        };

        const request = {
          textQuery: `${quizRecommendation} colleges near Gandhinagar`,
          fields: ['displayName', 'formattedAddress', 'rating', 'photos', 'id'],
          locationBias: {
            center: center,
            radius: 50000.0,
          },
          maxResultCount: 15,
        };

        //@ts-ignore
        const { places } = await Place.searchByText(request);

        if (places && places.length > 0) {
          const formatted = places.map(place => ({
            id: place.id,
            name: place.displayName,
            location: place.formattedAddress || 'Nearby',
            rating: place.rating || 'N/A',
            photo: place.photos?.[0]?.getURI({ maxWidth: 400 }) || 'https://via.placeholder.com/300x150',
            mapsLink: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.displayName)}&query_place_id=${place.id}`
          }));

          setDisplayedColleges(formatted);
        } else {
          alert(`No results found for ${quizRecommendation}.`);
        }
        setLoading(false);
      });

    } catch (error) {
      console.error('Final Search Error:', error);
      setLoading(false);
    }
  };

  return (
    <main className="container" style={{ padding: '40px 20px', minHeight: '70vh' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '700', color: '#1a1a1a' }}>
          Colleges Near You
        </h1>
        <p style={{ color: '#666', marginBottom: '20px' }}>
          Find the best institutions based on your current location.
        </p>
        <button 
          className="button" 
          onClick={fetchNearbyColleges} 
          disabled={loading}
          style={{
            padding: '12px 24px',
            fontSize: '1rem',
            borderRadius: '50px',
            backgroundColor: loading ? '#ccc' : '#0056b3'
          }}
        >
          {loading ? 'Searching...' : '📍 Scan My Area for Colleges'}
        </button>
      </div>

      <div className="features-grid" style={{ marginTop: '30px' }}>
        {displayedColleges.map(college => (
          <div key={college.id} className="card" style={{ padding: '20px' }}>
            {college.photo && (
              <img src={college.photo} alt={college.name} style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '8px', marginBottom: '15px' }} />
            )}
            <h3 style={{ margin: '0 0 10px 0' }}>{college.name}</h3>
            <p style={{ margin: '8px 0' }}><strong>Address:</strong> {college.location}</p>
            <p style={{ margin: '8px 0' }}><strong>Rating:</strong> ⭐ {college.rating}</p>
            <a href={college.mapsLink} target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ marginTop: '15px', display: 'inline-block' }}>
              View on Maps / Website
            </a>
          </div>
        ))}
      </div>
    </main>
  );
}