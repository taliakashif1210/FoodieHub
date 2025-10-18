function loadChatbot() {
  let chatbotPath = "pages/chatbot.html";
  const currentPath = window.location.pathname;

  if (currentPath.includes("/pages/")) {
    chatbotPath = "../pages/chatbot.html";
  }

  fetch(chatbotPath)
    .then(response => {
      if (!response.ok) throw new Error("Failed to load chatbot.html");
      return response.text();
    })
    .then(html => {
      const chatbotContainer = document.createElement("div");
      chatbotContainer.innerHTML = html;
      document.body.appendChild(chatbotContainer);

      const scriptTag = chatbotContainer.querySelector("script");
      if (scriptTag) {
        const newScript = document.createElement("script");
        newScript.textContent = scriptTag.textContent;
        document.body.appendChild(newScript);
      }

      console.log("✅ Chatbot loaded successfully");
    })
    .catch(error => {
      console.error("❌ Error loading chatbot:", error);
    });
}

document.addEventListener("DOMContentLoaded", loadChatbot);
