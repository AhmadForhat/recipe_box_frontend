import "./Header.css";

function Header() {
  return (
    <div className="header">
      <div className="header-left">
        <button className="header-back">←</button>
        <h1 className="header-title">Recipes</h1>
      </div>
      <div className="header-avatar"></div>
    </div>
  );
}

export default Header;