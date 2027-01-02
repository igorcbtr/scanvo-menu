import "./styles/input.css";
import { updateCategoryButtons } from "./updateCategoryButtons";
import { filterDishes } from "./filterDishes";
import { renderDishes } from "./renderDishes";
import { addToCart } from "./addToCart";
const app = document.querySelector("#app");

if (app === null) {
  console.log("app element does not exist");
} else {
  const dishes = [
    {
      id: "margherita-pizza",
      name: "Margherita Pizza",
      description: "A Margherita Pizza",
      price: 120,
      category: "Pizza",
      details: {
        calories: 450,
      },
    },
    {
      id: "pepperoni-pizza",
      name: "Pepperoni Pizza",
      description: "Pepperoni Pizza",
      price: 150,
      category: "Pizza",
      details: {
        calories: 520,
      },
    },
    {
      id: "caesar-salad",
      name: "Caesar Salad",
      description: "A Caesar Salad",
      price: 100,
      category: "Salads",
    },
  ];
  const cart = [];

  let searchQuery = "";
  let selectedCategory = "All";

  const title = document.createElement("h1");
  const dishesGrid = document.createElement("div");
  const searchInput = document.createElement("input");
  searchInput.type = "text";
  searchInput.placeholder = "Search dishes...";
  searchInput.id = "searchInput";
  searchInput.classList.add(
    "w-full",
    "px-4",
    "py-3",
    "rounded-lg",
    "border",
    "border-gray-300",
  );
  const categoryFilters = document.createElement("div");
  categoryFilters.classList.add("flex", "gap-2");
  const allButton = document.createElement("button");
  allButton.textContent = "All";
  allButton.dataset.category = "All";
  allButton.classList.add(
    "bg-orange-500",
    "text-white",
    "px-3",
    "py-2",
    "rounded-lg",
    "cursor-pointer",
  );
  const pizzaButton = document.createElement("button");
  pizzaButton.textContent = "Pizza";
  pizzaButton.dataset.category = "Pizza";
  pizzaButton.classList.add(
    "bg-orange-500",
    "text-white",
    "px-3",
    "py-2",
    "rounded-lg",
    "cursor-pointer",
  );
  const saladsButton = document.createElement("button");
  saladsButton.textContent = "Salads";
  saladsButton.dataset.category = "Salads";
  saladsButton.classList.add(
    "bg-orange-500",
    "text-white",
    "px-3",
    "py-2",
    "rounded-lg",
    "cursor-pointer",
  );
  categoryFilters.append(allButton, pizzaButton, saladsButton);
  const updateMenu = () => {
    const filteredDishes = filterDishes(dishes, searchQuery, selectedCategory);
    renderDishes(filteredDishes, dishesGrid);
  };

  categoryFilters.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button || !categoryFilters.contains(button)) {
      return;
    }
    const category = button.dataset.category;
    selectedCategory = category;
    updateCategoryButtons(
      allButton,
      pizzaButton,
      saladsButton,
      selectedCategory,
    );
    updateMenu();
  });

  searchInput.addEventListener("input", (event) => {
    searchQuery = event.target.value;
    updateMenu();
  });
  dishesGrid.classList.add(
    "grid",
    "grid-cols-1",
    "md:grid-cols-2",
    "lg:grid-cols-3",
    "gap-4",
  );
  dishesGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-dish-id]");
    if (button && dishesGrid.contains(button)) {
      const dishId = button.dataset.dishId;
      addToCart(dishId, dishes, cart);
    }
  });

  app.classList.add("px-4", "md:px-6", "lg:px-8");
  title.textContent = "Scanvo Menu";
  updateCategoryButtons(allButton, pizzaButton, saladsButton, selectedCategory);
  updateMenu();
  app.append(title, searchInput, categoryFilters, dishesGrid);
}
