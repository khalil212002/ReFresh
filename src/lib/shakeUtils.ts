export const INGREDIENTS: string[] = [
  'Whole Milk',
  'Almond Milk',
  'Oat Milk',
  'Greek Yogurt',
  'Coconut Water',
  'Water',
  'Banana',
  'Strawberry',
  'Blueberry',
  'Mango',
  'Avocado',
  'Spinach',
  'Kale',
  'Whey Protein',
  'Plant Protein',
  'Peanut Butter',
  'Honey',
  'Rolled Oats',
  'Chia Seeds',
  'Ice Cubes',
];

export function submitShake(ingredients: string[], sweetness: number, thickness: number) {
  console.log('Shake Submitted!', {
    ingredients,
    sweetness,
    thickness
  });
  alert(`Shake Submitted!\nIngredients: ${ingredients.join(', ')}\nSweetness: ${sweetness}\nThickness: ${thickness}`);
}
