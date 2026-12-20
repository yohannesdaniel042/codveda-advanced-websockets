const socket = io();

const chatForm = document.getElementById("chat-form");
const messageInput = document.getElementById("message-input");
const messages = document.getElementById("messages");

chatForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const message = messageInput.value.trim();

    if (message) {
        socket.emit("chat message", message);
        messageInput.value = "";
    }
});

socket.on("chat message", (message) => {
    const messageElement = document.createElement("div");

    messageElement.classList.add("message");
    messageElement.textContent = message;

    messages.appendChild(messageElement);
    messages.scrollTop = messages.scrollHeight;
});