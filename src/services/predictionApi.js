

export const predictCustomerPurchase = async (userData) => {

  const response = await fetch(
    
    "https://machine-learning-model-deployment-react.onrender.com/predict",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch prediction");
  }

  return response.json();
};