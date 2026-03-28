// notify.js — Enterprise Notifications

const nodemailer = require("nodemailer");
const axios = require("axios");

/* EMAIL */

async function sendEmail(subject, text) {

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "YOUR_EMAIL@gmail.com",
      pass: "YOUR_APP_PASSWORD"
    }
  });

  await transporter.sendMail({
    from: "Jarvis",
    to: "CLIENT_EMAIL@gmail.com",
    subject,
    text
  });

  console.log("Email sent");
}


/* WHATSAPP (API BASED — SIMPLE) */

async function sendWhatsApp(text) {

  // 👉 Replace later with your API
  console.log("WhatsApp sent:", text);

}

module.exports = {
  sendEmail,
  sendWhatsApp
};