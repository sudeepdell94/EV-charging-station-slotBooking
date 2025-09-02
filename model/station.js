import mongoose from 'mongoose';

const stationSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true 
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      required: true
    },
    coordinates: {
      type: [Number],
      required: true
    }
  },
  chargerTypes: [{
    type: String,
    enum: ['Type1', 'Type2', 'CCS', 'CHAdeMO', 'Tesla'],
    required: true
  }],
  availableSlots: { 
    type: Number, 
    default: 0 
  },
  pricing: { 
    type: Number, 
    required: true 
  },
  address: {
    type: String,
    required: true
  }
});

// Create geospatial index
stationSchema.index({ location: '2dsphere' });

const Station = mongoose.model('Station', stationSchema);
export default Station;