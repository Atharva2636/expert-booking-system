import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import io from 'socket.io-client';
import BookingForm from './BookingForm';

const socket = io('http://localhost:5000');

const ExpertDetail = () => {
  const { id } = useParams();
  const [expert, setExpert] = useState(null);
  const [bookedSlots, setBookedSlots] = useState([]);

  useEffect(() => {
    const fetchExpert = async () => {
      const res = await fetch(`http://localhost:5000/experts`);
      const data = await res.json();
      const found = data.find(e => e._id === id);
      setExpert(found);
    };
    fetchExpert();

    socket.on('slot_booked', (data) => {
      if (data.expertId === id) {
        setBookedSlots(prev => [...prev, `${data.date}-${data.timeslot}`]);
      }
    });

    return () => socket.off('slot_booked');
  }, [id]);

  if (!expert) return <div style={{ padding: '40px', textAlign: 'center', fontFamily: 'system-ui' }}>Loading...</div>;

  return (
    <div style={{ fontFamily: 'system-ui, -apple-system, sans-serif', backgroundColor: '#f4f7f6', minHeight: '100vh', padding: '40px 20px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', backgroundColor: '#fff', borderRadius: '12px', padding: '32px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
        <Link to="/" style={{ textDecoration: 'none', color: '#718096', fontSize: '0.95rem', display: 'inline-block', marginBottom: '24px' }}>&larr; Back to Experts</Link>
        <h2 style={{ margin: '0 0 8px 0', color: '#2d3748', fontSize: '2rem' }}>{expert.name}</h2>
        <p style={{ color: '#4a5568', fontSize: '1.1rem', margin: '0 0 32px 0' }}>{expert.bio}</p>
        
        <div style={{ marginBottom: '32px' }}>
          <h3 style={{ borderBottom: '2px solid #edf2f7', paddingBottom: '8px', color: '#2d3748', margin: '0 0 16px 0' }}>Live Availability</h3>
          {expert.availableSlots.map(slotDay => (
            <div key={slotDay.date} style={{ marginBottom: '24px' }}>
              <h4 style={{ color: '#4a5568', margin: '0 0 12px 0' }}>{slotDay.date}</h4>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                {slotDay.timeslots.map(time => {
                  const isBooked = bookedSlots.includes(`${slotDay.date}-${time}`);
                  return (
                    <div 
                      key={time} 
                      style={{ 
                        padding: '10px 16px', 
                        background: isBooked ? '#fff5f5' : '#f0fff4',
                        color: isBooked ? '#c53030' : '#276749',
                        border: `1px solid ${isBooked ? '#feb2b2' : '#9ae6b4'}`,
                        borderRadius: '6px',
                        textDecoration: isBooked ? 'line-through' : 'none',
                        fontWeight: '500'
                      }}
                    >
                      {time}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        
        <BookingForm expertId={id} availableSlots={expert.availableSlots} bookedSlots={bookedSlots} />
      </div>
    </div>
  );
};

export default ExpertDetail;