(function () {
    // ====== CONFIG ======
    const WEBHOOK_URL = "https://daffinomercy.app.n8n.cloud/webhook-test/smart-thesis-finder";

    // ====== CREATE CHAT BUBBLE ======
    const bubble = document.createElement("div");
    bubble.id = "custom-chat-bubble";
    bubble.style = `
        position: fixed;
        bottom: 20px; 
        right: 20px;
        background: #007bff;
        color: #fff;
        padding: 12px 18px;
        border-radius: 25px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        cursor: pointer;
        z-index: 999999;
        font-family: sans-serif;
    `;
    bubble.innerText = "Chat 💬";
    document.body.appendChild(bubble);

    // ====== CREATE CHAT WINDOW ======
    const chat = document.createElement("div");
    chat.id = "custom-chat-window";
    chat.style = `
        display: none;
        position: fixed;
        bottom: 80px;
        right: 20px;
        width: 320px;
        height: 460px;
        background: #ffffff;
        border-radius: 10px;
        box-shadow: 0 0 15px rgba(0,0,0,0.15);
        padding: 0;
        overflow: hidden;
        z-index: 999999;
        font-family: sans-serif;
        display: flex;
        flex-direction: column;
    `;
    chat.innerHTML = `
        <div style="background:#007bff; color:white; padding:12px; font-size:16px;">Chatbot</div>
        <div id="chat-messages" style="flex:1; padding:10px; overflow-y:auto; font-size:14px;"></div>
        <input id="chat-input" type="text" placeholder="Tulis pesan..." 
        style="border:none; border-top:1px solid #eee; padding:12px; font-size:14px; outline:none;">
    `;
    document.body.appendChild(chat);

    // ====== SHOW CHAT WINDOW ======
    bubble.onclick = () => {
        chat.style.display = "flex";
    };

    // ====== CHAT LOGIC ======
    const messagesBox = document.getElementById("chat-messages");
    const inputBox = document.getElementById("chat-input");

    function addMessage(sender, text) {
        const div = document.createElement("div");
        div.innerHTML = <b>${sender}:</b> ${text};
        div.style.marginBottom = "8px";
        messagesBox.appendChild(div);
        messagesBox.scrollTop = messagesBox.scrollHeight;
    }

    inputBox.addEventListener("keydown", async function (e) {
        if (e.key === "Enter" && inputBox.value.trim() !== "") {
            const msg = inputBox.value.trim();
            inputBox.value = "";

            addMessage("Kamu", msg);

            try {
                const response = await fetch(WEBHOOK_URL, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ message: msg })
                });

                const data = await response.json();
                addMessage("Bot", data.reply || "(Tanpa balasan)");
                
            } catch (err) {
                addMessage("Bot", "Error koneksi...");
            }
        }
    });
})();
