// Mentor Task - Logic Backend Dimulai Dari Sini
console.log("Portfolio loaded - Ready to learn backend");

// 1. Update tahun otomatis di footer
document.getElementById("year").textContent = new Date().getFullYear();

// 2. Smooth active nav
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

// 3. BARU - Load dari Backend kita sendiri (Fullstack moment!)
async function loadProducts() {
  try {
    const res = await fetch('http://localhost:3000/products');
    const products = await res.json();

    // Cari card Project #2
    const projectCards = document.querySelectorAll('.project-card');
    if(projectCards[1]) {
      projectCards[1].innerHTML = `
        <h3>Project #2 - LIVE API ✅</h3>
        <p>Data diambil LANGSUNG dari Express server ku (http://localhost:3000/products)</p>
        <div id="live-products" style="margin-top:10px; text-align:left;">
          ${products.map(p => `<div style="border:1px solid #ddd; padding:6px; margin:4px 0; border-radius:4px;">📦 ${p.name} - Rp ${p.price.toLocaleString()}</div>`).join('')}
        </div>
        <span class="tech">JavaScript + Express.js</span>
      `;
    }
  } catch (err) {
    console.log("Backend belum nyala:", err);
  }
}

loadProducts();