// اختيار العناصر من الصفحة
const form = document.getElementById('confessionForm');
const messageInput = document.getElementById('messageInput');
const messagesContainer = document.getElementById('messagesContainer');

// عند تحميل الصفحة، نجيب الرسائل المحفوظة
document.addEventListener('DOMContentLoaded', loadMessages);

// عند الضغط على زر إرسال
form.addEventListener('submit', function(e) {
    e.preventDefault(); // منع إعادة تحميل الصفحة

    const messageText = messageInput.value.trim();

    if (messageText !== "") {
        // إنشاء رسالة جديدة
        const newMessage = {
            id: Date.now(),
            text: messageText,
            date: new Date().toLocaleDateString('ar-EG')
        };

        // حفظ الرسالة
        saveMessage(newMessage);

        // عرض الرسالة في الصفحة
        addMessageToDOM(newMessage);

        // تنظيف الخانة
        messageInput.value = "";
        alert("تم إرسال رسالتك بنجاح! 🕊️");
    }
});

// دالة حفظ الرسالة في المتصفح
function saveMessage(message) {
    let messages = getMessagesFromStorage();
    messages.push(message);
    localStorage.setItem('confessions', JSON.stringify(messages));
}

// دالة جلب الرسائل من الذاكرة
function getMessagesFromStorage() {
    let messages;
    if (localStorage.getItem('confessions') === null) {
        messages = [];
    } else {
        messages = JSON.parse(localStorage.getItem('confessions'));
    }
    return messages;
}

// دالة عرض الرسائل عند فتح الموقع
function loadMessages() {
    const messages = getMessagesFromStorage();
    messages.forEach(function(message) {
        addMessageToDOM(message);
    });
}

// دالة إنشاء شكل الرسالة في HTML
function addMessageToDOM(message) {
    const div = document.createElement('div');
    div.classList.add('message-card');
    
    div.innerHTML = `
        <p class="message-text">"${message.text}"</p>
        <span class="message-date">${message.date}</span>
    `;

    // إضافة الرسالة في بداية القائمة
    messagesContainer.prepend(div);
}