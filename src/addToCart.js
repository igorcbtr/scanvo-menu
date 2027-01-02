export const addToCart = (dishId, dishes, cart) => {
  const dish = dishes.find((dish) => {
    return dish.id === dishId;
  });

  if (!dish) return;

  const cartDish = cart.find((dish) => {
    return dish.dishId === dishId;
  });
  if (cartDish) {
    cartDish.quantity += 1;
  } else {
    cart.push({ dishId, quantity: 1 });
  }
  console.log(cart);
};
