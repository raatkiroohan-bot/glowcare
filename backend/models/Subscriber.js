const mongoose = require('mongoose');

const subscriberSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  subscribedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.models.Subscriber || mongoose.model('Subscriber', subscriberSchema);
