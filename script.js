// Theme toggle
const toggle = document.getElementById("theme-toggle");
toggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  toggle.textContent = document.body.classList.contains("light") ? "☀️" : "🌙";
});

// Parallax effect on mouse move
document.addEventListener("mousemove", (e) => {
  const laptop = document.querySelector(".laptop");
  let x = (window.innerWidth / 2 - e.pageX) / 40;
  let y = (window.innerHeight / 2 - e.pageY) / 40;
  laptop.style.transform = `rotateX(${y - 20}deg) rotateY(${20 - x}deg)`;
});
