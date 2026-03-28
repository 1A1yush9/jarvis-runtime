// ai.js — Phase-6 AI Decision Engine

function decideTask(input) {
  const cmd = input.toLowerCase();

  // ===== SEO =====
  if (cmd.includes("ranking drop") || cmd.includes("traffic down")) {
    return "Run SEO Audit + Competitor Scan";
  }

  if (cmd.includes("new client seo")) {
    return "Start Full SEO Workflow";
  }

  // ===== ADS =====
  if (cmd.includes("ads low") || cmd.includes("low conversion")) {
    return "Optimize Campaign + Adjust Targeting";
  }

  // ===== SOCIAL =====
  if (cmd.includes("engagement low")) {
    return "Revise Content Strategy + Post Timing";
  }

  return "No AI decision matched";
}

module.exports = { decideTask };