const mongoose = require("mongoose");

const ClientSchema = new mongoose.Schema(
{
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  company: String,

  analytics: {
    traffic: { type: Number, default: 0 },
    leads: { type: Number, default: 0 },
    conversions: { type: Number, default: 0 }
  }

},
{ timestamps: true }
);

module.exports = mongoose.model("Client", ClientSchema);