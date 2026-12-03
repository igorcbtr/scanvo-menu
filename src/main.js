import "./styles/input.css";

const app = document.querySelector("#app");

if (app === null) {
  console.log("app element does not exist");
} else {
  const dishes = [
    { name: "Margherita Pizza", description: "A Margherita Pizza", price: 120 },
    { name: "Pepperoni Pizza", description: "Pepperoni Pizza", price: 150 },
    { name: "Caesar Salad", description: "A Caesar Salad", price: 100 },
  ];
  const title = document.createElement("h1");
  const dishesGrid = document.createElement("div");
  const dishCard = document.createElement("article");
  dishesGrid.classList.add(
    "grid",
    "grid-cols-1",
    "md:grid-cols-2",
    "lg:grid-cols-3",
    "gap-4",
  );
  dishCard.classList.add(
    "flex",
    "flex-col",
    "gap-4",
    "shadow-sm",
    "border",
    "border-orange-200",
  );
  const dishName = document.createElement("h2");
  const dishDescription = document.createElement("p");
  dishDescription.classList.add("dish-description");
  const addToCartButton = document.createElement("button");
  const dishPrice = document.createElement("p");
  const dishFooter = document.createElement("div");
  dishFooter.classList.add("flex", "justify-between", "items-center");
  dishPrice.classList.add("dish-price");
  app.classList.add("px-4", "md:px-6", "lg:px-8");
  dishCard.classList.add("bg-orange-50", "p-4", "rounded-xl", "md:p-6");
  dishName.textContent = "Margherita Pizza";
  dishDescription.textContent = "Tomato sauce, mozzarella, fresh basil";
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
  title.textContent = "Scanvo Menu";
  dishFooter.append(dishPrice, addToCartButton);
  dishCard.append(dishName, dishDescription, dishFooter);
  dishes.forEach((dish) => {
    const copyOfDish = dishCard.cloneNode(true);
    copyOfDish.querySelector("h2").textContent = dish.name;
    copyOfDish.querySelector(".dish-description").textContent =
      dish.description;
    copyOfDish.querySelector(".dish-price").textContent = `${dish.price} RON`;
    dishesGrid.append(copyOfDish);
  });
  app.append(title, dishesGrid);
  console.log("Scanvo Menu is running!");
}
