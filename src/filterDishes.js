export const filterDishes = (dishes, searchQuery, selectedCategory) => {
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
