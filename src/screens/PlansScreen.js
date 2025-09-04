// src/screens/PlansScreen.js
import React, { useState } from "react";
import "./PlansScreen.css";

function PlansScreen() {
  const [currentPlan, setCurrentPlan] = useState(null);

  const plans = [
    { name: "Basic", quality: "720p", price: "$7.99" },
    { name: "Standard", quality: "1080p", price: "$12.99" },
    { name: "Premium", quality: "4K + HDR", price: "$15.99" },
  ];

  return (
    <div className="plansScreen">
      {plans.map((plan) => (
        <div key={plan.name} className="plansScreen_plan">
          <div className="plansScreen_info">
            <h5>{plan.name}</h5>
            <h6>{plan.quality}</h6>
            <p>{plan.price}</p>
          </div>

          <button
            className={`plansScreen_button ${
              currentPlan === plan.name ? "active" : ""
            }`}
            onClick={() => setCurrentPlan(plan.name)}
          >
            {currentPlan === plan.name ? "Current Plan" : "Subscribe"}
          </button>
        </div>
      ))}
    </div>
  );
}

export default PlansScreen;
