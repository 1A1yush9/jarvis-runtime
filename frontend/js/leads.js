async function loadLeads() {
  const leads = await getData("/leads");

  const table = document.getElementById("leadsTable");
  table.innerHTML = `
    <tr>
      <th>Name</th>
      <th>Phone</th>
      <th>Stage</th>
      <th>Intent</th>
      <th>Action</th>
    </tr>
  `;

  leads.forEach(l => {
    const row = `
      <tr>
        <td>${l.name}</td>
        <td>${l.phone}</td>
        <td>${l.stage}</td>
        <td>${l.intent}</td>
        <td>
          <button onclick="markHot('${l._id}')">🔥 Hot</button>
        </td>
      </tr>
    `;
    table.innerHTML += row;
  });
}

async function markHot(id) {
  await fetch("http://localhost:5000/api/leads/" + id, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ intent: "hot" })
  });

  loadLeads();
}

loadLeads();