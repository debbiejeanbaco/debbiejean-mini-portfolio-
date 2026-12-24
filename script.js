// =====================================
// DEBBIE JEAN BACO - PORTFOLIO
// =====================================

const modeToggle = document.getElementById("modeToggle");
const magicWorld = document.getElementById("magicWorld");
const exitMagic = document.getElementById("exitMagic");

const fairyMusic = document.getElementById("fairyMusic");

const normalPortrait = document.getElementById("normalPortrait");
const magicPortrait = document.getElementById("magicPortrait");

const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

const magicGreeting = document.querySelector(".magic-greeting");

let greetingTimer = null;


// =====================================
// INITIAL SETTINGS
// =====================================

if (magicPortrait) {
    magicPortrait.style.display = "none";
}

if (magicWorld) {
    magicWorld.inert = true;
    magicWorld.setAttribute("aria-hidden", "true");
}

if (fairyMusic) {
    fairyMusic.volume = 0.30;
}


// =====================================
// MUSIC
// =====================================

function startMusic() {

    if (!fairyMusic) return;

    fairyMusic.volume = 0.30;
    fairyMusic.loop = true;

    const playAttempt = fairyMusic.play();

    if (playAttempt !== undefined) {

        playAttempt
            .then(() => {
                console.log("Debbieverse music is playing!");
            })
            .catch(error => {
                console.error(
                    "MUSIC ERROR:", error.name, error.message);
            });

    }
}

function stopMusic() {

    if (!fairyMusic) return;

    fairyMusic.pause();

    try {
        fairyMusic.currentTime = 0;
    } catch (error) {
        console.log("Audio is not ready to reset yet.");
    }
}


// =====================================
// WELCOME MESSAGE
// =====================================

function showWelcome() {

    if (!magicGreeting) return;

    clearTimeout(greetingTimer);

    magicGreeting.classList.add("show");

    // Keep the welcome message visible for 15 seconds

    greetingTimer = setTimeout(() => {

        magicGreeting.classList.remove("show");

    }, 5000);

}


// =====================================
// TURN DEBBIEVERSE ON
// =====================================

function enterDebbieverse() {

    if (!magicWorld) return;

    document.body.classList.add("magic-on");

    magicWorld.classList.add("active");

    magicWorld.setAttribute("aria-hidden", "false");
    magicWorld.inert = false;

    // Switch portraits

    if (normalPortrait) {
        normalPortrait.style.display = "none";
    }

    if (magicPortrait) {
        magicPortrait.style.display = "block";
    }

    // Update toggle button

    if (modeToggle) {
        modeToggle.setAttribute("aria-pressed", "true");
    }

    // Start music and welcome message

    startMusic();
    showWelcome();

    console.log("Welcome to Debbieverse!");

}


// =====================================
// TURN DEBBIEVERSE OFF
// =====================================

function exitDebbieverse() {

    if (!magicWorld) return;

    document.body.classList.remove("magic-on");

    magicWorld.classList.remove("active");

    magicWorld.setAttribute("aria-hidden", "true");
    magicWorld.inert = true;

    clearTimeout(greetingTimer);

    if (magicGreeting) {
        magicGreeting.classList.remove("show");
    }

    // Restore Professional Mode portrait

    if (magicPortrait) {
        magicPortrait.style.display = "none";
    }

    if (normalPortrait) {
        normalPortrait.style.display = "block";
    }

    // Stop music

    stopMusic();

    if (modeToggle) {
        modeToggle.setAttribute("aria-pressed", "false");
    }

    console.log("Debbieverse turned off.");

}


// =====================================
// DEBBIEVERSE BUTTON
// =====================================

if (modeToggle) {

    modeToggle.addEventListener("click", () => {

        if (magicWorld && magicWorld.classList.contains("active")) {

            exitDebbieverse();
if (fairyMusic) {
    fairyMusic.pause();
    fairyMusic.currentTime = 0;
}
        } else {

            enterDebbieverse();
if (fairyMusic) {
    fairyMusic.currentTime = 0;
    fairyMusic.play().catch(error => {
        console.log("Music error:", error);
    });
}
        }

    });

}


// =====================================
// EXIT BUTTON
// =====================================

if (exitMagic) {
    exitMagic.addEventListener("click", exitDebbieverse);
}


// =====================================
// MOBILE NAVIGATION
// =====================================

if (menuButton && navLinks) {

    menuButton.addEventListener("click", () => {

        const opened = navLinks.classList.toggle("open");

        menuButton.setAttribute(
            "aria-expanded",
            String(opened)
        );

    });

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });

}


// =====================================
// SCROLL REVEAL ANIMATION
// =====================================

const revealElements = document.querySelectorAll(
    ".hero-copy, .portrait-wrap, .section h2, .about-panel, .card, .education-card, .contact-section > p, footer"
);

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (
    prefersReducedMotion ||
    !("IntersectionObserver" in window)
) {

    revealElements.forEach(element => {

        element.classList.add("reveal-item", "is-visible");

    });

} else {

    const revealObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }

    );

    revealElements.forEach(element => {

        element.classList.add("reveal-item");

        revealObserver.observe(element);

    });

}


// =====================================
// ESCAPE KEY
// =====================================

document.addEventListener("keydown", event => {

    if (
        event.key === "Escape" &&
        magicWorld &&
        magicWorld.classList.contains("active")
    ) {

        exitDebbieverse();

    }

});


// =====================================
// CONTACT ENVELOPE
// =====================================

const contactEnvelope = document.getElementById("contactEnvelope");
const letterMessage = document.getElementById("letterMessage");
const letterHeart = document.getElementById("letterHeart");

const letterText =
    "Thank you for stopping by! Every idea starts with a little imagination. I believe in creating meaningful things, learning along the way, and turning creative ideas into something wonderful. Hope to work with you someday!";

let typingTimer = null;
let envelopeDelayTimer = null;
let letterStarted = false;
let envelopeStarted = false;


// =====================================
// TYPING EFFECT
// =====================================

function typeLetter() {

    if (!letterMessage || letterStarted) return;

    letterStarted = true;

    letterMessage.textContent = "";
    letterMessage.classList.remove("finished");

    if (letterHeart) {
        letterHeart.classList.remove("show");
    }

    let index = 0;

    function typeNextCharacter() {

        if (index < letterText.length) {

            letterMessage.textContent += letterText.charAt(index);

            index++;

            typingTimer = setTimeout(
                typeNextCharacter,
                45
            );

        } else {

            letterMessage.classList.add("finished");

            if (letterHeart) {
                letterHeart.classList.add("show");
            }

            console.log("Contact letter finished typing!");

        }

    }

    typeNextCharacter();

}


// =====================================
// OPEN CONTACT ENVELOPE
// =====================================

function openContactEnvelope() {

    if (
        !contactEnvelope ||
        !letterMessage ||
        envelopeStarted
    ) return;

    envelopeStarted = true;

    clearTimeout(typingTimer);
    clearTimeout(envelopeDelayTimer);

    letterMessage.textContent = "";
    letterMessage.classList.remove("finished");

    if (letterHeart) {
        letterHeart.classList.remove("show");
    }

    console.log("Envelope is waiting to open...");

    // STEP 1: Wait five seconds

    envelopeDelayTimer = setTimeout(() => {

        // STEP 2: Open the envelope flap

        contactEnvelope.classList.add("is-open");

        console.log("Envelope flap is opening...");

        // STEP 3: Allow the paper to slide out
        // STEP 4: Start typing after the movement

        setTimeout(() => {

            typeLetter();

        }, 5000);

    }, 3000);

}


// =====================================
// ENVELOPE SCROLL DETECTION
// =====================================

if (contactEnvelope && letterMessage) {

    contactEnvelope.classList.remove("is-open");

    letterMessage.textContent = "";
    letterMessage.classList.remove("finished");

    if (letterHeart) {
        letterHeart.classList.remove("show");
    }

    if (!("IntersectionObserver" in window)) {

        openContactEnvelope();

    } else {

        const envelopeObserver = new IntersectionObserver(

            (entries, observer) => {

                entries.forEach(entry => {

                    if (
                        entry.isIntersecting &&
                        !envelopeStarted
                    ) {

                        openContactEnvelope();

                        observer.unobserve(contactEnvelope);

                    }

                });

            },

            {
                threshold: 0.15,
                rootMargin: "0px 0px -30px 0px"
            }

        );

        envelopeObserver.observe(contactEnvelope);

    }

}


console.log("Debbie Jean Baco Portfolio is ready!");
