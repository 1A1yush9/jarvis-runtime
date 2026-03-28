const BASE_URL = "http://localhost:5000/api";

async function getData(endpoint) {
  const res = await fetch(BASE_URL + endpoint);
  return res.json();
}