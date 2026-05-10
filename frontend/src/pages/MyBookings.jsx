import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const MyBookings = () => {
  const [email, setEmail] = useState('');
  const [bookings, setBookings] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  const fetchMyBookings = async (e) => {
    e.preventDefault();
    const res = await fetch(`http://localhost:5000/bookings?email=${email}`);
    const data = await res.json();
    setBookings(data);
    setHasSearched(true);
  };

  return (
    <div style={{ padding: '20px' }}>
      <nav style={{ marginBottom: '20px' }}>
        <Link to="/">Back to Home</Link>
      </nav>
      <h2>My Bookings</h2>
      
      <form onSubmit={fetchMyBookings} style={{ marginBottom: '30px', display: 'flex', gap: '10px' }}>
        <input 
          type="email" 
          required 
          placeholder="Enter your booking email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          style={{ padding: '8px', width: '250px' }}
        />
        <button type="submit" style={{ padding: '8px 16px' }}>Find Bookings</button>
      </form>

      {hasSearched && bookings.length === 0 && <p>No bookings found for this email.</p>}

      <div style={{ display: 'grid', gap: '15px', maxWidth: '600px' }}>
        {bookings.map(b => (
          <div key={b._id} style={{ borderLeft: '4px solid #007bff', padding: '10px 15px', background: '#f8f9fa' }}>
            <h4 style={{ margin: '0 0 5px 0' }}>{b.expertId?.name || 'Unknown Expert'}</h4>
            <p style={{ margin: 0 }}><strong>Date:</strong> {b.date}</p>
            <p style={{ margin: 0 }}><strong>Time:</strong> {b.timeslot}</p>
            <p style={{ margin: '5px 0 0 0', fontSize: '0.9em', color: '#666' }}>Category: {b.expertId?.category}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyBookings;