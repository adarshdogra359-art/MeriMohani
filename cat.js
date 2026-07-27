const message = document.getElementById("message");
const nextBtn = document.getElementById("nextBtn");

const messages = [
"🐱 Meow! Happy Birthday Madam !! 🎂💖",
"🤫 I have a tiny secret...",
"❤️ Someone loves you more than words can say...",
"🥹 He wants to ask you something very special..."
];

let i = 0;

function showMessage() {
    message.innerHTML = messages[i];

    if (i < messages.length - 1) {
        i++;
        setTimeout(showMessage, 3500);
    } else {
        nextBtn.style.display = "inline-block";
    }
}

setTimeout(showMessage, 1500);

nextBtn.onclick = () => {
    window.location.href = "forever.html";
}; 