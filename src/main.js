import "./styles/input.css";

const app = document.querySelector("#app");

const getDishCalories = (dish) => dish?.details?.calories ?? "Not specified";

const createDishCard = (dish) => {
  const { name, description, price } = dish;
  const dishCard = document.createElement("article");
  dishCard.classList.add(
    "flex",
    "flex-col",
    "gap-4",
    "shadow-sm",
    "border",
    "border-orange-200",
    "bg-orange-50",
    "p-4",
    "rounded-xl",
    "md:p-6",
  );
  const dishName = document.createElement("h2");
  dishName.textContent = name;
  const dishDescription = document.createElement("p");
  dishDescription.textContent = description;
  const dishCalories = document.createElement("p");
  dishCalories.textContent = `Calories: ${getDishCalories(dish)}`;
  const dishFooter = document.createElement("div");
  dishFooter.classList.add("flex", "justify-between", "items-center");
  const addToCartButton = document.createElement("button");
  addToCartButton.textContent = "Add to cart";
  addToCartButton.classList.add(
    "bg-orange-500",
    "hover:bg-orange-600",
    "text-white",
    "px-4",
    "py-3",
    "rounded-lg",
    "cursor-pointer",
    "transition-colors",
    "duration-200",
  );
  const dishPrice = document.createElement("p");
  dishPrice.textContent = `${price} RON`;
  dishFooter.append(dishPrice, addToCartButton);
  dishCard.append(dishName, dishDescription, dishCalories, dishFooter);
  return dishCard;
};

const renderDishes = (dishes, container) => {
  container.innerHTML = "";
  if (dishes.length === 0) {
    const emptyParagraph = document.createElement("p");
    emptyParagraph.textContent = "No dishes found";
    container.append(emptyParagraph);
  } else {
    dishes.forEach((dish) => {
      const dishCard = createDishCard(dish);
      container.append(dishCard);
    });
  }
};

const filterDishes = (dishes, searchQuery, selectedCategory) => {
  const normalizedQueryCategory = selectedCategory.toLowerCase();
  const normalizedQuery = searchQuery.toLowerCase();
  const filteredDishes = dishes.filter(({ category, name }) => {
    return (
      (normalizedQueryCategory === "all" ||
        category.toLowerCase() === normalizedQueryCategory) &&
      name.toLowerCase().includes(normalizedQuery)
    );
  });
  return filteredDishes;
};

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
  const updateCategoryButtons = () => {
    if (selectedCategory === "All") {
      allButton.classList.add("bg-orange-500");
      pizzaButton.classList.remove("bg-orange-500");
      pizzaButton.classList.add("bg-gray-200");
      saladsButton.classList.remove("bg-orange-500");
      saladsButton.classList.add("bg-gray-200");
    } else if (selectedCategory === "Pizza") {
      pizzaButton.classList.add("bg-orange-500");
      allButton.classList.remove("bg-orange-500");
      allButton.classList.add("bg-gray-200");
      saladsButton.classList.remove("bg-orange-500");
      saladsButton.classList.add("bg-gray-200");
    } else if (selectedCategory === "Salads") {
      saladsButton.classList.add("bg-orange-500");
      pizzaButton.classList.remove("bg-orange-500");
      pizzaButton.classList.add("bg-gray-200");
      allButton.classList.remove("bg-orange-500");
      allButton.classList.add("bg-gray-200");
    }
  };
  categoryFilters.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button || !categoryFilters.contains(button)) {
      return;
    }
    const category = button.dataset.category;
    selectedCategory = category;
    updateCategoryButtons();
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

  app.classList.add("px-4", "md:px-6", "lg:px-8");
  title.textContent = "Scanvo Menu";
  updateCategoryButtons();
  updateMenu();
  app.append(title, searchInput, categoryFilters, dishesGrid);
}
