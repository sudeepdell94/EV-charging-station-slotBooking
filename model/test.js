import express from 'express';
import Station from '../models/station.js';

const router = express.Router();

router.get('/test-schema', async (req, res) => {
  try {
    // Test document creation
    const testStation = await Station.create({
      name: "Test Station",
      location: {
        type: "Point",
        coordinates: [77.2090, 28.6139]
      },
      chargerTypes: ["CCS"],
      availableSlots: 4,
      pricing: 15,
      address: "Test Address"
    });

    res.json({
      success: true,
      message: "Schema created successfully",
      data: testStation
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

export default router;