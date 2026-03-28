// data.js — Phase-8 Monitoring Data Engine

function getAgencyData() {
  return {
    traffic: Math.floor(Math.random() * 10000),
    conversions: Math.floor(Math.random() * 200),
    engagement: Math.floor(Math.random() * 100)
  };
}

module.exports = { getAgencyData };