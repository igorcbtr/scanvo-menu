import "./styles/input.css";

const app = document.querySelector("#app");

const createDishCard = (dish) => {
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
  dishName.textContent = dish.name;
  const dishDescription = document.createElement("p");
  dishDescription.textContent = dish.description;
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
  dishPrice.textContent = `${dish.price} RON`;
  dishFooter.append(dishPrice, addToCartButton);
  dishCard.append(dishName, dishDescription, dishFooter);
  return dishCard;
};

const renderDishes = (dishes, container) => {
  container.innerHTML = "";
  dishes.forEach((dish) => {
    const dishCard = createDishCard(dish);
    container.append(dishCard);
  });
};

const filterDishes = (dishes, searchQuery, selectedCategory) => {
  const normalizedQueryCategory = selectedCategory.toLowerCase();
  const normalizedQuery = searchQuery.toLowerCase();
  const filteredDishes = dishes.filter((dish) => {
    return (
      dish.category.toLowerCase() === normalizedQueryCategory &&
      dish.name.toLowerCase().includes(normalizedQuery)
    );
  });
  return filteredDishes;
};

if (app === null) {
  console.log("app element does not exist");
} else {
  const dishes = [
    {
      name: "Margherita Pizza",
      description: "A Margherita Pizza",
      price: 120,
      category: "Pizza",
    },
    {
      name: "Pepperoni Pizza",
      description: "Pepperoni Pizza",
      price: 150,
      category: "Pizza",
    },
    {
      name: "Caesar Salad",
      description: "A Caesar Salad",
      price: 100,
      category: "Salads",
    },
  ];
  const title = document.createElement("h1");
  const dishesGrid = document.createElement("div");

  dishesGrid.classList.add(
    "grid",
    "grid-cols-1",
    "md:grid-cols-2",
    "lg:grid-cols-3",
    "gap-4",
  );

  app.classList.add("px-4", "md:px-6", "lg:px-8");

  title.textContent = "Scanvo Menu";
  renderDishes(dishes, dishesGrid);
  app.append(title, dishesGrid);
  console.log("Scanvo Menu is running!");
  console.log(filterDishes(dishes, "pizza", "Pizza"));
  console.log(filterDishes(dishes, "", "Pizza"));
  console.log(filterDishes(dishes, "caesar", "Pizza"));
}
