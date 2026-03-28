const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  razorpay_order_id: {
    type: String,
    required: true
  },

  razorpay_payment_id: String,

  amount: Number,

  status: {
    type: String,
    enum: ["pending", "paid"],
    default: "pending"
  },

  paidAt: Date,

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Payment", paymentSchema);