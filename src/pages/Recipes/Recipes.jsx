import { useState, useEffect } from "react"
import { Link } from "react-router"
import RecipeCard from "../../components/RecipeCard/RecipeCard"
import Search from "../../components/Search/Search"
import Tabs from "../../components/Tabs/Tabs"
import Header from "../../components/Header/Header"

const Recipes = () => {
  const [recipes, setRecipes] = useState([])
  const [activeTab, setActiveTab] = useState("Breakfast")
  const [searchText, setSearchText] = useState("")

  useEffect(() => {
    fetch("http://localhost:3000/recipes")
      .then((response) => response.json())
      .then((data) => setRecipes(data))
      .catch((error) => console.log("Error fetching recipes:", error))
  }, [])

  const filteredRecipes = recipes.filter((recipe) => {
    if (searchText.trim() !== "") {
      return recipe.title.toLowerCase().includes(searchText.toLowerCase())
    }
    return recipe.mealType === activeTab
  })

  return (
    <>
      <Header
        title="Recipes"
        redirectTo="/"
      />
      <div className="recipes-page">
        <Search searchText={searchText} setSearchText={setSearchText} />
        <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />

        <div className="recipes-grid">
          {filteredRecipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              id={recipe.id}
              title={recipe.title}
              description={recipe.description}
              people={recipe.people}
              time={recipe.time}
              calories={recipe.calories}
              image={recipe.image}
            />
          ))}
        </div>
      </div>

      <Link to="/create" className="add-button">+</Link>
    </>
  )
}

export default Recipes
