document.getElementById("year").textContent = new Date().getFullYear();

// Search dishes by category name (Italian, Beverages, Desserts)
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const cards = document.querySelectorAll(".cards > div");

searchBtn.onclick = () => {
  const query = searchInput.value.toLowerCase().trim();
  let found = false;

  cards.forEach(card => {
    const title = card.querySelector("h2").textContent.toLowerCase();
    const match = query !== "" && title.includes(query);
    card.classList.toggle("cardMatch", match);
    if (match && !found) {
      card.scrollIntoView({ behavior: "smooth", block: "center" });
      found = true;
    }
  });

  if (query !== "" && !found) alert("No dish found. Try Italian, Beverages or Desserts.");
};

searchInput.onkeydown = (e) => { if (e.key === "Enter") searchBtn.click(); };
