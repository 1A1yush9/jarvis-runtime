// report.js — Phase-6 PDF Auto Reports

const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

function generateReport(content) {
  const filePath = path.join(__dirname, "auto-report.pdf");

  const doc = new PDFDocument();
  doc.pipe(fs.createWriteStream(filePath));

  doc.fontSize(18).text("Jarvis Auto Report", { align: "center" });
  doc.moveDown();

  doc.fontSize(12).text(content);

  doc.end();

  return filePath;
}

module.exports = { generateReport };