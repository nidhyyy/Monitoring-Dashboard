const mongoose = require("mongoose");

const usageSchema = new mongoose.Schema({
  cpu: Number,
  memory: Number,
  disk: Number,
  timestamp: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Usage", usageSchema);