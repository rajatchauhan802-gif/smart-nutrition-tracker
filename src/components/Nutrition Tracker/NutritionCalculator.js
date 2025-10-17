import React from "react";

const NutritionCalculator = ({ data }) => {
  if (!data) return null;

  let totals = { calories: 0, protein: 0, fat: 0, carbs: 0 };
  Object.values(data).forEach((meal) => {
    Object.keys(meal).forEach((key) => {
      if (totals[key] !== undefined) totals[key] += meal[key];
    });
  });

  return (
    <div className="mt-6">
      <h2 className="text-lg font-semibold mb-2">Macronutrient Summary</h2>
      <p>Calories: {totals.calories.toFixed(1)} kcal</p>
      <p>Protein: {totals.protein.toFixed(1)} g</p>
      <p>Carbs: {totals.carbs.toFixed(1)} g</p>
      <p>Fat: {totals.fat.toFixed(1)} g</p>
    </div>
  );
};

export default NutritionCalculator;
