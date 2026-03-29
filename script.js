function sendMessage() {
  const username = document.getElementById("username").value.trim();
  const messageInput = document.getElementById("messageInput");
  const imageInput = document.getElementById("imageInput");
  const chatBox = document.getElementById("chatBox");

  const message = messageInput.value.trim();
  const imageUrl = imageInput.value.trim();

  if (!username || (!message && !imageUrl)) {
    return;
  }

  const firstLetter = username.charAt(0).toUpperCase();

  const newMessage = document.createElement("div");
  newMessage.classList.add("message");

  let imageHtml = "";
  if (imageUrl) {
    imageHtml = `<img src="${imageUrl}" alt="Toegevoegde afbeelding">`;
  }

  newMessage.innerHTML = `
    <div class="avatar">${firstLetter}</div>
    <div class="message-content">
      <div class="message-top">
        <span class="username">${username}</span>
        <span class="time">nu</span>
      </div>
      <p>${message}</p>
      ${imageHtml}
    </div>
  `;

  chatBox.appendChild(newMessage);

  messageInput.value = "";
  imageInput.value = "";
  chatBox.scrollTop = chatBox.scrollHeight;
}
