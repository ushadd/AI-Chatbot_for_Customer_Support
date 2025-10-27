document.addEventListener("DOMContentLoaded", () => {
  const inputField = document.getElementById("user-input");
  const sendButton = document.getElementById("send-btn");
  const chatBox = document.getElementById("chat-box");

  // Function to send a message
  async function sendMessage() {
    const message = inputField.value.trim();
    if (!message) return;

    // Display user message
    const userMsgDiv = document.createElement("div");
    userMsgDiv.className = "user-message";
    userMsgDiv.textContent = message;
    chatBox.appendChild(userMsgDiv);

    inputField.value = "";
    chatBox.scrollTop = chatBox.scrollHeight;

    try {
      // Send message to server
      const response = await fetch("/get", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });

      const data = await response.json();
      const botMessage = data.response;

      // Display bot message after a short delay
      setTimeout(() => {
        const botMsgDiv = document.createElement("div");
        botMsgDiv.className = "bot-message";
        botMsgDiv.textContent = data.response;
        chatBox.appendChild(botMsgDiv);
        chatBox.scrollTop = chatBox.scrollHeight;
      }, 600);

    } catch (error) {
      console.error("Error fetching bot response:", error);
      const errorMsgDiv = document.createElement("div");
      errorMsgDiv.className = "bot-message";
      errorMsgDiv.textContent = "Oops! Something went wrong. Try again.";
      chatBox.appendChild(errorMsgDiv);
      chatBox.scrollTop = chatBox.scrollHeight;
    }
  }

  // Event listeners
  sendButton.addEventListener("click", sendMessage);

  inputField.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      e.preventDefault(); // Prevent newline in input
      sendMessage();
    }
  });
});
