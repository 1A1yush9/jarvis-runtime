const mongoose = require("mongoose");

const conversationSchema = new mongoose.Schema({
  phone: String,
  messages: [
    {
      text: String,
      from: String,
      time: Date
    }
  ]
});

module.exports = mongoose.model("Conversation", conversationSchema);