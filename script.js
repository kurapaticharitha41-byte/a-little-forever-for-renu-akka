"use strict";

const envelope = document.querySelector(".envelope-button");
const letter = document.querySelector(".letter-card");
const musicButton = document.querySelector(".music-button");
const musicLabel = document.querySelector(".music-label");
const musicNote = document.querySelector("#music-note");

envelope.addEventListener("click", () => {
  const isOpen = envelope.classList.toggle("is-open");
  envelope.setAttribute("aria-expanded", String(isOpen));
  letter.hidden = !isOpen;
});

document.querySelectorAll(".photo-frame img").forEach((image) => {
  image.addEventListener("load", () => image.classList.add("is-loaded"));
  image.addEventListener("error", () => {
    image.hidden = true;
    image.nextElementSibling.textContent = "Waiting for your original photo ♡";
  });
  if (image.complete && image.naturalWidth > 0) image.classList.add("is-loaded");
});

musicButton.addEventListener("click", () => {
  musicLabel.textContent = "No song added yet";
  musicNote.textContent = "Add your own local music file to the project to enable playback. Music never starts automatically.";
});

const heartField = document.querySelector(".heart-field");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduceMotion) {
  const addHeart = () => {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = Math.random() > 0.5 ? "♡" : "♥";
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${0.65 + Math.random() * 0.8}rem`;
    heart.style.animationDuration = `${9 + Math.random() * 8}s`;
    heartField.append(heart);
    window.setTimeout(() => heart.remove(), 18000);
  };

  window.setInterval(addHeart, 1500);
}
