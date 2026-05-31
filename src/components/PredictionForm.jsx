import React, { useState } from "react";

function PredictionForm({ onPredict }) {
  const [age, setAge] = useState("");
  const [salary, setSalary] = useState("");
  const [model, setModel] = useState("knn");

  const handleSubmit = (e) => {
    e.preventDefault();

    onPredict({
      age: Number(age),
      salary: Number(salary),
      model,
    });
  };

  return (
    <div className="card">

      <h2>Input Details</h2>

      <form onSubmit={handleSubmit}>

        <label>Age</label>

        <input
          type="number"
          placeholder="Enter age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
        />

        <label>Estimated Salary</label>

        <input
          type="number"
          placeholder="Enter salary"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
          required
        />

        <label>Select Model</label>

        <select
          value={model}
          onChange={(e) => setModel(e.target.value)}
        >
          <option value="knn">KNN</option>
          <option value="svm">SVM</option>
          <option value="naive_bayes">Naive Bayes</option>
          <option value="decision_tree">Decision Tree</option>
          <option value="random_forest">Random Forest</option>
        </select>

        <button type="submit">
          Predict
        </button>

      </form>

    </div>
  );
}

export default PredictionForm;