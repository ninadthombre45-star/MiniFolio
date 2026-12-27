// ---------- Mobile navigation ----------
const nav = document.querySelector("nav");
const menuButton = document.getElementById("menu");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", isOpen);
});

// Close the menu after a link is chosen
nav.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", false);
});

// ---------- Project details ----------
document.querySelectorAll("[data-more]").forEach((button) => {
  button.addEventListener("click", () => {
    const details = button.closest("article").querySelector(".more");
    details.hidden = !details.hidden;
    button.textContent = details.hidden ? "More details" : "Hide details";
    button.setAttribute("aria-expanded", !details.hidden);
  });
});

// ---------- Demo videos ----------
const videos = document.querySelectorAll("video");

document.querySelectorAll("[data-play]").forEach((button) => {
  button.addEventListener("click", () => {
    const video = document.querySelector(`#${button.dataset.play} video`);
    video.scrollIntoView({ block: "center" });
    video.play();
  });
});

// Only one video plays at a time
videos.forEach((current) => {
  current.addEventListener("play", () => {
    videos.forEach((other) => {
      if (other !== current) other.pause();
    });
  });
});

// ---------- Copy email ----------
const copyButton = document.getElementById("copy");

copyButton.addEventListener("click", async () => {
  const email = copyButton.dataset.mail;
  try {
    await navigator.clipboard.writeText(email);
    copyButton.textContent = "Email copied";
  } catch {
    // Clipboard blocked: show the address so it can be copied by hand
    copyButton.textContent = email;
  }
});
