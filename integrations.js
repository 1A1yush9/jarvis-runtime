// integrations.js — Phase-9 Simple Real Data Layer (SAFE)

function getAnalytics() {

  // 👉 simple safe mock (replace later with GA API)

  return {
    traffic: 8420,
    users: 5210,
    leads: 134,
    conversions: 62
  };
}


function getSearchConsole() {

  return {
    clicks: 1290,
    impressions: 34200,
    ctr: "3.7%",
    position: 11.4
  };
}


function getAdsData() {

  return {
    spend: "₹12,300",
    conversions: 48,
    cpa: "₹256",
    roas: "3.2x"
  };
}


module.exports = {
  getAnalytics,
  getSearchConsole,
  getAdsData
};