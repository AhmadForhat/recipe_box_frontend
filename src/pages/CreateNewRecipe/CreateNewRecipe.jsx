import { useState } from "react";
import { useNavigate } from "react-router";
import Headers from "../../components/Header/Header";

import "./CreateNewRecipe.css";

const CreateNewRecipe = () => {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [people, setPeople] = useState("");
  const [time, setTime] = useState("");
  const [calories, setCalories] = useState("");
  const [mealType, setMealType] = useState("");
  const [description, setDescription] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);

  // Make sure that most of images pass in the pass validation that we have in the backend, so we can compress the image before sending it to the backend. This will help us to reduce the size of the image and make the upload faster.
  // 1. Decode, downscale and re-encode that is basically what we are doing here.
  const compressImage = (file, maxWidth = 1024, quality = 0.7) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const scale = Math.min(1, maxWidth / img.width);
          const canvas = document.createElement("canvas");
          canvas.width = img.width * scale;
          canvas.height = img.height * scale;

          canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);

          resolve(canvas.toDataURL("image/jpeg", quality));
        };
        img.onerror = reject;
        img.src = reader.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  const handleImageChange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const compressedImagePromise = await compressImage(file);
    setSelectedImage(compressedImagePromise);
  };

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
      image: selectedImage,
    };

    try {
      const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/recipes/new`, {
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
      <Headers
        title="Create recipe"
        redirectTo="/"
        hasAvatar={false}
      />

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

        <div className="form-field">
          <label>📷 Upload Image</label>
          <input type="file" accept="image/*" onChange={handleImageChange} />
        </div>

        <button className="create-submit" onClick={handleSubmit}>Create</button>
      </div>
    </div>
  );
};

export default CreateNewRecipe;
