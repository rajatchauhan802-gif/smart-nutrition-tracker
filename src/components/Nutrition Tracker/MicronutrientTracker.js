import React from "react";

const RDA = {
  calcium: 1000,
  iron: 18,
  potassium: 4700,
  sodium: 2300,
  vitaminC: 75,
};

const MicronutrientTracker = ({ data }) => {
  if (!data) return null;
  let totals = {};

  Object.values(data).forEach((meal) => {
    Object.keys(meal).forEach((key) => {
      if (RDA[key]) totals[key] = (totals[key] || 0) + meal[key];
    });
  });

  return (
    <div className="mt-6">
      <h2 className="text-lg font-semibold mb-2">Micronutrient Tracker</h2>
      {Object.keys(RDA).map((nutrient) => {
        const pct = ((totals[nutrient] || 0) / RDA[nutrient]) * 100;
        return (
          <div key={nutrient} className="mb-2">
            <p>
              {nutrient}: {Math.min(pct, 100).toFixed(0)}%{" "}
              <span className={pct >= 100 ? "text-green-600" : "text-yellow-600"}>
                {pct >= 100 ? "✓ Met" : "⏳ In Progress"}
              </span>
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default MicronutrientTracker;
