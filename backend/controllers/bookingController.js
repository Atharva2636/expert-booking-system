const Booking = require('../models/Booking');

// Function 1: Creates a new booking (Used by POST route)
exports.createBooking = async (req, res) => {
  try {
    const { expertId, userEmail, date, timeslot } = req.body;
    
    const newBooking = new Booking({ expertId, userEmail, date, timeslot });
    await newBooking.save();

    const io = req.app.get('socketio');
    if (io) {
      io.emit('slot_booked', { expertId, date, timeslot });
    }

    res.status(201).json(newBooking);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ error: 'Slot already booked' });
    }
    res.status(500).json({ error: error.message });
  }
};

// Function 2: Fetches user bookings (Used by GET route)
exports.getBookings = async (req, res) => {
  try {
    const { email } = req.query;
    const query = email ? { userEmail: email } : {};
    // Populate pulls in the expert's name and category based on the ID
    const bookings = await Booking.find(query).populate('expertId', 'name category');
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};