import { Link } from "react-router";
import "./RecipeCard.css";

function RecipeCard(props) {
  return (
    <Link to={`/recipes/${props.id}`} className="recipe-card-link">
      <div className="recipe-card">
        <button className="recipe-card-heart">♥</button>

        <img
          className="recipe-card-image"
          src={props.image}
          alt={props.title}
        />

        <h3 className="recipe-card-title">
          <span className="recipe-card-dot"></span>
          {props.title}
        </h3>

        <p className="recipe-card-desc">
          {props.description}
        </p>

        <div className="recipe-card-stats">
          <span>👤 {props.people} people</span>
          <span>🕐 {props.time}</span>
          <span>🔥 {props.calories} calories</span>
        </div>
      </div>
    </Link>
  );
}

export default RecipeCard;
