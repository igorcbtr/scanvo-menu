import { createDishCard } from "./createDishCard";
export const renderDishes = (dishes, container) => {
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
