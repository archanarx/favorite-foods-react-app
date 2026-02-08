import "./App.css";
import React, { useState } from "react";

function App() {
  let foods = ["Pizza", "Burger", "Biryani", "Pasta"];


  const [message, setMessage] = useState(
    "Select a food that you love!"
  );
  const [count, setcount] = useState(0); 
  const [selectedFood, setSelectedFood] = useState("");


  return (
    <div className="container mt-5">
      <div className="card p-4 shadow">
        <h2 className="text-center mb-4">My Favorite Foods</h2>

        {foods.map((food, index) => (
          <div
            key={index}
            className="d-flex justify-content-between align-items-center mb-2"
          >
            <span className = {
              selectedFood === food ? "fw-bold text-success" : ""
              }
            >
              {food}
            </span>

            <button
              className="btn btn-primary btn-sm"

              onClick={() => {
                setMessage(`I love ${food}!`);
                setcount(count + 1);
                setSelectedFood(food);
              }}
            >
              Love it ❤️
            </button>

          </div>
        ))}

        <div className="alert alert-success mt-4 text-center">
          {message}
        </div>

        <p className= "text-center mt-2">
          Total clicks: <strong>{count}</strong>
        </p>
      </div>
    </div>
  );
}

export default App;
