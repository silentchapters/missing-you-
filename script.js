
/* =====================================
   A PLACE WHERE WE CAN BREATHE
   A little magic for Mamma
===================================== */


/* ===== 1. OPENING BUTTON ===== */

const beginButton = document.getElementById("beginButton");
const messageSection = document.getElementById("messageSection");

if (beginButton && messageSection) {
    beginButton.addEventListener("click", () => {
        messageSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
}


/* ===== 2. GENTLE SECTION REVEALS ===== */

const revealSections = document.querySelectorAll(
    ".message-section, .understanding-section, .reflection-section"
);

revealSections.forEach(section => {
    section.style.opacity = "0";
    section.style.transform = "translateY(35px)";
    section.style.transition =
        "opacity 1.2s ease, transform 1.2s ease";
});

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

            revealObserver.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

revealSections.forEach(section => {
    revealObserver.observe(section);
});


/* ===== 3. SHOOTING STARS ===== */

function createShootingStar() {

    const sky = document.querySelector(".ambient-background");

    if (!sky) return;

    const star = document.createElement("div");

    star.style.position = "absolute";
    star.style.top = Math.random() * 65 + "%";
    star.style.left = Math.random() * 85 + "%";

    star.style.width = "3px";
    star.style.height = "3px";
    star.style.borderRadius = "50%";

    star.style.background = "#ffffff";

    star.style.boxShadow =
        "0 0 12px 3px rgba(220, 195, 255, 0.9)";

    star.style.pointerEvents = "none";
    star.style.zIndex = "1";

    sky.appendChild(star);

    star.animate([

        {
            transform: "translate(0, 0)",
            opacity: 0
        },

        {
            transform: "translate(-50px, 40px)",
            opacity: 1
        },

        {
            transform: "translate(-160px, 120px)",
            opacity: 0
        }

    ], {
        duration: 1500,
        easing: "ease-out"
    });

    setTimeout(() => {
        star.remove();
    }, 1600);
}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setInterval(createShootingStar, 5000);
}


/* ===== 4. RESPECT REDUCED MOTION ===== */

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.style.scrollBehavior = "auto";
}


/* ===== 5. FULL MOON CLICK INTERACTION ===== */

const fullMoonButton = document.getElementById("fullMoonButton");
const moonHiddenContent = document.getElementById("moonHiddenContent");
const moonHint = document.getElementById("moonHint");

if (fullMoonButton && moonHiddenContent) {

    fullMoonButton.addEventListener("click", () => {

        moonHiddenContent.hidden = false;

        if (moonHint) {
            moonHint.classList.add("moon-hint-hidden");
        }

        fullMoonButton.setAttribute("aria-expanded", "true");

        moonHiddenContent.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

}



/* ===== 6. YES / NO RESPONSE + ROSE PETAL CELEBRATION ===== */

const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");

const yesResponse = document.getElementById("yesResponse");
const noResponse = document.getElementById("noResponse");
const moonBibleVerse = document.getElementById("moonBibleVerse");


/* ===== ROSE PETAL BURST ===== */

function createPetalCelebration() {

    // Respect the visitor's reduced-motion preference.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    if (!yesButton) return;

    const buttonRect = yesButton.getBoundingClientRect();

    const originX = buttonRect.left + buttonRect.width / 2;
    const originY = buttonRect.top + buttonRect.height / 2;

    const colors = [
        "#b51235",
        "#e63961",
        "#ff6685",
        "#f4a6b8",
        "#ffffff",
        "#d81b60",
        "#ffccd5"
    ];

    // Create a temporary layer for the petals.
    const petalLayer = document.createElement("div");

    petalLayer.style.position = "fixed";
    petalLayer.style.inset = "0";
    petalLayer.style.width = "100%";
    petalLayer.style.height = "100%";
    petalLayer.style.overflow = "hidden";
    petalLayer.style.pointerEvents = "none";
    petalLayer.style.zIndex = "99999";

    document.body.appendChild(petalLayer);

    // A generous shower of petals!
    const petalCount = 120;

    for (let i = 0; i < petalCount; i++) {

        const petal = document.createElement("div");

        const size = 9 + Math.random() * 12;
        const horizontalSpread =
            (Math.random() - 0.5) * window.innerWidth * 1.5;

        const verticalSpread =
            -(Math.random() * 350 + 100);

        const fallDistance =
            window.innerHeight + 350 + Math.random() * 300;

        const rotation = Math.random() * 1080 - 540;

        const duration = 2200 + Math.random() * 2200;

        const color = colors[
            Math.floor(Math.random() * colors.length)
        ];

        petal.style.position = "absolute";
        petal.style.left = originX + "px";
        petal.style.top = originY + "px";

        petal.style.width = size + "px";
        petal.style.height = size * 1.45 + "px";

        petal.style.background =
            `linear-gradient(135deg, #ffffff55, ${color}, ${color})`;

        petal.style.borderRadius = "85% 0 85% 0";
        petal.style.boxShadow = "0 1px 5px rgba(0,0,0,0.12)";
        petal.style.opacity = "0";

        petalLayer.appendChild(petal);

        petal.animate([

            {
                transform: "translate(-50%, -50%) scale(0.2) rotate(0deg)",
                opacity: 0
            },

            {
                transform:
                    `translate(calc(-50% + ${horizontalSpread * 0.45}px),
                    calc(-50% + ${verticalSpread}px))
                    scale(1.1) rotate(${rotation * 0.5}deg)`,
                opacity: 1,
                offset: 0.25
            },

            {
                transform:
                    `translate(calc(-50% + ${horizontalSpread}px),
                    calc(-50% + ${fallDistance}px))
                    scale(0.8) rotate(${rotation}deg)`,
                opacity: 0
            }

        ], {
            duration: duration,
            easing: "ease-in-out",
            fill: "forwards"
        });

    }

    // Remove the temporary layer after the celebration.
    setTimeout(() => {
        petalLayer.remove();
    }, 5000);
}


/* ===== YES / NO RESPONSES ===== */

function revealMoonChoice(choice) {

    if (!yesResponse || !noResponse || !moonBibleVerse) return;

    yesResponse.hidden = choice !== "yes";
    noResponse.hidden = choice !== "no";

    moonBibleVerse.hidden = false;
}

if (yesButton) {
    yesButton.addEventListener("click", () => {

        revealMoonChoice("yes");

        // Let the celebration begin!
        createPetalCelebration();

    });
}

if (noButton) {
    noButton.addEventListener("click", () => {
        revealMoonChoice("no");
    });
}


/* ===== 7. A THOUSAND YEARS MUSIC CONTROL ===== */

const backgroundMusic = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

if (backgroundMusic && musicButton) {

    musicButton.addEventListener("click", async () => {

        if (backgroundMusic.paused) {

            try {
                await backgroundMusic.play();
                musicButton.textContent = "⏸ Pause Music";
            } catch (error) {
                musicButton.textContent = "▶ Play A Thousand Years";
            }

        } else {

            backgroundMusic.pause();
            musicButton.textContent = "▶ Play A Thousand Years";

        }

    });

}


/* ===== 8. AN ANCHOR TO INFINITY — SINGLE REVEAL ===== */

const anchorInfinityButton =
    document.getElementById("anchorInfinityButton");

const anchorInfinityReveal =
    document.getElementById("anchorInfinityReveal");

if (anchorInfinityButton && anchorInfinityReveal) {

    anchorInfinityButton.addEventListener("click", () => {

        anchorInfinityReveal.hidden = false;

        anchorInfinityButton.setAttribute("aria-expanded", "true");

        anchorInfinityReveal.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

}


/* ===== 9. MOON QUESTION — SECOND REVEAL ===== */

const moonInvitation = document.getElementById("moonInvitation");
const moonQuestionReveal = document.getElementById("moonQuestionReveal");

if (moonInvitation && moonQuestionReveal) {

    function revealMoonQuestion() {

        moonQuestionReveal.hidden = false;

        moonInvitation.setAttribute("aria-expanded", "true");

        moonQuestionReveal.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }

    moonInvitation.addEventListener("click", revealMoonQuestion);

    moonInvitation.addEventListener("keydown", (event) => {

        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            revealMoonQuestion();
        }

    });

}
