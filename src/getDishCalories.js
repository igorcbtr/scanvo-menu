export const getDishCalories = (dish) =>
  dish?.details?.calories ?? "Not specified";
