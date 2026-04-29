const defaultWines = [
  { name: "Nuits-Saint-Georges", style: "Rouge", terroir: "Côte de Nuits" },
  { name: "Chablis", style: "Blanc", terroir: "Yonne" },
  { name: "Beaujolais Villages", style: "Rouge", terroir: "Beaujolais" },
  { name: "Gevrey-Chambertin", style: "Rouge", terroir: "Côte de Nuits" }
];

const wines = JSON.parse(localStorage.getItem("dufouleur_wines") || "null") || defaultWines;

function renderWines() {
  const grid = document.getElementById("wine-grid");
  if (!grid) return;
  grid.innerHTML = wines
    .map(
      (wine) => `
      <article class="wine-card">
        <h3>${wine.name}</h3>
        <p><strong>Type :</strong> ${wine.style}</p>
        <p><strong>Terroir :</strong> ${wine.terroir}</p>
      </article>
    `
    )
    .join("");
}

const menuBtn = document.querySelector(".menu-toggle");
const nav = document.getElementById("site-nav");
if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
}

document.getElementById("year").textContent = new Date().getFullYear();
renderWines();
