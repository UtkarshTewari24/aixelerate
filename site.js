const root = document.documentElement;
const page = document.body.dataset.page || "home";

const pathPrefix = document.body.dataset.depth === "1" ? "../" : "";
const navItems = [
  ["challenge", "Challenge", "challenge/"],
  ["mission", "Mission", "mission/"],
  ["about", "About", "about/"],
  ["events", "Previous Events", "events/"],
  ["support", "Support Us", "support/"],
];

const logo = `
  <svg class="brand-mark" viewBox="0 0 40 40" aria-hidden="true">
    <circle cx="20" cy="20" r="18" fill="#8F9CFF"/>
    <circle cx="15" cy="14" r="10" fill="#fff" opacity=".28"/>
    <path fill="#17203A" d="m8 30 8.3-21h6.9L32 30h-6.6l-1.2-3.5h-9.1L13.8 30H8Zm8.8-8.5h5.7l-2.8-8-2.9 8Z"/>
  </svg>`;

const header = document.querySelector("[data-site-header]");
if (header) {
  header.innerHTML = `
    <a class="skip-link" href="#main">Skip to content</a>
    <header class="site-header">
      <div class="container nav-shell">
        <a class="brand" href="${pathPrefix}" aria-label="AIXelerate home">${logo}<span>AI<span>X</span>elerate</span></a>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu"><span></span></button>
        <nav class="site-nav" id="site-nav" aria-label="Primary">
          ${navItems.map(([key, label, href]) => `<a href="${pathPrefix}${href}" ${page === key ? 'aria-current="page"' : ""}>${label}</a>`).join("")}
          <a class="nav-apply" href="${pathPrefix}apply/" ${page === "apply" ? 'aria-current="page"' : ""}>Apply</a>
        </nav>
      </div>
    </header>
    <div class="signal-bar" aria-hidden="true"><div>FREE TO ENTER <b>✦</b> HIGH SCHOOL BUILDERS <b>✦</b> RESPONSIBLE AI <b>✦</b> REAL PROBLEMS <b>✦</b> FREE TO ENTER <b>✦</b> HIGH SCHOOL BUILDERS <b>✦</b> RESPONSIBLE AI <b>✦</b> REAL PROBLEMS</div></div>`;
}

const pageCodes = {home:"AIX—00",challenge:"AIX—01",mission:"AIX—02",about:"AIX—03",events:"AIX—04",apply:"AIX—05",support:"AIX—06"};
document.querySelector(".page-hero .container")?.setAttribute("data-code", pageCodes[page] || "AIX—00");

const footer = document.querySelector("[data-site-footer]");
if (footer) {
  footer.innerHTML = `
    <footer class="site-footer">
      <div class="container footer-shell">
        <div class="footer-top">
          <div class="footer-brand">
            <a class="brand" href="${pathPrefix}">${logo}<span>AI<span>X</span>elerate</span></a>
            <p>A free, student-run build sprint helping high schoolers turn responsible AI ideas into real prototypes.</p>
          </div>
          <div class="footer-col"><h3>Explore</h3><a href="${pathPrefix}challenge/">Challenge</a><a href="${pathPrefix}mission/">Mission</a><a href="${pathPrefix}events/">Past events</a></div>
          <div class="footer-col"><h3>Join</h3><a href="${pathPrefix}apply/?track=student">Apply as a student</a><a href="${pathPrefix}apply/?track=mentor">Become a mentor</a><a href="${pathPrefix}support/">Support us</a></div>
          <div class="footer-col"><h3>Connect</h3><a href="mailto:team@aixelerate.org">Email</a><a href="https://hackclub.com/" rel="noreferrer">Hack Club</a><span class="muted">Instagram link pending</span></div>
        </div>
        <p class="fiscal">AIXelerate Challenge is fiscally sponsored by The Hack Foundation (d.b.a. Hack Club), a 501(c)(3) nonprofit (EIN: 81-2908499). The Hack Foundation provides fiscal sponsorship and does not necessarily endorse the activities or views of AIXelerate Challenge.</p>
        <div class="footer-bottom"><span>© <span data-year></span> AIXelerate Challenge</span><span>Built for students with good ideas.</span></div>
      </div>
    </footer>`;
}

document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");
toggle?.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") !== "true";
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  nav.dataset.open = String(open);
});

document.addEventListener("pointerdown", event => {
  const target = event.target.closest(".button, .track-switch button");
  if (target) target.dataset.pressed = "true";
});
document.addEventListener("pointerup", () => document.querySelectorAll("[data-pressed]").forEach(el => delete el.dataset.pressed));

const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
  }), { threshold: .12 });
  reveals.forEach(el => observer.observe(el));
} else {
  reveals.forEach(el => el.classList.add("is-visible"));
}

const switcher = document.querySelector("[data-track-switch]");
if (switcher) {
  const buttons = [...switcher.querySelectorAll("button")];
  const panels = [...document.querySelectorAll("[data-track-panel]")];
  const selectTrack = track => {
    buttons.forEach(button => button.setAttribute("aria-selected", String(button.dataset.track === track)));
    panels.forEach(panel => panel.hidden = panel.dataset.trackPanel !== track);
    document.querySelectorAll("[data-track-field]").forEach(input => input.value = track);
  };
  buttons.forEach(button => button.addEventListener("click", () => selectTrack(button.dataset.track)));
  const requested = new URLSearchParams(location.search).get("track");
  selectTrack(requested === "mentor" ? "mentor" : "student");
}

document.querySelectorAll("form[data-demo-form]").forEach(form => {
  form.addEventListener("submit", event => {
    event.preventDefault();
    const message = form.querySelector(".form-message");
    message.textContent = "This form is ready for your form provider. No information was sent.";
  });
});
