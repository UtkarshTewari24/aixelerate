const page = document.body.dataset.page || "home";
const depth = document.body.dataset.depth === "1" ? "../" : "";

const logo = `<svg class="brand-mark" viewBox="0 0 42 42" aria-hidden="true"><rect x="1" y="1" width="40" height="40" rx="11" fill="#FDD835"/><path fill="#1A1A2E" d="M10.5 30.5 18 11h6l7.5 19.5H26l-1.2-3.6h-7.7l-1.2 3.6h-5.4Zm8-8h4.9L21 15.3l-2.5 7.2Z"/></svg>`;
const navItems = [
  ["challenge","Challenge","challenge/"],
  ["mission","Mission","mission/"],
  ["about","About","about/"],
  ["events","Previous Events","events/"],
  ["support","Support","support/"]
];

const headerTarget = document.querySelector("[data-header]");
if (headerTarget) headerTarget.innerHTML = `
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header"><div class="container nav">
    <a class="brand" href="${depth}" aria-label="AIXelerate home">${logo}<span>AI<span style="color:#b08c00">X</span>elerate</span></a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu"><span></span></button>
    <nav class="site-nav" id="site-nav" aria-label="Primary">
      ${navItems.map(([key,label,href])=>`<a href="${depth}${href}" ${page===key?'aria-current="page"':""}>${label}</a>`).join("")}
      <a class="nav-cta" href="${depth}apply/" ${page==="apply"?'aria-current="page"':""}>Apply — it’s free</a>
    </nav>
  </div></header>`;

const footerTarget = document.querySelector("[data-footer]");
if (footerTarget) footerTarget.innerHTML = `
  <footer class="site-footer"><div class="container">
    <div class="footer-grid">
      <div class="footer-brand"><a class="brand" href="${depth}">${logo}<span>AIXelerate</span></a><p>A free, student-run build sprint for high schoolers creating responsible AI solutions to real problems.</p></div>
      <div class="footer-col"><h3>Explore</h3><a href="${depth}challenge/">Challenge</a><a href="${depth}mission/">Mission</a><a href="${depth}events/">Events</a></div>
      <div class="footer-col"><h3>Join</h3><a href="${depth}apply/?track=student">Students</a><a href="${depth}apply/?track=mentor">Mentors</a><a href="${depth}support/">Support us</a></div>
      <div class="footer-col"><h3>Connect</h3><a href="mailto:team@aixelerate.org">Email</a><a href="https://hackclub.com/" rel="noreferrer">Hack Club</a><span>Instagram link pending</span></div>
    </div>
    <p class="fiscal">AIXelerate Challenge is fiscally sponsored by The Hack Foundation (d.b.a. Hack Club), a 501(c)(3) nonprofit (EIN: 81-2908499). Fiscal sponsorship does not imply endorsement of AIXelerate’s activities or views.</p>
    <div class="footer-bottom"><span>© <span data-year></span> AIXelerate Challenge</span><span>Free & open access</span></div>
  </div></footer>`;

document.querySelectorAll("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());
const menuButton = document.querySelector(".nav-toggle");
const menu = document.querySelector(".site-nav");
menuButton?.addEventListener("click",()=>{
  const open = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded",String(open));
  menuButton.setAttribute("aria-label",open?"Close menu":"Open menu");
  menu.dataset.open=String(open);
});

const switcher = document.querySelector("[data-track-switch]");
if (switcher) {
  const buttons=[...switcher.querySelectorAll("button")];
  const panels=[...document.querySelectorAll("[data-track-panel]")];
  const selectTrack=track=>{
    buttons.forEach(button=>button.setAttribute("aria-selected",String(button.dataset.track===track)));
    panels.forEach(panel=>panel.hidden=panel.dataset.trackPanel!==track);
    document.querySelectorAll("[data-track-field]").forEach(field=>field.value=track);
  };
  buttons.forEach(button=>button.addEventListener("click",()=>selectTrack(button.dataset.track)));
  selectTrack(new URLSearchParams(location.search).get("track")==="mentor"?"mentor":"student");
}

document.querySelectorAll("form[data-demo-form]").forEach(form=>form.addEventListener("submit",event=>{
  event.preventDefault();
  form.querySelector(".form-message").textContent="Applications are not connected yet. No information was sent.";
}));
