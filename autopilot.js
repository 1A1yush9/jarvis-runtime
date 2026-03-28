// autopilot.js — Phase-8 AI Autopilot Engine

const { getAgencyData } = require("./data");
const { runWorkflow } = require("./workflows");

async function startAutopilot() {

  console.log("AI Autopilot Started (Phase-8)");

  setInterval(async () => {

    const data = getAgencyData();

    console.log("AUTOPILOT CHECK:", data);

    if (data.traffic < 2000) {
      console.log("[AUTO] Low traffic → Running SEO workflow");
      console.log(await runWorkflow("daily-seo"));
    }

    if (data.conversions < 50) {
      console.log("[AUTO] Low conversions → Running client report workflow");
      console.log(await runWorkflow("client-report"));
    }

    if (data.engagement < 30) {
      console.log("[AUTO] Low engagement → Running social workflow");
      console.log(await runWorkflow("social"));
    }

  }, 120000); // every 2 min

}

module.exports = { startAutopilot };