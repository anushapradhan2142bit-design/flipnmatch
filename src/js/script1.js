const audio = document.getElementById("bgAudio");
let s = {
    setting: document.getElementById("setting"),
    music: document.getElementById("music"),
    sound: document.getElementById("sound"),
    mm: document.getElementById("mm"),
    mu: document.getElementById("mu"),
    sm: document.getElementById("sm"),
    su: document.getElementById("su")
};
s.setting.addEventListener("click", function () {
    s.music.classList.toggle("hidden");
    s.sound.classList.toggle("hidden");
});

s.mu.addEventListener("click", function () {
    s.mm.classList.remove("hidden");
    s.mu.classList.add("hidden");
    audio.pause();

    localStorage.setItem("music", "off");
});

s.mm.addEventListener("click", function () {
    s.mu.classList.remove("hidden");
    s.mm.classList.add("hidden");
    audio.play();

    localStorage.setItem("music", "on");
});

s.su.addEventListener("click", function () {
    s.sm.classList.remove("hidden");
    s.su.classList.add("hidden");

    localStorage.setItem("sound", "off");
});

s.sm.addEventListener("click", function () {
    s.su.classList.remove("hidden");
    s.sm.classList.add("hidden");

    localStorage.setItem("sound", "on");
});

window.addEventListener("load", (event) => {
    event.preventDefault();
    audio.loop = true;

    const musicSetting = localStorage.getItem("music");
    const soundSetting = localStorage.getItem("sound");

    if (musicSetting === "off") {
        audio.pause();
        s.mm.classList.remove("hidden");
        s.mu.classList.add("hidden");
    } else {
        audio.play();
        s.mu.classList.remove("hidden");
        s.mm.classList.add("hidden");
    }

    if (soundSetting === "off") {
        s.sm.classList.remove("hidden");
        s.su.classList.add("hidden");
    } else {
        s.su.classList.remove("hidden");
        s.sm.classList.add("hidden");
    }
});

document.addEventListener("click", () => {
    const musicSetting = localStorage.getItem("music");

    if (musicSetting === "on") {
        audio.play().catch(() => {});
    }
}, { once: true });

function flipCard() {
    document.querySelectorAll(".card").forEach(card => {
        card.addEventListener("click", (event) => {
            event.preventDefault();
            card.classList.toggle("rotate-y-180");

        });
    });
} flipCard();

const popup = document.getElementById("popup");
const popupText = document.getElementById("popup-text");
const restartBtn = document.getElementById("restart");
const popupBox = document.getElementById("popupBox");

const defaultButtons = document.getElementById("defaultButtons");
const confirmButtons = document.getElementById("confirmButtons");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

function showWin() {
    clearInterval(timerInterval);

    popup.classList.remove("hidden");
    popup.classList.add("flex");

    popupText.innerText = "🎉 You Won! Total moves = " + count;

    defaultButtons.classList.remove("hidden");
    confirmButtons.classList.add("hidden");
}

function showLose() {
    popup.classList.remove("hidden");
    popup.classList.add("flex");

    popupText.innerText = "😢 Time's up! Total moves = " + count;

    defaultButtons.classList.remove("hidden");
    confirmButtons.classList.add("hidden");
}


function goBack() {

    popup.classList.remove("hidden");
    popup.classList.add("flex");

    popupText.innerText = "Do you want to leave the game?";

    defaultButtons.classList.add("hidden");
    confirmButtons.classList.remove("hidden");
}

restartBtn.addEventListener("click", () => {
    if (restartBtn.innerHTML == "Leave") {
        window.location.href = "index.html";
    }
    else {
        location.reload();
    }
});

yesBtn.addEventListener("click", () => {
    window.location.href = "index.html"; // go home
});

noBtn.addEventListener("click", () => {
    popup.classList.add("hidden");
    popup.classList.remove("flex");
});

const cards = document.querySelectorAll(".card");
const countDisplay = document.getElementById("count");

let count = 0;
let flippedCards = [];
let lockBoard = false;

cards.forEach(card => {
    card.addEventListener("click", () => {
        if (lockBoard) return;
        if (flippedCards.includes(card)) return;

        card.style.transform = "rotateY(180deg)";
        flippedCards.push(card);

        if (flippedCards.length === 2) {
            lockBoard = true;

            setTimeout(() => {
                checkMatch();
            }, 800);
        }
    });
});

function checkMatch() {
    const [card1, card2] = flippedCards;

    const img1 = card1.querySelector("img").src;
    const img2 = card2.querySelector("img").src;

    if (img1 === img2) {
        count++;
        countDisplay.textContent = count;

        card1.style.pointerEvents = "none";
        card2.style.pointerEvents = "none";

        if (count === cards.length / 2) {
            showWin();
        }

        flippedCards = [];
        lockBoard = false;
    } else {
        card1.style.transform = "rotateY(0deg)";
        card2.style.transform = "rotateY(0deg)";

        flippedCards = [];
        lockBoard = false;
    }
}

const homeText = document.getElementById("home");
homeText.addEventListener("click", (event) => {
    event.preventDefault();
    goBack();
})


const images = [
    "dog.webp", "dog.webp",
    "cat.webp", "cat.webp",
    "fox.webp", "fox.webp",
    "panda.webp", "panda.webp",
    "rabbit.webp", "rabbit.webp",
    "bear.webp", "bear.webp",
    "girrafe.webp", "girrafe.webp",
    "lion.webp", "lion.webp",
    "tiger.webp", "tiger.webp",
    "hippo.webp", "hippo.webp",
    "penguin.webp", "penguin.webp",
    "monkey.webp", "monkey.webp",
];
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

const cardImages = [
    "src/images/dog.webp", "src/images/dog.webp",
    "src/images/cat.webp", "src/images/cat.webp",
    "src/images/fox.webp", "src/images/fox.webp",
    "src/images/panda.webp", "src/images/panda.webp",
    "src/images/rabbit.webp", "src/images/rabbit.webp",
    "src/images/bear.webp", "src/images/bear.webp",
    "src/images/tiger.webp", "src/images/tiger.webp",
    "src/images/penguin.webp", "src/images/penguin.webp",
    "src/images/girraffe.webp", "src/images/girraffe.webp",
    "src/images/lion.webp", "src/images/lion.webp",
    "src/images/hippo.webp", "src/images/hippo.webp",
    "src/images/monkey.webp", "src/images/monkey.webp",
];

shuffle(cardImages);

cards.forEach((card, index) => {
    const img = card.querySelector("img");
    img.src = cardImages[index];
});
window.onload = () => {
    shuffle(cardImages);

    cards.forEach((card, index) => {
        card.querySelector("img").src = cardImages[index];
    });
};
let duration = 90; // seconds
let timeLeft = duration;
let timerInterval;

timerInterval = setInterval(() => {
    if (timeLeft > 0) {
        timeLeft--;
        updateDisplay();
    } else {
        clearInterval(timerInterval);
        showLose();
    }
}, 1000);

function updateDisplay() {
    document.getElementById('timer-text').textContent = `${timeLeft}s`;
    const progress = ((duration - timeLeft) / duration) * 100;
    document.getElementById('timer-bar').style.width = progress + "%";
}
updateDisplay();
