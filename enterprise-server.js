require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// ✅ MIDDLEWARE
app.use(cors());
app.use(express.json());

// ✅ ROUTES IMPORT
const leadRoutes = require("./routes/leadRoutes");

// ✅ CONNECT ROUTES
app.use("/api/leads", leadRoutes);

// ✅ MONGODB CONNECTION
mongoose
  .connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/jarvis")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ Mongo Error:", err));

// ✅ ROOT TEST
app.get("/", (req, res) => {
  res.send("Jarvis Backend Running 🚀");
});

// ✅ WHATSAPP WEBHOOK (BASIC)
app.post("/api/webhook", async (req, res) => {
  try {
    console.log("📩 Incoming webhook:", JSON.stringify(req.body));

    const phone =
      req.body.entry?.[0]?.changes?.[0]?.value?.messages?.[0]?.from;

    const message =
      req.body.entry?.[0]?.changes?.[0]?.value?.messages?.[0]?.text?.body;

    if (phone && message) {
      const { createOrUpdateLead } = require("./services/leadService");
      await createOrUpdateLead(phone, message);
    }

    res.sendStatus(200);
  } catch (error) {
    console.error("Webhook Error:", error);
    res.sendStatus(500);
  }
});

// ✅ START SERVER
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});