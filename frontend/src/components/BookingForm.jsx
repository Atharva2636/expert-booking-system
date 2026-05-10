import React, { useState } from 'react';

const BookingForm = ({ expertId, availableSlots, bookedSlots }) => {
  const [email, setEmail] = useState('');
  const [date, setDate] = useState('');
  const [timeslot, setTimeslot] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Processing...');
    
    const res = await fetch('http://localhost:5000/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ expertId, userEmail: email, date, timeslot })
    });

    if (res.ok) {
      setStatus('Success! Your slot is booked.');
      setDate('');
      setTimeslot('');
    } else {
      const err = await res.json();
      setStatus(`Failed: ${err.error}`);
    }
  };

  return (
    <div style={{ marginTop: '40px', padding: '20px', border: '1px solid #ddd', borderRadius: '8px', maxWidth: '400px' }}>
      <h3>Book a Session</h3>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input 
          type="email" 
          required 
          placeholder="Your Email Address" 
          value={email} 
          onChange={e => setEmail(e.target.value)} 
          style={{ padding: '8px' }}
        />
        
        <select 
          required 
          value={date} 
          onChange={e => { setDate(e.target.value); setTimeslot(''); }}
          style={{ padding: '8px' }}
        >
          <option value="">Select Date</option>
          {availableSlots.map(slot => (
            <option key={slot.date} value={slot.date}>{slot.date}</option>
          ))}
        </select>

        <select 
          required 
          value={timeslot} 
          onChange={e => setTimeslot(e.target.value)} 
          disabled={!date}
          style={{ padding: '8px' }}
        >
          <option value="">Select Time</option>
          {date && availableSlots.find(s => s.date === date)?.timeslots.map(time => {
            const isBooked = bookedSlots.includes(`${date}-${time}`);
            return <option key={time} value={time} disabled={isBooked}>{time}</option>;
          })}
        </select>

        <button type="submit" style={{ padding: '10px', background: '#007bff', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Confirm Booking
        </button>
        {status && <p style={{ fontWeight: 'bold', margin: 0 }}>{status}</p>}
      </form>
    </div>
  );
};

export default BookingForm;