import { getDishCalories } from "./getDishCalories";
export const createDishCard = (dish) => {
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
  addToCartButton.setAttribute("data-dish-id", `${dish.id}`);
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
