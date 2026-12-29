
// ==========================
// SLIDE NAVIGATION
// ==========================

function nextSlide(slideNumber) {

    const currentSlide = document.querySelector(".slide.active");

    if (currentSlide) {
        currentSlide.classList.remove("active");
    }

    const next = document.getElementById("slide" + slideNumber);

    if (next) {
        next.classList.add("active");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// ==========================
// ANSWER YES
// ==========================

function answerYes() {

    const currentSlide = document.querySelector(".slide.active");

    if (currentSlide) {
        currentSlide.classList.remove("active");
    }

    document.getElementById("slideYes").classList.add("active");

    createHearts();
}


// ==========================
// ANSWER NO
// ALERT ERROR ONLY
// ==========================

function answerNo() {

    alert(
        "ERROR 404 ⚠️\n\n" +
        "Oops! Something went wrong.\n\n" +
        "This option is currently unavailable. 😭"
    );

    // Tidak ada perpindahan slide.
    return false;
}


// ==========================
// MUSIC PLAYER
// ==========================

const music = document.getElementById("backgroundMusic");

const musicButton = document.getElementById("musicButton");

const musicIcon = document.getElementById("musicIcon");

const musicText = document.getElementById("musicText");

let isPlaying = false;


async function toggleMusic() {

    if (!isPlaying) {

        try {

            await music.play();

            isPlaying = true;

            musicIcon.textContent = "♫";

            musicText.textContent = "PLAYING";

            musicButton.classList.add("playing");

        } catch (error) {

            musicText.textContent = "TRY AGAIN";

            console.log("Musik belum bisa diputar:", error);

        }

    } else {

        music.pause();

        isPlaying = false;

        musicIcon.textContent = "♫";

        musicText.textContent = "PLAY MUSIC";

        musicButton.classList.remove("playing");

    }
}


// ==========================
// HEART ANIMATION
// ==========================

function createHearts() {

    const symbols = ["♡", "♥", "✳"];

    for (let i = 0; i < 18; i++) {

        const heart = document.createElement("div");

        heart.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        heart.style.position = "fixed";

        heart.style.left = Math.random() * 100 + "vw";

        heart.style.top = "-30px";

        heart.style.fontSize =
            (15 + Math.random() * 20) + "px";

        heart.style.color = "#91ad53";

        heart.style.pointerEvents = "none";

        heart.style.zIndex = "100";

        heart.style.transition =
            "transform 4s linear, opacity 4s ease";

        document.body.appendChild(heart);

        requestAnimationFrame(() => {

            heart.style.transform =
                `translateY(${window.innerHeight + 100}px) rotate(${Math.random() * 360}deg)`;

            heart.style.opacity = "0";

        });

        setTimeout(() => {

            heart.remove();

        }, 4200);

    }

}
