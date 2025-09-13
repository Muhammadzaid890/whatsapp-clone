// socket.io connection
const socket = io();

// Elements
const form = document.getElementById("chat-form");
const input = document.getElementById("msg");
const messagesDiv = document.getElementById("messages");

// Function to show message
function addMessage(msg, type) {
  const div = document.createElement("div");
  div.classList.add("message", type);
  div.innerText = msg;
  messagesDiv.appendChild(div);

  // Auto scroll to latest message
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

// Purane messages load karna
socket.on("messages", (msgs) => {
  msgs.forEach((msg) => addMessage(msg, "received"));
});

// Naya message receive
socket.on("chat message", (msg) => {
  addMessage(msg, "received");
});

// Form submit (naya message bhejna)
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const msg = input.value;
  if (msg.trim() !== "") {
    addMessage(msg, "sent"); // frontend me show karo
    socket.emit("chat message", msg); // backend bhejo
    input.value = ""; // clear input
  }
});