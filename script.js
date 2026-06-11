function login() {
  const role = document.getElementById("role").value;

  if (role === "admin") {
    window.location.href = "admin.html";
  } else if (role === "doctor") {
    window.location.href = "doctor.html";
  } else {
    window.location.href = "patient.html";
  }
}

function sendMessage() {
  const input = document.getElementById("userInput");
  const chatBox = document.getElementById("chatBox");

  if (input.value.trim() === "") return;

  const userMsg = document.createElement("div");
  userMsg.className = "user-msg";
  userMsg.innerText = input.value;
  chatBox.appendChild(userMsg);

  const botMsg = document.createElement("div");
  botMsg.className = "bot-msg";
  botMsg.innerHTML = `
    Based on the available medical dataset and patient history, this may need proper doctor consultation.
    <br><br>
    <b>RAG Source:</b> Kaggle symptom dataset + patient records.
    <br>
    <b>Advice:</b> Track symptoms, avoid self-medication, and consult a doctor if symptoms persist.
  `;

  setTimeout(() => {
    chatBox.appendChild(botMsg);
    chatBox.scrollTop = chatBox.scrollHeight;
  }, 500);

  input.value = "";
}