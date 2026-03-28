const cron = require("node-cron");
const { runWorkflow } = require("./workflows");
const { sendEmail, sendWhatsApp } = require("./notify");

function startScheduler() {

  console.log("Enterprise Scheduler Started");

  /* DAILY REPORT — 9AM */

  cron.schedule("0 9 * * *", async () => {

    const report = await runWorkflow("daily-seo");

    await sendEmail("Daily SEO Report", report);
    await sendWhatsApp(report);

  });


  /* WEEKLY REPORT — MONDAY */

  cron.schedule("0 10 * * 1", async () => {

    const report = await runWorkflow("client-report");

    await sendEmail("Weekly Client Report", report);
    await sendWhatsApp(report);

  });

}

module.exports = { startScheduler };