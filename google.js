require("dotenv").config();
const { google } = require("googleapis");

/* AUTH */

const auth = new google.auth.JWT(
  process.env.GOOGLE_CLIENT_EMAIL,
  null,
  process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n"),
  [
    "https://www.googleapis.com/auth/analytics.readonly",
    "https://www.googleapis.com/auth/webmasters.readonly"
  ]
);

/* GA4 DATA */

async function getGA() {

  const analyticsData = google.analyticsdata({
    version: "v1beta",
    auth
  });

  const res = await analyticsData.properties.runReport({
    property: `properties/${process.env.GA_PROPERTY_ID}`,
    requestBody: {
      dateRanges: [{ startDate: "7daysAgo", endDate: "today" }],
      metrics: [
        { name: "activeUsers" },
        { name: "conversions" }
      ]
    }
  });

  return res.data;
}

/* SEARCH CONSOLE */

async function getGSC() {

  const searchconsole = google.searchconsole({
    version: "v1",
    auth
  });

  const res = await searchconsole.searchanalytics.query({
    siteUrl: process.env.GSC_SITE_URL,
    requestBody: {
      startDate: "2025-01-01",
      endDate: "today",
      dimensions: ["query"],
      rowLimit: 5
    }
  });

  return res.data;
}

module.exports = { getGA, getGSC };