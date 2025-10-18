// menuFilter.js
document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const menuItems = document.querySelectorAll(".menu-item");

  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      filterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const category = btn.dataset.category;

      menuItems.forEach(item => {
        item.style.display = 
          category === "all" || item.dataset.category === category
            ? "block"
            : "none";
      });
    });
  });
});
