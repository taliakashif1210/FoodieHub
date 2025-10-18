// data.js
const menuItems = [
  { 
    id: 1,
    name: "Classic Burger", 
    price: "$8.99", 
    category: "fast-food", 
    img: "../assets/burger.jpg" 
  },
  { 
    id: 2, 
    name: "Cheese Pizza", 
    price: "$10.50", 
    category: "fast-food", 
    img: "../assets/pizza.jpg" 
  },
  { 
    id: 3, 
    name: "Crispy Fries", 
    price: "$4.75", 
    category: "fast-food", 
    img: "../assets/fries.jpg" 
  },
  { 
    id: 4, 
    name: "Chocolate Cake", 
    price: "$6.50", 
    category: "desserts", 
    img: "../assets/cake.jpg" 
  },
  { 
    id: 5, 
    name: "Vanilla Ice Cream", 
    price: "$5.00", 
    category: "desserts", 
    img: "../assets/icecream.jpg" 
  },
  { 
    id: 6, 
    name: "Iced Peach Tea", 
    price: "$4.25", 
    category: "drinks", 
    img: "../assets/tea.jpg" 
  },
  { 
    id: 7, 
    name: "Iced Coffee", 
    price: "$5.25", 
    category: "drinks", 
    img: "../assets/coffee.jpg" 
  },
  { 
    id: 8, 
    name: "Mojito", 
    price: "$4.99", 
    category: "drinks", 
    img: "../assets/mojito.jpg" 
  },
];
const menuContainer = document.getElementById("menuContainer");
const filterButtons = document.querySelectorAll(".filter-btn");

// Function to render menu items
function renderMenuItems(items) {
  menuContainer.innerHTML = "";
  items.forEach((item) => {
    const card = document.createElement("div");
    card.classList.add("menu-item");
    card.setAttribute("data-category", item.category);

    card.innerHTML = `
      <img src="${item.img}" alt="${item.name}">
      <h3>${item.name}</h3>
      <p class="price">${item.price}</p>
      <button class="add-btn">Add to Cart</button>
    `;
    menuContainer.appendChild(card);
  });
}

// Initial load
renderMenuItems(menuItems);

// Filter functionality
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter-btn.active").classList.remove("active");
    btn.classList.add("active");

    const category = btn.dataset.category;
    if (category === "all") renderMenuItems(menuItems);
    else renderMenuItems(menuItems.filter((item) => item.category === category));
  });
});
