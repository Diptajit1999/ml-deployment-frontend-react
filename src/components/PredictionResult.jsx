import React from "react";

function PredictionResult({ result, loading }) {

  return (
    
    <div className="card">

      <h2>Prediction Result</h2>

      {loading && (
        <p>Processing prediction...</p>
      )}

      {!loading && !result && (
        <p>
          Enter details and click Predict
        </p>
      )}

      {result && (
        <>
          <div className="result-item">
            <span>Model</span>
            <strong>{result.model}</strong>
          </div>

          <div className="result-item">
            <span>Accuracy</span>
            <strong>{result.accuracy}%</strong>
          </div>

          <div className="result-item">
            <span>Prediction</span>
            <strong>{result.prediction}</strong>
          </div>
        </>
      )}

    </div>
  );
}

export default PredictionResult;