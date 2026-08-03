import { useState, useEffect, useCallback } from "react"
import { Link } from "react-router"
import RecipeCard from "../../components/RecipeCard/RecipeCard"
import Search from "../../components/Search/Search"
import Tabs from "../../components/Tabs/Tabs"
import Header from "../../components/Header/Header"

const Recipes = () => {
  const [recipes, setRecipes] = useState([])
  const [activeTab, setActiveTab] = useState("Breakfast")
  const [searchText, setSearchText] = useState("")
  const [isLoading, setLoading] = useState(true)
  const [isEmpty, setEmpty] = useState(false)
  const [error, setError] = useState(null)

  const fetchRecipes = useCallback(async () => {
    setLoading(true)
    setError(false)
    setEmpty(false)
    try {
      const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/recipes`)
      if (!response.ok) {
        throw new Error("Failed to fetch recipes")
      }
      const data = await response.json()
      if (data.length > 0) {
        setRecipes(data)
      } else {
        setEmpty(true)
      }
    } catch (error) {
      console.error("Error fetching recipes:", error)
      setError(true)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchRecipes()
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
              id={recipe._id}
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
