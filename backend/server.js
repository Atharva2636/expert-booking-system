const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

app.use(cors());
app.use(express.json());

// ----------------------------------------------------
// PURE IN-MEMORY DATA (NO MONGODB REQUIRED)
// ----------------------------------------------------
let experts = [
  { 
    _id: 'expert_1', 
    name: 'Alice Johnson', 
    category: 'Engineering', 
    bio: 'Senior Cloud Architect with 10 years of AWS experience.', 
    availableSlots: [
      { date: '2023-10-25', timeslots: ['09:00', '10:00', '11:00'] },
      { date: '2023-10-26', timeslots: ['13:00', '14:00'] }
    ] 
  },
  { 
    _id: 'expert_2', 
    name: 'Bob Smith', 
    category: 'Product', 
    bio: 'Ex-FAANG Product Manager helping you ace your interviews.', 
    availableSlots: [
      { date: '2023-10-25', timeslots: ['15:00', '16:00'] }
    ] 
  }
];
let bookings = [];

// ----------------------------------------------------
// HARDCODED ROUTES (Bypasses your controllers completely)
// ----------------------------------------------------
app.get('/experts', (req, res) => {
  res.status(200).json(experts);
});

app.post('/bookings', (req, res) => {
  const { expertId, userEmail, date, timeslot } = req.body;
  
  // Fake Race Condition Check
  const isBooked = bookings.find(b => b.expertId === expertId && b.date === date && b.timeslot === timeslot);
  if (isBooked) {
    return res.status(409).json({ error: 'Slot already booked' });
  }
  
  const newBooking = { _id: Date.now().toString(), expertId, userEmail, date, timeslot };
  bookings.push(newBooking);
  
  // Real-time socket broadcast
  io.emit('slot_booked', { expertId, date, timeslot });
  res.status(201).json(newBooking);
});

app.get('/bookings', (req, res) => {
  const { email } = req.query;
  // Filter bookings and "populate" expert data manually
  const userBookings = bookings
    .filter(b => b.userEmail === email)
    .map(b => {
      const expert = experts.find(e => e._id === b.expertId);
      return { ...b, expertId: { name: expert?.name, category: expert?.category } };
    });
  res.status(200).json(userBookings);
});

// ----------------------------------------------------
// START SERVER
// ----------------------------------------------------
server.listen(5000, () => {
  console.log('🚀 NO-DB Backend server is actively running on port 5000!');
});