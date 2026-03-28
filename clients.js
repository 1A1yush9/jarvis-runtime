// clients.js — Phase-7 Client Manager

const clients = [
  { id: 1, name: "Client A", niche: "Ecommerce" },
  { id: 2, name: "Client B", niche: "Local Business" },
  { id: 3, name: "Client C", niche: "SaaS" }
];

function getClients() {
  return clients;
}

function findClient(name) {
  return clients.find(c => 
    c.name.toLowerCase().includes(name.toLowerCase())
  );
}

module.exports = { getClients, findClient };