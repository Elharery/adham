const bg = document.getElementById("background");

for (let i = 1; i <= 15; i++) {

    const ball = document.createElement("div");
    ball.className = "ball";

    // حجم الكرة (18px - 35px)
    const size = Math.random() * 17 + 18;

    ball.style.width = size + "px";
    ball.style.height = size + "px";
    ball.style.fontSize = (size / 2.5) + "px";

    // ضمان ظهور الكرة بالكامل داخل الشاشة
    const maxX = window.innerWidth - size;
    const maxY = window.innerHeight - size;

    ball.style.left = Math.random() * maxX + "px";
    ball.style.top = Math.random() * maxY + "px";

    // مدة الأنيميشن
    ball.style.animationDuration = (10 + Math.random() * 10) + "s";

    // تأخير عشوائي للأنيميشن
    ball.style.animationDelay = (-Math.random() * 20) + "s";

    ball.textContent = i;

    bg.appendChild(ball);
}

document.getElementById("loginBtn").addEventListener("click", function () {

    const pass = document.getElementById("password").value;

    if (pass === "1234") {

        document.body.style.transition = "opacity .7s";
        document.body.style.opacity = "0";

        setTimeout(() => {
            // location.href = "home.html";
            alert("Correct Password !, Moving To Next Page");
            location.href = '2ndpage/';
        }, 700);

    } else {

        document.getElementById("error").textContent = "Wrong password.";

    }

});