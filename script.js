// TYPING
const text = ["Web Developer", "Designer", "Student"];
let i = 0, j = 0, isDeleting = false;

function type() {
  let el = document.getElementById("typing");
  let current = text[i];

  j = isDeleting ? j - 1 : j + 1;
  el.textContent = current.substring(0, j);

  let speed = isDeleting ? 50 : 100;

  if (!isDeleting && j === current.length) {
    speed = 1000;
    isDeleting = true;
  }

  if (isDeleting && j === 0) {
    isDeleting = false;
    i = (i + 1) % text.length;
  }

  setTimeout(type, speed);
}
type();

// NAV MENU
function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("active");
}

// SCROLL BUTTON
let btn = document.getElementById("topBtn");

window.onscroll = () => {
  btn.style.display = window.scrollY > 200 ? "block" : "none";
};

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// SCROLL ANIMATION
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("show");
    }
  });
});

document.querySelectorAll(".hidden").forEach(el => observer.observe(el));