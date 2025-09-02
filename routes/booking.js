// routes/bookings.js
import express from 'express';
import Booking from '../models/booking.js';
import Station from '../models/station.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// Create booking
router.post('/', auth, async (req, res) => {
  try {
    const { stationId, startTime, endTime } = req.body;
    
    // 1. Validate station exists
    const station = await Station.findById(stationId);
    if (!station) {
      return res.status(404).json({ message: 'Station not found' });
    }
    
    // 2. Check availability
    if (station.availableSlots <= 0) {
      return res.status(400).json({ message: 'No available slots' });
    }
    
    // 3. Create booking
    const booking = new Booking({
      user: req.user.id,
      station: stationId,
      startTime: new Date(startTime),
      endTime: new Date(endTime),
      status: 'confirmed',
      amount: station.pricing * (new Date(endTime) - new Date(startTime)) / (1000 * 60 * 60)
    });
    
    await booking.save();
    
    // 4. Update station availability
    station.availableSlots -= 1;
    await station.save();
    
    res.status(201).json(booking);
    
  } catch (error) {
    console.error('Booking error:', error);
    res.status(500).json({ message: 'Booking failed', error: error.message });
  }
});

export default router;