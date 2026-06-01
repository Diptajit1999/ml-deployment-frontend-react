import React, { useState } from "react";
import PredictionForm from "./components/PredictionForm";
import PredictionResult from "./components/PredictionResult";
import { predictCustomerPurchase } from "./services/predictionApi";

import "./styles/Prediction.css";

function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handlePrediction = async (userData) => {

    try {
      setLoading(true);

      const predictionResult =
        await predictCustomerPurchase(userData);

      setResult(predictionResult);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
    
  };

  return (
    <div className="app-container">

      <h1 className="main-title">
        Customer Purchase Predictor
      </h1>

      <div className="prediction-layout">

        <PredictionForm
          onPredict={handlePrediction}
        />

        <PredictionResult
          result={result}
          loading={loading}
        />

      </div>

    </div>
  );
}

export default App;