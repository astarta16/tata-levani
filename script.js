const photoFiles = [
  "images/766598454_1558072726103622_4666362836797968435_n.jpg",

  "images/763463276_1861455551833447_827914969421992759_n.jpg",

  "images/771494221_1521082069793243_1429342477924352315_n.jpg",

  "images/766481253_1019333584262153_8339054899048457461_n.jpg",

  "images/766481253_1755082028750476_3977192693693462472_n.jpg",

  "images/767803608_2171172680472590_6429651152146591273_n.jpg",

  "images/768999736_2021036878526664_1095794422096846709_n.jpg",

  "images/769228704_2604861756613707_6217136359361035658_n.jpg",

  "images/769374893_1433851608647955_5153890521024267455_n.jpg",

  "images/771494221_1521082069793243_1429342477924352315_n.jpg",
];

const weddingDate = new Date("2026-10-13T14:45:00+04:00");

function setImg(id, src) {
  const el = document.getElementById(id);
  if (!el) return;
  el.src = src;
}

function setBg(id, src) {
  const el = document.getElementById(id);
  if (!el) return;
  el.style.backgroundImage = `url("${src}")`;
}

setBg("heroBg", photoFiles[0]);
setBg("closingBg", photoFiles[9]);

setImg("featuredPhoto", photoFiles[2]);

setImg("gallery1", photoFiles[1]);
setImg("gallery2", photoFiles[3]);
setImg("gallery3", photoFiles[4]);
setImg("gallery4", photoFiles[5]);

setImg("memory1", photoFiles[6]);
setImg("memory2", photoFiles[7]);
setImg("memory3", photoFiles[8]);
setImg("memory4", photoFiles[0]);

const previewMap = {
  1: photoFiles[1],
  2: photoFiles[3],
  3: photoFiles[4],
  4: photoFiles[5],
  5: photoFiles[6],
  6: photoFiles[7],
  7: photoFiles[8],
  8: photoFiles[0],
};

const envelopeScreen = document.getElementById("envelopeScreen");
const envelopeButton = document.getElementById("envelopeButton");
const music = document.getElementById("weddingMusic");
const musicToggle = document.getElementById("musicToggle");
const musicText = document.querySelector(".music-text");

let invitationOpened = false;
let isPlaying = false;

async function startMusic() {
  try {
    await music.play();
    isPlaying = true;
    musicToggle.classList.add("playing");
    musicText.textContent = "Pause";
  } catch (error) {
    console.warn("Music could not start automatically.", error);
  }
}

envelopeButton.addEventListener("click", async () => {
  if (invitationOpened) return;
  invitationOpened = true;

  envelopeScreen.classList.add("opening");
  document.body.classList.remove("no-scroll");

  setTimeout(() => {
    envelopeScreen.classList.add("hidden");
  }, 760);

  startMusic();
});

musicToggle.addEventListener("click", async () => {
  try {
    if (isPlaying) {
      music.pause();
      isPlaying = false;
      musicToggle.classList.remove("playing");
      musicText.textContent = "Music";
    } else {
      await startMusic();
    }
  } catch (error) {
    console.warn("Music toggle failed.", error);
  }
});

const revealEls = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealEls.forEach((el) => revealObserver.observe(el));

function pad(value) {
  return String(value).padStart(2, "0");
}

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

function updateCountdown() {
  const now = new Date();
  const distance = weddingDate.getTime() - now.getTime();

  if (distance <= 0) {
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  daysEl.textContent = pad(days);
  hoursEl.textContent = pad(hours);
  minutesEl.textContent = pad(minutes);
  secondsEl.textContent = pad(seconds);
}

updateCountdown();
setInterval(updateCountdown, 1000);

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");
const openables = document.querySelectorAll("[data-open]");

openables.forEach((item) => {
  item.addEventListener("click", () => {
    const key = item.getAttribute("data-open");
    const src = previewMap[key];
    if (!src) return;
    lightboxImage.src = src;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  });
});

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

// Prevent scroll before opening
document.body.classList.add("no-scroll");

const parallaxTargets = document.querySelectorAll(
  ".hero-bg, .featured-image img, .gallery-card img, .memory-photo img, .closing-bg"
);

function updateParallax() {
  const viewportH = window.innerHeight || 1;

  parallaxTargets.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > viewportH) return;

    const progress = (rect.top + rect.height / 2 - viewportH / 2) / viewportH;
    const move = progress * -18;
    el.style.setProperty("--parallax-y", `${move}px`);
  });
}

let parallaxTicking = false;
window.addEventListener(
  "scroll",
  () => {
    if (!parallaxTicking) {
      window.requestAnimationFrame(() => {
        updateParallax();
        parallaxTicking = false;
      });
      parallaxTicking = true;
    }
  },
  { passive: true }
);

updateParallax();

const sectionObservers = document.querySelectorAll(
  ".story-shell, .featured-text, .schedule-event, .section-head, .countdown-unit, .gallery-card, .memory-photo, .closing-content"
);

const detailObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const siblings = entry.target.parentElement
        ? [...entry.target.parentElement.children]
        : [];
      const index = Math.max(0, siblings.indexOf(entry.target));
      entry.target.style.transitionDelay = `${Math.min(index * 90, 360)}ms`;
      entry.target.classList.add("detail-visible");
      detailObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.16 }
);

sectionObservers.forEach((el) => {
  el.classList.add("detail-reveal");
  detailObserver.observe(el);
});
