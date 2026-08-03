// Mentor Task - Logic Backend Dimulai Dari Sini
console.log("Portfolio loaded - Ready to learn backend");

// 1. Update tahun otomatis di footer (logic kecil tapi kepake)
document.getElementById("year").textContent = new Date().getFullYear();

// 2. Smooth active nav - ini simulasi logic backend (if/else)
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    if (pageYOffset >= sectionTop - 100) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href").includes(current)) {
      link.classList.add("active");
    }
  });
});