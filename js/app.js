// =====================================
// ESCENA 1 - APERTURA DE LAS PUERTAS
// =====================================

const scene = document.getElementById("scene");

setTimeout(() => {
    if (scene) {
        scene.classList.add("open");
    }
}, 6500);


// =====================================
// UNA SOLA MÚSICA (VOLUMEN 55%, AUTOPLAY Y CONTROL DEL INVITADO)
// =====================================

const singleMusic = document.getElementById("singleMusic");
const musicToggleBtn = document.getElementById("musicToggleBtn");

let activeScene = 1;
let pausedByGuest = false;

const configuredMusicSrc =
    window.INVITATION_CONFIG &&
    window.INVITATION_CONFIG.music &&
    window.INVITATION_CONFIG.music.src;

const configuredMusicVolume =
    window.INVITATION_CONFIG &&
    window.INVITATION_CONFIG.music &&
    typeof window.INVITATION_CONFIG.music.volume === "number"
        ? window.INVITATION_CONFIG.music.volume
        : 0.55;

if (singleMusic) {
    if (configuredMusicSrc && !singleMusic.getAttribute("src")) {
        singleMusic.src = configuredMusicSrc;
    }
    singleMusic.volume = configuredMusicVolume;
    singleMusic.muted = false;
}

function updateMusicToggleButton() {
    if (!musicToggleBtn) return;

    if (activeScene === 2) {
        musicToggleBtn.classList.add("hidden");
        return;
    }

    musicToggleBtn.classList.remove("hidden");
    musicToggleBtn.textContent = pausedByGuest
        ? "🔇 Reproducir música"
        : "🔊 Pausar música";
}

function tryPlayMusic(resetTime = false) {
    if (!singleMusic || pausedByGuest || activeScene === 2) {
        updateMusicToggleButton();
        return;
    }

    if (resetTime) {
        singleMusic.currentTime = 0;
    }

    singleMusic.play()
        .then(() => {
            updateMusicToggleButton();
        })
        .catch(() => {
            // Si el navegador bloquea el autoplay sin gesto, mantiene el botón listo para sonar al primer toque
            updateMusicToggleButton();
        });
}

function syncMusicWithScene(sceneNumber) {
    activeScene = sceneNumber;

    if (activeScene === 2) {
        if (singleMusic) {
            singleMusic.pause();
        }
        updateMusicToggleButton();
        return;
    }

    updateMusicToggleButton();
    tryPlayMusic(false);
}

if (musicToggleBtn && singleMusic) {
    musicToggleBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        if (activeScene === 2) return;

        if (!pausedByGuest && !singleMusic.paused) {
            pausedByGuest = true;
            singleMusic.pause();
            updateMusicToggleButton();
        } else {
            pausedByGuest = false;
            tryPlayMusic(false);
        }
    });
}

function unlockMusicOnInteraction() {
    if (!pausedByGuest && activeScene !== 2) {
        tryPlayMusic(false);
    }
}

window.addEventListener("DOMContentLoaded", () => {
    syncMusicWithScene(1);
});

window.addEventListener("load", () => {
    tryPlayMusic(false);
});

document.addEventListener("click", unlockMusicOnInteraction);
document.addEventListener("touchstart", unlockMusicOnInteraction);
document.addEventListener("pointerdown", unlockMusicOnInteraction);
document.addEventListener("keydown", unlockMusicOnInteraction);
document.addEventListener("wheel", unlockMusicOnInteraction, { passive: true });


// =====================================
// LLUVIA DE SOBRES - ESCENAS 1 A 5
// =====================================

const envelopeColors = [
    "linear-gradient(145deg,#fff4d5 0%,#f5d58f 35%,#d9a94e 70%,#a8752f 100%)",
    "linear-gradient(145deg,#fff0d0 0%,#e8c77e 45%,#bd873d 100%)",
    "linear-gradient(145deg,#fff8e8 0%,#e9d3a6 45%,#c69b59 100%)"
];

function spawnEnvelope(container, durationBase, durationRange, lifetimeMs) {
    if (!container) return;
    const envelope = document.createElement("div");
    envelope.className = "envelope";
    envelope.style.left = Math.random() * 100 + "vw";
    envelope.style.animationDuration = (durationBase + Math.random() * durationRange) + "s";
    envelope.style.opacity = 0.75 + Math.random() * 0.25;
    envelope.style.background =
        envelopeColors[Math.floor(Math.random() * envelopeColors.length)];
    container.appendChild(envelope);
    setTimeout(() => envelope.remove(), lifetimeMs);
}

const rain = document.getElementById("envelope-rain");
const rainScene2 = document.getElementById("envelope-rain-scene2");
const rainScene3 = document.getElementById("envelope-rain-scene3");
const rainScene4 = document.getElementById("envelope-rain-scene4");
const rainScene5 = document.getElementById("envelope-rain-scene5");

setInterval(() => spawnEnvelope(rain, 5, 5, 11000), 500);
setInterval(() => spawnEnvelope(rainScene2, 5, 5, 11000), 500);
setInterval(() => spawnEnvelope(rainScene3, 6, 5, 12000), 650);
setInterval(() => spawnEnvelope(rainScene4, 6, 5, 12000), 650);
setInterval(() => spawnEnvelope(rainScene5, 6, 5, 12000), 650);


// =====================================
// CONFIGURACIÓN DEL VIDEO DE YOUTUBE
// =====================================

const YOUTUBE_VIDEO_ID =
    (window.INVITATION_CONFIG &&
        window.INVITATION_CONFIG.story &&
        window.INVITATION_CONFIG.story.youtubeVideoId) ||
    "ijpSWEbs-sA";

const julyYoutube = document.getElementById("julyYoutube");

if (YOUTUBE_VIDEO_ID && julyYoutube) {
    julyYoutube.src =
        "https://www.youtube.com/embed/" +
        YOUTUBE_VIDEO_ID +
        "?enablejsapi=1&autoplay=0&mute=1&playsinline=1&rel=0";
}


// =====================================
// ELEMENTOS DE LAS ESCENAS Y NAVEGACIÓN
// =====================================

const scene2 = document.getElementById("scene2");
const scene3 = document.getElementById("scene3");
const scene4 = document.getElementById("scene4");
const scene5 = document.getElementById("scene5");

const enterButton = document.getElementById("enter");
const backButton = document.getElementById("backScene1");
const nextButton = document.getElementById("nextScene3");

const backScene2Button = document.getElementById("backScene2");
const nextScene4Button = document.getElementById("nextScene4");

const backScene3Button = document.getElementById("backScene3");
const nextScene5Button = document.getElementById("nextScene5");

const backScene4Button = document.getElementById("backScene4");
const restartScene1Button = document.getElementById("restartScene1");

const greetingElement = document.getElementById("greeting");
const thanksGuestName = document.getElementById("thanksGuestName");
const thanksMainMessage = document.getElementById("thanksMainMessage");


// =====================================
// VIDEO: REPRODUCIR AL LLEGAR A LA VISTA
// =====================================

let julyVideoObserver = null;

if (YOUTUBE_VIDEO_ID && julyYoutube && scene2) {
    julyVideoObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            const command =
                entry.isIntersecting && entry.intersectionRatio >= 0.6
                    ? "playVideo"
                    : "pauseVideo";

            if (julyYoutube.contentWindow) {
                julyYoutube.contentWindow.postMessage(
                    JSON.stringify({
                        event: "command",
                        func: command,
                        args: []
                    }),
                    "*"
                );
            }
        });
    }, {
        root: scene2,
        threshold: [0, 0.6, 1]
    });
}


// =====================================
// TRANSICIONES ENTRE ESCENAS
// =====================================

if (enterButton && scene && scene2) {
    enterButton.addEventListener("click", () => {
        scene.style.display = "none";
        scene2.classList.add("active");
        window.scrollTo(0, 0);
        scene2.scrollTop = 0;
        syncMusicWithScene(2);

        if (julyVideoObserver && julyYoutube) {
            julyVideoObserver.observe(julyYoutube);
        }
    });
}

if (backButton && scene && scene2) {
    backButton.addEventListener("click", () => {
        if (julyVideoObserver && julyYoutube) {
            julyVideoObserver.unobserve(julyYoutube);
            if (julyYoutube.contentWindow) {
                julyYoutube.contentWindow.postMessage(
                    JSON.stringify({
                        event: "command",
                        func: "pauseVideo",
                        args: []
                    }),
                    "*"
                );
            }
        }

        scene2.classList.remove("active");
        scene.style.display = "block";
        window.scrollTo(0, 0);
        syncMusicWithScene(1);
    });
}

if (nextButton && scene2 && scene3) {
    nextButton.addEventListener("click", () => {
        if (julyVideoObserver && julyYoutube) {
            julyVideoObserver.unobserve(julyYoutube);
            if (julyYoutube.contentWindow) {
                julyYoutube.contentWindow.postMessage(
                    JSON.stringify({
                        event: "command",
                        func: "pauseVideo",
                        args: []
                    }),
                    "*"
                );
            }
        }

        scene2.classList.remove("active");
        scene3.classList.add("active");
        window.scrollTo(0, 0);
        scene3.scrollTop = 0;
        syncMusicWithScene(3);
    });
}

if (backScene2Button && scene3 && scene2) {
    backScene2Button.addEventListener("click", () => {
        scene3.classList.remove("active");
        scene2.classList.add("active");
        window.scrollTo(0, 0);
        scene2.scrollTop = 0;
        syncMusicWithScene(2);
    });
}

if (nextScene4Button && scene3 && scene4) {
    nextScene4Button.addEventListener("click", () => {
        scene3.classList.remove("active");
        scene4.classList.add("active");
        window.scrollTo(0, 0);
        scene4.scrollTop = 0;
        syncMusicWithScene(4);
    });
}

if (backScene3Button && scene4 && scene3) {
    backScene3Button.addEventListener("click", () => {
        scene4.classList.remove("active");
        scene3.classList.add("active");
        window.scrollTo(0, 0);
        scene3.scrollTop = 0;
        syncMusicWithScene(3);
    });
}

if (nextScene5Button && scene4 && scene5) {
    nextScene5Button.addEventListener("click", () => {
        scene4.classList.remove("active");
        scene5.classList.add("active");
        window.scrollTo(0, 0);
        scene5.scrollTop = 0;
        syncMusicWithScene(5);
    });
}

if (backScene4Button && scene5 && scene4) {
    backScene4Button.addEventListener("click", () => {
        scene5.classList.remove("active");
        scene4.classList.add("active");
        window.scrollTo(0, 0);
        scene4.scrollTop = 0;
        syncMusicWithScene(4);
    });
}

if (restartScene1Button && scene5 && scene) {
    restartScene1Button.addEventListener("click", () => {
        scene5.classList.remove("active");
        scene.style.display = "block";
        window.scrollTo(0, 0);
        syncMusicWithScene(1);
    });
}


// =====================================
// CUENTA REGRESIVA - ESCENA 3
// =====================================

const celebrationIsoDate =
    (window.INVITATION_CONFIG &&
        window.INVITATION_CONFIG.event &&
        window.INVITATION_CONFIG.event.isoDate) ||
    "2027-01-16T18:30:00-05:00";

const celebrationDate = new Date(celebrationIsoDate).getTime();

const daysElement = document.getElementById("countDays");
const hoursElement = document.getElementById("countHours");
const minutesElement = document.getElementById("countMinutes");
const secondsElement = document.getElementById("countSeconds");
const countdownMessage = document.getElementById("countdownMessage");

let countdownInterval;

function updateCountdown() {
    if (!daysElement || !hoursElement || !minutesElement || !secondsElement) return;

    const now = Date.now();
    const difference = celebrationDate - now;

    if (difference <= 0) {
        daysElement.textContent = "00";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";
        if (countdownMessage) {
            countdownMessage.textContent = "¡Llegó el gran día! ¡A celebrar!";
        }
        clearInterval(countdownInterval);
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    daysElement.textContent = String(days).padStart(2, "0");
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
countdownInterval = setInterval(updateCountdown, 1000);


// =====================================
// PERSONALIZACIÓN POR ENLACE Y FORMULARIO RSVP
// =====================================

const googleScriptUrl =
    (window.INVITATION_CONFIG &&
        window.INVITATION_CONFIG.rsvp &&
        window.INVITATION_CONFIG.rsvp.googleScriptUrl) ||
    "https://script.google.com/macros/s/AKfycbxzx4rAureYSvxvhcS2j1WUDNo7R86pXbZ78qR5D6zelLl5FgWUwB2uE-2NxDBH2wFj/exec";

const defaultMaxGuests =
    (window.INVITATION_CONFIG &&
        window.INVITATION_CONFIG.rsvp &&
        window.INVITATION_CONFIG.rsvp.defaultMaxGuests) ||
    5;

const rsvpFormScene4 = document.getElementById("rsvpFormScene4");
const guestNameInput = document.getElementById("guestName");
const guestCodeInput = document.getElementById("guestCode");
const guestCountSelect = document.getElementById("guestCount");
const guestMessageTextarea = document.getElementById("guestMessage");
const charCounter = document.getElementById("charCounter");
const submitRsvpBtn = document.getElementById("submitRsvpBtn");
const rsvpStatus = document.getElementById("rsvpStatus");

const urlParams = new URLSearchParams(window.location.search);
const paramCode = (urlParams.get("codigo") || "").trim();
const paramName = (urlParams.get("invitado") || "").trim();
const paramMax = parseInt(urlParams.get("max") || String(defaultMaxGuests), 10);

function applyGuestPersonalization() {
    const guestObj =
        typeof window.getInvitationGuest === "function"
            ? window.getInvitationGuest()
            : null;

    const resolvedCode = guestObj ? guestObj.id : paramCode;
    const resolvedName = guestObj ? guestObj.name : paramName;
    const resolvedMax = guestObj ? guestObj.maxPeople : paramMax;

    if (resolvedCode && guestCodeInput) {
        guestCodeInput.value = resolvedCode;
    }
    if (resolvedName) {
        if (greetingElement) {
            greetingElement.textContent = `¡Bienvenidos, ${resolvedName}, a esta noche especial!`;
        }
        if (guestNameInput) {
            guestNameInput.value = resolvedName;
        }
        if (thanksGuestName) {
            thanksGuestName.textContent = resolvedName;
        }
    }
    if (!Number.isNaN(resolvedMax) && resolvedMax >= 1 && resolvedMax <= 10 && guestCountSelect) {
        Array.from(guestCountSelect.options).forEach((opt) => {
            opt.disabled = parseInt(opt.value, 10) > resolvedMax;
        });
        if (parseInt(guestCountSelect.value, 10) > resolvedMax) {
            guestCountSelect.value = String(resolvedMax);
        }
    }
}

applyGuestPersonalization();

if (guestMessageTextarea && charCounter) {
    guestMessageTextarea.addEventListener("input", () => {
        charCounter.textContent = `${guestMessageTextarea.value.length}/500 caracteres`;
    });
}

if (rsvpFormScene4) {
    rsvpFormScene4.addEventListener("submit", async (event) => {
        event.preventDefault();

        const attendanceChecked = rsvpFormScene4.querySelector('input[name="attendance"]:checked');
        const attendance = attendanceChecked ? attendanceChecked.value : "si";
        const submittedName = (guestNameInput ? guestNameInput.value : "").trim() || paramName;

        const payload = {
            fechaConfirmacion: new Date().toISOString(),
            codigoInvitado: (guestCodeInput ? guestCodeInput.value : "").trim(),
            nombreInvitado: submittedName,
            asistencia: attendance,
            numeroPersonas: attendance === "no" ? 0 : Number(guestCountSelect.value),
            mensajeJuly: (guestMessageTextarea ? guestMessageTextarea.value : "").trim()
        };

        try {
            if (submitRsvpBtn) submitRsvpBtn.disabled = true;
            if (rsvpStatus) rsvpStatus.textContent = "Enviando confirmación...";
            await fetch(googleScriptUrl, {
                method: "POST",
                mode: "no-cors",
                headers: { "Content-Type": "text/plain;charset=utf-8" },
                body: JSON.stringify(payload)
            });

            if (thanksGuestName) {
                thanksGuestName.textContent = submittedName || "Queridos invitados";
            }
            if (thanksMainMessage) {
                if (attendance === "no") {
                    thanksMainMessage.innerHTML =
                        "Aunque los extrañaremos esa noche, agradecemos de corazón su respuesta y sus hermosos deseos para <strong>July Jasbleidy Salamanca</strong>. Siempre estarán presentes en nuestros recuerdos.";
                } else {
                    thanksMainMessage.innerHTML =
                        "Gracias por acompañarnos y ser parte de este momento tan especial en la vida de <strong>July Jasbleidy Salamanca</strong>. ¡Será un honor compartir esta noche mágica con ustedes!";
                }
            }

            if (rsvpStatus) {
                rsvpStatus.textContent = "¡Confirmación guardada! Puedes continuar a la siguiente escena cuando desees.";
            }
            rsvpFormScene4.reset();
            if (charCounter) charCounter.textContent = "0/500 caracteres";
            applyGuestPersonalization();
        } catch (err) {
            if (rsvpStatus) {
                rsvpStatus.textContent = "No se pudo enviar en este momento. Inténtalo de nuevo.";
            }
        } finally {
            if (submitRsvpBtn) submitRsvpBtn.disabled = false;
        }
    });
}