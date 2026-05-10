const mongoose = require('mongoose');
const Expert = require('./models/Expert');

mongoose.connect('mongodb://localhost:27017/expert_booking')
  .then(async () => {
    console.log('Connected to DB. Clearing old experts...');
    await Expert.deleteMany({});

    console.log('Inserting dummy experts...');
    await Expert.create([
      {
        name: 'Alice Johnson',
        category: 'Engineering',
        bio: 'Senior Cloud Architect with 10 years of AWS experience.',
        availableSlots: [
          { date: '2023-10-25', timeslots: ['09:00', '10:00', '11:00'] },
          { date: '2023-10-26', timeslots: ['13:00', '14:00'] }
        ]
      },
      {
        name: 'Bob Smith',
        category: 'Product',
        bio: 'Ex-FAANG Product Manager helping you ace your interviews.',
        availableSlots: [
          { date: '2023-10-25', timeslots: ['15:00', '16:00'] }
        ]
      }
    ]);

    console.log('Done! Exiting...');
    process.exit();
  })
  .catch(err => console.error(err));