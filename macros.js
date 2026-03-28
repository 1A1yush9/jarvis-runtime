// macros.js — Phase-4.1 AI Smart Macros

const { exec } = require("child_process");

function runCommand(cmd) {
  return new Promise((resolve) => {
    exec(cmd, (error, stdout, stderr) => {
      if (error) return resolve(stderr);
      resolve(stdout || "Done");
    });
  });
}

// ===== SMART ROUTER =====

function normalize(text) {
  return text.toLowerCase();
}

async function runMacro(input) {
  const cmd = normalize(input);

  // ========================
  // SEO MULTI-STEP WORKFLOW
  // ========================

  if (
    cmd.includes("seo workflow") ||
    cmd.includes("seo kaam") ||
    cmd.includes("seo start")
  ) {
    return `
SEO Workflow Started:

1️⃣ Keyword Research Running  
2️⃣ Competitor Scan Running  
3️⃣ Content Gap Analysis  
4️⃣ Report Generating  

(Phase-5 → Full automation ready)
`;
  }

  if (cmd.includes("keyword research") || cmd.includes("keyword nikal")) {
    return "Keyword Research Running → Collecting suggestions...";
  }

  if (cmd.includes("seo audit")) {
    return "SEO Audit Started → Checking technical + onpage.";
  }

  // ========================
  // AGENCY WORKFLOW
  // ========================

  if (
    cmd.includes("client report") ||
    cmd.includes("report banao") ||
    cmd.includes("report bana")
  ) {
    return "Client performance report generating...";
  }

  if (
    cmd.includes("social schedule") ||
    cmd.includes("post schedule")
  ) {
    return "Preparing social media calendar draft.";
  }

  if (cmd.includes("email campaign")) {
    return "Email campaign macro triggered.";
  }

  // ========================
  // SYSTEM CONTROL
  // ========================

  if (cmd.includes("chrome kholo") || cmd.includes("open chrome")) {
    return await runCommand("start chrome");
  }

  if (cmd.includes("dashboard kholo") || cmd.includes("open dashboard")) {
    return await runCommand("start http://localhost:3000/dashboard");
  }

  if (cmd.includes("folder kholo")) {
    return await runCommand("start .");
  }

  return null;
}

module.exports = { runMacro };