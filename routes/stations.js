// backend/routes/stations.js
import express from 'express';
import Station from '../models/station.js';

const router = express.Router();

// Get nearby stations
router.get('/nearby', async (req, res) => {
  try {
    const { lat, lng, radius = 5000 } = req.query;
    
    const stations = await Station.find({
      location: {
        $near: {
          $geometry: {
            type: "Point",
            coordinates: [parseFloat(lng), parseFloat(lat)]
          },
          $maxDistance: parseInt(radius)
        }
      }
    });

    res.json(stations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;