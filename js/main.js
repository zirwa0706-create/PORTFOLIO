// ==========================================================
// main.js
//
//   1. Dark / light theme toggle (remembers your choice)
//   2. Mobile menu
//   3. Highlights the navbar link of the section you are on
//   4. Project counters ("01 / 05") on the Projects section
//
// (Scrolling from section to section is done by CSS: "scroll-snap".)
// ==========================================================

// Find the elements on the page by their id
const html = document.documentElement;                 // the <html> tag
const themeBtn = document.getElementById("theme-toggle");
const menuBtn = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");


// ---------- 1. THEME TOGGLE ----------
// Updates the theme and the text on the button ("Light mode" / "Dark mode")
function setTheme(theme) {
  html.setAttribute("data-theme", theme);              // CSS reads this attribute
  themeBtn.textContent = theme === "dark" ? "Light mode" : "Dark mode";
  localStorage.setItem("theme", theme);                // remember for next visit
}

// When the page opens, use the saved theme (or dark if nothing is saved)
setTheme(localStorage.getItem("theme") || "dark");

// When the button is clicked, switch to the other theme
themeBtn.addEventListener("click", function () {
  const current = html.getAttribute("data-theme");
  setTheme(current === "dark" ? "light" : "dark");
});


// ---------- 2. MOBILE MENU ----------
// Adds/removes the "open" class, which CSS uses to show the links
menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("open");
});

// Close the menu after choosing a link
document.querySelectorAll(".nav-links a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("open");
  });
});


// ---------- 3. HIGHLIGHT THE CURRENT SECTION IN THE NAVBAR ----------
const sections = document.querySelectorAll(".screen");
const links = document.querySelectorAll(".nav-links a");

// The observer reports when a section crosses the middle of the screen
const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      links.forEach(function (link) {
        // The link whose href matches the section id gets the "active" class
        link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
      });
    }
  });
}, { rootMargin: "-45% 0px -45% 0px" });   // only a thin band in the middle counts

sections.forEach(function (section) { observer.observe(section); });


// ---------- 4. PROJECT COUNTERS ----------
// Each column shows one project at a time. The counter shows which one you are on.
document.querySelectorAll(".project-col").forEach(function (col) {
  const list = col.querySelector(".project-list");
  const counter = col.querySelector(".counter");
  const cards = list.querySelectorAll(".project-card");

  // 1 -> "01"
  function pad(n) { return String(n).padStart(2, "0"); }

  function updateCounter() {
    // distance from one card to the next = how far one "step" of scrolling is
    const step = cards.length > 1 ? cards[1].offsetTop - cards[0].offsetTop : 1;
    const current = Math.round(list.scrollTop / step) + 1;
    counter.textContent = pad(current) + " / " + pad(cards.length);
  }

  list.addEventListener("scroll", updateCounter);   // update while scrolling
  updateCounter();                                  // and once at the start
});
