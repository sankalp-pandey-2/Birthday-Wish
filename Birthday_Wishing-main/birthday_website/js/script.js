
// ==============================
// INITIALIZATION
// ==============================

const scenes = [...document.querySelectorAll(".scene")];

let current = 0;
let muted = false;

const music = document.querySelector("#music");
music.volume = 0.45;


// ==============================
// PERSONALIZED NAME
// ==============================

document.querySelectorAll("[data-name]").forEach(element => {
    element.textContent = birthday.name;
});


// ==============================
// BIRTHDAY LETTER
// ==============================

birthday.letter.forEach(text => {
    const p = document.createElement("p");
    p.textContent = text;
    document.querySelector("#letter").appendChild(p);
});


// ==============================
// PERSONAL PHOTO GALLERY
// ==============================

const gallery = document.querySelector("#photos");

gallery.innerHTML = "";

birthday.photos.forEach((src, index) => {

    const card = document.createElement("div");
    card.className = "polaroid";

    const img = document.createElement("img");

    img.src = src;
    img.alt = `Beautiful memory ${index + 1}`;
    img.loading = "lazy";
    img.style.objectFit = "cover";
    img.style.width = "100%";

    const caption = document.createElement("span");

    caption.textContent =
        birthday.captions?.[index] ||
        `Beautiful memory ${index + 1}`;

    img.addEventListener("error", () => {
        console.warn("Photo not found:", src);
        card.remove();
    });

    card.appendChild(img);
    card.appendChild(caption);

    gallery.appendChild(card);
});


// ==============================
// CONFETTI ANIMATION
// ==============================

function celebrate() {

    const colors = [
        "#e98aaa",
        "#f3cb65",
        "#a8c8e9",
        "#c7a5df"
    ];

    for (let i = 0; i < 65; i++) {

        const confetti = document.createElement("i");

        confetti.className = "confetti";
        confetti.style.left = Math.random() * 100 + "%";
        confetti.style.background = colors[i % colors.length];

        confetti.style.setProperty(
            "--drift",
            Math.random() * 200 - 100 + "px"
        );

        confetti.style.animationDelay =
            Math.random() * 0.8 + "s";

        document.querySelector("#confetti")
            .appendChild(confetti);

        setTimeout(() => confetti.remove(), 4000);
    }
}


// ==============================
// SCENE TRANSITIONS
// ==============================

function show(n) {

    if (n < 0 || n >= scenes.length) return;

    scenes[current].classList.remove("active");

    current = n;

    document.querySelector("#progress").style.width =
        ((n + 1) / scenes.length * 100) + "%";

    scenes[n].classList.add("active");

    window.scrollTo(0, 0);

    if (n === 2 || n === 7) {
        celebrate();
    }
}

document.querySelectorAll("[data-next]").forEach(button => {

    button.onclick = () => {

        if (!muted) {
            music.play().catch(() => {});
        }

        show(current + 1);
    };
});


// ==============================
// MUSIC CONTROL
// ==============================

document.querySelector("#sound").onclick = () => {

    muted = !muted;

    if (muted) {
        music.pause();
    } else {
        music.play().catch(() => {});
    }

    document.querySelector("#sound").textContent =
        muted ? "♫ ×" : "♫";
};


// ==============================
// OPEN BIRTHDAY SURPRISE
// ==============================

const openGift = document.querySelector("#openGift");

openGift.addEventListener("click", () => {

    openGift.disabled = true;

    if (!muted) {
        music.play().catch(() => {});
    }

    scenes[0].classList.add("unwrapping");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    setTimeout(() => {
        show(1);
    }, reducedMotion ? 0 : 850);
});


// ==============================
// TURN ON THE LIGHTS
// ==============================

document.querySelector("#lights").onclick = () => {

    scenes[1].classList.add("lit");

    document.querySelector("#lights").disabled = true;

    setTimeout(() => {
        show(2);
    }, 1500);
};


// ==============================
// CAKE CUTTING
// ==============================

let cut = false;

document.querySelector("#cut").onclick = () => {

    if (cut) {
        show(4);
        return;
    }

    cut = true;

    document.querySelector("#cutCake")
        .classList.add("cut");

    document.querySelector("#cutTitle").textContent =
        "You did it! 🎉";

    document.querySelector("#cutText").textContent =
        "The first slice is yours.";

    document.querySelector("#cut").textContent =
        "Make a wish";

    celebrate();
};


// ==============================
// MAKE A WISH
// ==============================

let wish = false;

document.querySelector("#wish").onclick = () => {

    if (wish) {
        show(5);
        return;
    }

    wish = true;

    document.querySelector("#wishTitle").textContent =
        "Your wish is on its way ✨";

    document.querySelector("#wishText").textContent =
        "May every little dream come true.";

    document.querySelector("#wish").textContent =
        "See your memories";

    celebrate();
};


// ==============================
// REPLAY SURPRISE
// ==============================

document.querySelector("#replay").onclick = () => {
    location.reload();
};
