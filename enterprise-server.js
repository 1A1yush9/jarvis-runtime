require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(cors());

// ================================
// 🧠 MONGODB MODEL
// ================================
const leadSchema = new mongoose.Schema({
  phone: String,
  message: String,
  timestamp: { type: Date, default: Date.now },
});

const Lead = mongoose.model("Lead", leadSchema);

// ================================
// 🔗 MONGODB CONNECTION
// ================================
mongoose
  .connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/jarvis")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Error:", err));

// ================================
// 🤖 GPT RESPONSE FUNCTION
// ================================
async function getAIResponse(userMessage) {
  try {
    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content:
              "You are a smart sales assistant for a digital marketing agency. Convert users into leads. Be friendly, persuasive, and helpful.",
          },
          {
            role: "user",
            content: userMessage,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
      }
    );

    return response.data.choices[0].message.content;
  } catch (error) {
    console.error("GPT Error:", error.response?.data || error.message);
    return "Thanks! Our team will contact you shortly.";
  }
}

// ================================
// 📩 TWILIO WHATSAPP WEBHOOK
// ================================
app.post("/webhook", async (req, res) => {
  const incomingMsg = req.body.Body;
  const userNumber = req.body.From;

  console.log("📩 Message:", incomingMsg);

  // 💾 SAVE LEAD
  await Lead.create({
    phone: userNumber,
    message: incomingMsg,
  });

  // 🤖 AI REPLY
  const aiReply = await getAIResponse(incomingMsg);

  const twiml = `
    <Response>
      <Message>${aiReply}</Message>
    </Response>
  `;

  res.set("Content-Type", "text/xml");
  res.send(twiml);
});

// ================================
// 🌍 PUBLIC TEST ROUTE
// ================================
app.get("/test-leads", async (req, res) => {
  try {
    const leads = await Lead.find().limit(20);
    res.json(leads);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================================
// 🔐 PROTECTED ROUTE (SIMULATION)
// ================================
app.get("/api/leads", (req, res) => {
  return res.status(401).json({ msg: "No token" });
});

// ================================
// 🏠 ROOT ROUTE
// ================================
app.get("/", (req, res) => {
  res.send("🚀 Jarvis AI Backend Running");
});

// ================================
const PORT = process.env.PORT || 10000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});