/* Sujan Chaudhary - portfolio script */

// 1. Year in the footer
document.getElementById("year").textContent = new Date().getFullYear();

// 2. Mobile menu
const menu = document.getElementById("menu");
const nav = document.getElementById("nav");

menu.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menu.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
});

nav.addEventListener("click", (e) => {
  if (e.target.matches(".nav__link")) {
    nav.classList.remove("open");
    menu.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
  }
});

// 3. Header background on scroll + active link + smooth highlight
const header = document.getElementById("header");
const links = document.querySelectorAll(".nav__link");
const sections = document.querySelectorAll("main section[id]");

function onScroll() {
  header.classList.toggle("scrolled", window.scrollY > 10);

  let current = "home";
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 120) current = section.id;
  });
  links.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + current);
  });
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// 4. Typing effect in the hero
const words = [
  "websites",
  "web apps",
  "landing pages",
  "clean interfaces",
  "good code"
];
const typedEl = document.getElementById("typed");
let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function type() {
  const word = words[wordIndex];
  typedEl.textContent = word.slice(0, charIndex);

  if (!deleting && charIndex < word.length) {
    charIndex++;
    setTimeout(type, 90);
  } else if (!deleting && charIndex === word.length) {
    deleting = true;
    setTimeout(type, 1400);
  } else if (deleting && charIndex > 0) {
    charIndex--;
    setTimeout(type, 45);
  } else {
    deleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    setTimeout(type, 250);
  }
}
type();

// 5. Reveal elements and animate skill bars when they enter the screen
const revealItems = document.querySelectorAll(
  ".section__tag, .section__title, .about > *, .skill, .project, .contact > *"
);
revealItems.forEach((el) => el.classList.add("reveal"));

const bars = document.querySelectorAll(".bar");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      if (entry.target.classList.contains("skill")) {
        const bar = entry.target.querySelector(".bar");
        if (bar) bar.classList.add("in");
      }
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.15 }
);

revealItems.forEach((el) => observer.observe(el));
bars.forEach((bar) => {
  if (bar.closest(".skill")) return;
  bar.classList.add("in");
});

// 6. Project filters
const filters = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project");
const empty = document.getElementById("empty");

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((b) => b.classList.remove("active"));
    button.classList.add("active");

    const group = button.dataset.filter;
    let shown = 0;

    projects.forEach((project) => {
      const match = group === "all" || project.dataset.cat === group;
      project.classList.toggle("hide", !match);
      if (match) shown++;
    });

    empty.classList.toggle("show", shown === 0);
  });
});

// 7. Contact form check (no server; shows a message)
const form = document.getElementById("form");
const note = document.getElementById("form-note");

function setError(name, message) {
  const el = document.querySelector('.error[data-for="' + name + '"]');
  el.textContent = message;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  note.textContent = "";
  let valid = true;

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  setError("name", "");
  setError("email", "");
  setError("message", "");

  if (name.length < 2) {
    setError("name", "Please enter your name.");
    valid = false;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    setError("email", "Please enter a valid email.");
    valid = false;
  }
  if (message.length < 10) {
    setError("message", "Please write at least 10 characters.");
    valid = false;
  }

  if (!valid) return;

  note.textContent = "Thank you, " + name + "! Your message is ready to send.";
  form.reset();
});
