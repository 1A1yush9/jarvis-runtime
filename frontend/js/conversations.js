async function loadChats() {
  const leadId = document.getElementById("leadId").value;

  const chats = await getData("/conversations/" + leadId);

  const box = document.getElementById("chatBox");
  box.innerHTML = "";

  chats.forEach(c => {
    box.innerHTML += `<p><b>${c.sender}:</b> ${c.message}</p>`;
  });
}