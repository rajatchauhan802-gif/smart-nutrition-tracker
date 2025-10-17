import React, { useState } from "react";
import FoodDetectionService from "./FoodDetectionService";
import FoodDatabase from "./FoodDatabase";
import NutritionCalculator from "./NutritionCalculator";
import MicronutrientTracker from "./MicronutrientTracker";

const NutritionTracker = () => {
  const [mealType, setMealType] = useState("");
  const [foodList, setFoodList] = useState([]);
  const [nutritionData, setNutritionData] = useState({});
  const [photo, setPhoto] = useState(null);

  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0];
    setPhoto(file);
    const detectedFoods = await FoodDetectionService(file);
    setFoodList(detectedFoods);
  };

  const handleFoodSelect = (food) => {
    const foodData = FoodDatabase[food];
    setNutritionData((prev) => ({
      ...prev,
      [mealType]: foodData,
    }));
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Smart Nutrition Tracker</h1>

      {/* Photo Upload */}
      <input type="file" accept="image/*" onChange={handlePhotoUpload} />
      {photo && <p className="text-sm mt-2">Photo uploaded: {photo.name}</p>}

      {/* Dropdown Menu */}
      <select onChange={(e) => handleFoodSelect(e.target.value)}>
        <option>Select food item</option>
        {Object.keys(FoodDatabase).map((food) => (
          <option key={food}>{food}</option>
        ))}
      </select>

      {/* Nutrient Summary */}
      <NutritionCalculator data={nutritionData} />
      <MicronutrientTracker data={nutritionData} />
    </div>
  );
};

export default NutritionTracker;
