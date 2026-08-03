import { useState, useEffect, useCallback } from "react";
import { useParams, Link, useNavigate } from "react-router";
import Headers from "../../components/Header/Header";
import "./Recipe.css";

const Recipe = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isLoading, setLoading] = useState(true);
  const [isEmpty, setEmpty] = useState(false);
  const [error, setError] = useState(null);

  const fetchRecipe = useCallback(async () => {
    setLoading(true);
    setError(false);
    setEmpty(false);
    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/recipes/${id}`
      );
      if (!response.ok) {
        throw new Error("Failed to fetch recipe");
      }
      const data = await response.json();
      if (data) {
        setRecipe(data);
      } else {
        setEmpty(true);
      }
    } catch (error) {
      console.error("Error fetching recipe:", error);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchRecipe();
  }, [fetchRecipe]);

  const steps = recipe?.steps || [];

  const goNext = () => {
    if (currentStep < steps.length - 1) setCurrentStep(currentStep + 1);
  };
  const goPrev = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const getMessage = useCallback(() => {
    if (isLoading) return "Loading...";
    if (isEmpty) return "Recipe not found";
    if (error) return "Error fetching recipe";
  }, [isLoading, isEmpty, error]);

  if(isLoading || isEmpty || error) {

    const message = getMessage();

    return (
      <>
        <Headers
          title="..."
          redirectTo="/"
          hasAvatar={false}
        />
        <div className="loading">{message}</div>
      </>
    )
  }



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
