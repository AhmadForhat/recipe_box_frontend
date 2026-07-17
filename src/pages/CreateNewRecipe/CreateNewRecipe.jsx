import { useState } from "react";
import { useNavigate } from "react-router";
import "./CreateNewRecipe.css";

const CreateNewRecipe = () => {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [people, setPeople] = useState("");
  const [time, setTime] = useState("");
  const [calories, setCalories] = useState("");
  const [mealType, setMealType] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async () => {
    const newRecipe = {
      id: Date.now(),                         
      title,
      people: Number(people),
      time,
      calories: Number(calories),
      mealType,
      description,
      steps: [description],                   
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400",
    };

    try {
      const response = await fetch("http://localhost:3000/recipes/new", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newRecipe),
      });

      if (response.ok) {
        navigate("/");                         
      } else {
        alert("Failed to create recipe");
      }
    } catch (error) {
      console.log("Error:", error);
    }
  };

  return (
    <div className="create-page">
      <div className="create-header">
        <button className="create-back" onClick={() => navigate("/")}>←</button>
        <h1 className="create-title">Create recipe</h1>
      </div>

      <div className="create-form">
        <div className="form-field">
          <label>✏️ Title</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Enter recipe title" />
        </div>

        <div className="form-field">
          <label>👤 People</label>
          <input type="number" value={people} onChange={(e) => setPeople(e.target.value)} placeholder="Number of people" />
        </div>

        <div className="form-field">
          <label>🕐 Time in minutes</label>
          <input type="text" value={time} onChange={(e) => setTime(e.target.value)} placeholder="Cooking time" />
        </div>

        <div className="form-field">
          <label>🔥 Calories</label>
          <input type="number" value={calories} onChange={(e) => setCalories(e.target.value)} placeholder="Calories" />
        </div>

        <div className="form-field">
          <label>🍽️ Meal Types</label>
          <input type="text" value={mealType} onChange={(e) => setMealType(e.target.value)} placeholder="e.g. Breakfast, Lunch, Dinner, Dessert" />
        </div>

        <div className="form-field">
          <label>📝 Description</label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe your recipe"></textarea>
        </div>

        <button className="create-submit" onClick={handleSubmit}>Create</button>
      </div>
    </div>
  );
};

export default CreateNewRecipe;