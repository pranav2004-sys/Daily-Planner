const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  date: { type: String, required: true }, // ISO date (YYYY-MM-DD) for the day
  startTime: { type: String, required: true }, // e.g. "09:30"
  endTime: { type: String },
  type: { type: String, default: "general" }, // used for color-coding
  description: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Task', TaskSchema);
