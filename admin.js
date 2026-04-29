const ADMIN_PASSWORD = "dufouleur-2026";
const STORAGE_KEY = "dufouleur_wines";
const defaultWines = [
  { name: "Nuits-Saint-Georges", style: "Rouge", terroir: "Côte de Nuits" },
  { name: "Chablis", style: "Blanc", terroir: "Yonne" },
  { name: "Beaujolais Villages", style: "Rouge", terroir: "Beaujolais" },
  { name: "Gevrey-Chambertin", style: "Rouge", terroir: "Côte de Nuits" }
];

const loginBox = document.getElementById("login-box");
const adminPanel = document.getElementById("admin-panel");
const loginBtn = document.getElementById("login-btn");
const passwordInput = document.getElementById("password");
const adminList = document.getElementById("admin-list");

const getWines = () => JSON.parse(localStorage.getItem(STORAGE_KEY) || "null") || [...defaultWines];
const setWines = (wines) => localStorage.setItem(STORAGE_KEY, JSON.stringify(wines));

function renderAdminList() {
  const wines = getWines();
  adminList.innerHTML = wines
    .map(
      (wine, index) => `<li>${wine.name} — ${wine.style} — ${wine.terroir}
      <button data-index="${index}" class="delete-btn">Supprimer</button></li>`
    )
    .join("");

  document.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.index);
      const next = getWines().filter((_, i) => i !== idx);
      setWines(next);
      renderAdminList();
    });
  });
}

loginBtn.addEventListener("click", () => {
  if (passwordInput.value === ADMIN_PASSWORD) {
    loginBox.hidden = true;
    adminPanel.hidden = false;
    renderAdminList();
  } else {
    alert("Mot de passe invalide");
  }
});

document.getElementById("add-wine").addEventListener("click", () => {
  const name = document.getElementById("wine-name").value.trim();
  const style = document.getElementById("wine-style").value.trim();
  const terroir = document.getElementById("wine-terroir").value.trim();
  if (!name || !style || !terroir) {
    alert("Merci de remplir tous les champs.");
    return;
  }
  const next = [...getWines(), { name, style, terroir }];
  setWines(next);
  renderAdminList();
});

document.getElementById("clear-wines").addEventListener("click", () => {
  if (!confirm("Réinitialiser la liste des vins ?")) return;
  localStorage.removeItem(STORAGE_KEY);
  renderAdminList();
});
