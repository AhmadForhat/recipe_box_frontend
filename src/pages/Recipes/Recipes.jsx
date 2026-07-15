import { Link } from "react-router"

import styles from './styles.module.css'

const Recipes = () => {
  return (
    <div>
      <h1>Recipes Page</h1>
      <div className={styles['container-links']}>
        <Link to="/create">Create New Recipe</Link>
        <Link to="/recipes/1">View Recipe</Link>
      </div>
    </div>
  )
}

export default Recipes
