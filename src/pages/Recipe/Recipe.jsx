import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router";
import Headers from "../../components/Header/Header";
import "./Recipe.css";

const Recipe = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    fetch(`http://localhost:3000/recipes/${id}`)
      .then((response) => response.json())
      .then((data) => setRecipe(data))
      .catch((error) => console.log("Error:", error));
  }, [id]);


  if (!recipe) {
    return (
      <div className="recipe-page">
        <Link to="/" className="recipe-back">←</Link>
        <p>Loading...</p>
      </div>
    );
  }

  const steps = recipe.steps || [];

  const goNext = () => {
    if (currentStep < steps.length - 1) setCurrentStep(currentStep + 1);
  };
  const goPrev = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  return (
    <>
      <Headers
        title={recipe.title}
        redirectTo="/"
        hasAvatar={false}
      />
      <div className="recipe-heart-row">
        <button className="recipe-heart">♥</button>
      </div>

      <div className="recipe-top">
        <div className="recipe-detail-stats">
          <span>👤 {recipe.people} people</span>
          <span>🕐 {recipe.time}</span>
          <span>🔥 {recipe.calories} calories</span>
        </div>
        <img
          className="recipe-detail-image"
          src={recipe.image}
          alt={recipe.title}
        />
      </div>

      <div className="recipe-steps-box">
        <div className="recipe-step">
          <h3 className="recipe-step-title">
            <span className="recipe-step-dot"></span>
            Step {currentStep + 1}
          </h3>
          <p>{steps[currentStep]}</p>
        </div>

        <div className="recipe-step-nav">
          <button className="recipe-arrow" onClick={goPrev}>‹</button>
          <div className="recipe-dots">
            {steps.map((_, index) => (
              <span
                key={index}
                className={index === currentStep ? "dot dot-active" : "dot"}
              ></span>
            ))}
          </div>
          <button className="recipe-arrow" onClick={goNext}>›</button>
        </div>
      </div>
    </>
  );
};

export default Recipe;
