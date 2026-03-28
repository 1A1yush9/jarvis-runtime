const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema({
  phone: String,
  name: String,

  stage: {
    type: String,
    default: "new"
  },

  intent: {
    type: String,
    default: "unknown"
  },

  score: {
    type: Number,
    default: 0
  },

  messages: [
    {
      text: String,
      from: String,
      time: Date
    }
  ],

  // ✅ IMPORTANT (INSIDE SCHEMA)
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Lead", leadSchema);