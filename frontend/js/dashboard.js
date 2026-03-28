async function loadDashboard() {
  const token = localStorage.getItem("token");

  const res = await fetch("http://localhost:5000/api/dashboard", {
    headers: {
      "Authorization": token
    }
  });

  const data = await res.json();

  document.getElementById("revenue").innerText = data.totalRevenue || 0;
  document.getElementById("todayRevenue").innerText = data.todayRevenue || 0;
  document.getElementById("monthlyRevenue").innerText = data.monthlyRevenue || 0;
}

loadDashboard();