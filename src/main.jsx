import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from "react-router";
import Recipe from './pages/Recipe/Recipe.jsx'
import Recipes from './pages/Recipes/Recipes.jsx'
import CreateNewRecipe from './pages/CreateNewRecipe/CreateNewRecipe.jsx'

import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Recipes />} />
        <Route path="/recipes/:id" element={<Recipe />} />
        <Route path="/create" element={<CreateNewRecipe />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
