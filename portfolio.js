document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".filter");
  const items = document.querySelectorAll(".p-item");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      // Remove active from all
      buttons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const category = btn.getAttribute("data-cat");

      items.forEach(item => {
        if (category === "all" || item.dataset.cat === category) {
          item.style.display = "block";
        } else {
          item.style.display = "none";
        }
      });
    });
  });
});
