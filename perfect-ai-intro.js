/* Homepage-only brand introduction. The existing logo asset is intentionally unchanged. */
(() => {
  "use strict";
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const isHome = path === "/" || /\/index\.html$/i.test(path);
  if (!isHome || document.getElementById("pas-home-intro")) return;

  const intro = document.createElement("div");
  intro.id = "pas-home-intro";
  intro.className = "pas-home-intro";
  intro.setAttribute("role", "dialog");
  intro.setAttribute("aria-label", "Welcome to Perfect AI Solutions");
  intro.innerHTML = `
    <div class="pas-intro-grid" aria-hidden="true"></div>
    <div class="pas-intro-glow pas-intro-glow-one" aria-hidden="true"></div>
    <div class="pas-intro-glow pas-intro-glow-two" aria-hidden="true"></div>
    <div class="pas-intro-center">
      <div class="pas-intro-ring" aria-hidden="true"></div>
      <img class="pas-intro-brand" src="images/perfect-ai-solutions-logo.png"
           alt="PERFECT AI SOLUTIONS">
      <span class="pas-intro-kicker">WELCOME TO THE FUTURE</span>
      <h1>Ideas into <span>Intelligent Impact.</span></h1>
      <p>We build digital experiences, smart software and AI-powered solutions that move your business forward.</p>
      <div class="pas-intro-progress" aria-hidden="true"><span></span></div>
      <button class="pas-intro-skip" type="button">Skip intro <span aria-hidden="true">→</span></button>
    </div>`;
  const finish = () => {
    if (intro.classList.contains("is-exiting")) return;
    intro.classList.add("is-exiting");
    window.setTimeout(() => intro.remove(), 650);
  };
  intro.querySelector(".pas-intro-skip").addEventListener("click", finish);
  const onKey = e => { if (e.key === "Escape") finish(); };
  document.addEventListener("keydown", onKey, { once: true });
  document.documentElement.appendChild(intro);
  window.setTimeout(finish, 3600);
})();