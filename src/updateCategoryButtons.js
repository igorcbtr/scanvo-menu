export const updateCategoryButtons = (
  allButton,
  pizzaButton,
  saladsButton,
  selectedCategory,
) => {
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
