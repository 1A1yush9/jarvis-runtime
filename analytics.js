// analytics.js — Phase-7 Client Analytics

function getAnalytics(clientName) {

  const mockData = {
    traffic: Math.floor(Math.random()*10000),
    keywords: Math.floor(Math.random()*200),
    leads: Math.floor(Math.random()*50)
  };

  return `
Analytics for ${clientName}

Traffic: ${mockData.traffic}
Ranking Keywords: ${mockData.keywords}
Leads Generated: ${mockData.leads}
`;
}

module.exports = { getAnalytics };