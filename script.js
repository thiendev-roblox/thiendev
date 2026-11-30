
// ==========================
// AUTOMATIC YEAR
// ==========================
const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}


// ==========================
// AVATAR FALLBACK
// ==========================
const avatar = document.getElementById("avatar");

if (avatar) {
    avatar.onerror = function () {
        this.onerror = null;
        this.src = "https://placehold.co/200x200/171717/ffffff?text=TD";
    };
}


// ==========================
// PROFILE CARD EFFECT
// ==========================
const card = document.querySelector(".profile-card");

if (card) {
    card.addEventListener("mousemove", function (event) {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const rotateY = (x - rect.width / 2) / 50;
        const rotateX = (rect.height / 2 - y) / 50;

        card.style.transform =
            `translateY(-5px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener("mouseleave", function () {
        card.style.transform = "";
    });
}


// ==========================
// MUSIC PLAYER
// ==========================
const music = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const volume = document.getElementById("volume");

if (music && musicToggle && volume) {

    music.volume = 0.3;

    // Play / Pause
    musicToggle.addEventListener("click", async function () {

        if (music.paused) {
            try {
                await music.play();
                musicToggle.textContent = "Ⅱ";

            } catch (error) {
                console.error("Music error:", error);

                alert("Không phát được nhạc: " + error.message);
            }

        } else {
            music.pause();
            musicToggle.textContent = "▶";
        }
    });

    // Volume
    volume.addEventListener("input", function () {
        music.volume = Number(volume.value);
    });

    // Update button
    music.addEventListener("play", function () {
        musicToggle.textContent = "Ⅱ";
    });

    music.addEventListener("pause", function () {
        musicToggle.textContent = "▶";
    });

    // Music loading error
    music.addEventListener("error", function () {
        console.error("Không tải được file nhạc:", music.error);
    });

} else {
    console.error("Không tìm thấy các thành phần Music Player trong HTML!");
}
