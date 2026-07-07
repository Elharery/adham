const bg = document.getElementById("bg");

const symbols = ["❤", "♡", "♥", "•", "✿", "✨"];

for (let i = 0; i < 120; i++) {
    const p = document.createElement("div");

    p.className = "particle";
    p.innerHTML = symbols[Math.floor(Math.random() * symbols.length)];

    const size = Math.random() * 14 + 8;

    p.style.fontSize = size + "px";
    p.style.left = Math.random() * 100 + "vw";
    p.style.top = Math.random() * 100 + "vh";
    p.style.animationDuration = (4 + Math.random() * 8) + "s";
    p.style.animationDelay = (-Math.random() * 10) + "s";

    bg.appendChild(p);
}

const questions = [
    {
        question: "What is my favorite color?",
        answers: ["Blue", "Black", "Pink"],
        correct: 2
    },
    {
        question: "Which day do I love the most?",
        answers: ["Friday", "Monday", "Sunday"],
        correct: 0
    },
    {
        question: "Choose the correct answer ❤️",
        answers: ["You ❤️", "Nobody", "Me 😂"],
        correct: 0
    }
];

let current = 0;

const q = document.getElementById("question");
const ans = document.getElementById("answers");
const msg = document.getElementById("message");
const card = document.getElementById("card");

function shakeButton(button) {

    button.classList.remove("wrong");

    // إعادة تشغيل الأنيميشن
    void button.offsetWidth;

    button.classList.add("wrong");

    setTimeout(() => {
        button.classList.remove("wrong");
    }, 400);
}

function showQuestion() {

    msg.textContent = "";

    card.classList.remove("fade");
    void card.offsetWidth;
    card.classList.add("fade");

    q.textContent = questions[current].question;

    ans.innerHTML = "";

    questions[current].answers.forEach((text, index) => {

        const btn = document.createElement("button");
        btn.textContent = text;

        btn.addEventListener("click", function () {

            if (index === questions[current].correct) {

                current++;

                if (current < questions.length) {
                    launchConfetti()
                    setTimeout(showQuestion, 300);
                } else {
                    launchConfetti()
                    finish();
                }

            } else {

                msg.textContent = "❌ Wrong answer... Try again ❤️";
                shakeButton(btn);

            }

        });

        ans.appendChild(btn);

    });

}
function launchConfetti() {

    const icons = ["🎉", "🎊", "✨", "💖", "❤️"];

    for (let i = 0; i < 80; i++) {

        const item = document.createElement("div");

        item.className = "confetti";

        item.innerHTML = icons[Math.floor(Math.random() * icons.length)];

        item.style.left = Math.random() * 100 + "vw";

        item.style.fontSize = (18 + Math.random() * 18) + "px";

        item.style.animationDuration = (2 + Math.random() * 2) + "s";

        item.style.animationDelay = (Math.random() * 0.8) + "s";

        document.body.appendChild(item);

        item.addEventListener("animationend", () => {
            item.remove();
        });

    }

}

function finish() {

    card.innerHTML = `
        <div class="finish">
            <h2>🎉 Congratulations 🎉</h2>

            <p>
                You answered all the questions correctly ❤️
                <br><br>
                Thank you for playing 🌸
            </p>

            <br>
        <img src='img.jpg' />
        </div>
    `;
}

showQuestion();