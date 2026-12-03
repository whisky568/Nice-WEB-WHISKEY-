// بيانات وهمية للمحادثات
const chats = [
    { id: 1, name: "أحمد محمد", lastMsg: "كيف حالك اليوم؟", avatar: "https://i.pravatar.cc/150?u=1", status: "متصل" },
    { id: 2, name: "مجموعة المبرمجين", lastMsg: "تم تحديث الكود بنجاح", avatar: "https://i.pravatar.cc/150?u=2", status: "3 رسائل جديدة" },
    { id: 3, name: "سارة علي", lastMsg: "شكراً جزيلاً لك!", avatar: "https://i.pravatar.cc/150?u=3", status: "آخر ظهور منذ ساعة" },
    { id: 4, name: "بوت التليجرام", lastMsg: "أنا جاهز لمساعدتك", avatar: "https://i.pravatar.cc/150?u=4", status: "بوت" },
];

const chatListContainer = document.getElementById('chatList');
const messagesContainer = document.getElementById('messagesContainer');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const currentChatName = document.getElementById('currentChatName');
const currentChatAvatar = document.getElementById('currentChatAvatar');

// 1. عرض قائمة الدردشات
function loadChats() {
    chatListContainer.innerHTML = '';
    chats.forEach(chat => {
        const div = document.createElement('div');
        div.className = 'chat-item';
        div.innerHTML = `
            <img src="${chat.avatar}" class="avatar">
            <div class="chat-info">
                <h4>${chat.name}</h4>
                <p>${chat.lastMsg}</p>
            </div>
        `;
        div.onclick = () => selectChat(chat, div);
        chatListContainer.appendChild(div);
    });
}

// 2. اختيار محادثة
function selectChat(chat, element) {
    // تغيير الـ Active Class
    document.querySelectorAll('.chat-item').forEach(item => item.classList.remove('active'));
    element.classList.add('active');

    // تحديث الهيدر
    currentChatName.innerText = chat.name;
    currentChatAvatar.src = chat.avatar;

    // مسح الرسائل القديمة وعرض رسالة ترحيب
    messagesContainer.innerHTML = `
        <div class="message received">مرحباً! أنت الآن تتحدث مع ${chat.name}</div>
    `;
}

// 3. إرسال رسالة
function sendMessage() {
    const text = messageInput.value.trim();
    if (text === "") return;

    // إضافة رسالة المستخدم
    const msgDiv = document.createElement('div');
    msgDiv.className = 'message sent';
    msgDiv.innerText = text;
    messagesContainer.appendChild(msgDiv);

    // مسح المدخلات
    messageInput.value = "";

    // التمرير لأسفل تلقائياً
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    // محاكاة رد تلقائي بعد ثانية
    setTimeout(() => {
        const replyDiv = document.createElement('div');
        replyDiv.className = 'message received';
        replyDiv.innerText = "هذا رد تلقائي من المحاكاة 🤖";
        messagesContainer.appendChild(replyDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }, 1000);
}

// الأحداث (Events)
sendBtn.onclick = sendMessage;
messageInput.onkeypress = (e) => {
    if (e.key === 'Enter') sendMessage();
};

// التشغيل الأولي
loadChats();