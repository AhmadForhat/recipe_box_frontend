import "./Header.css";
import { useNavigate } from "react-router";

function Header({
  title = "Recipes",
  redirectTo = "/",
  hasAvatar = true,
}) {
  const navigate = useNavigate();

  return (
    <div className="header">
      <div className="header-left">
        <button className="header-back" onClick={() => navigate(redirectTo)}>
          ←
        </button>
        <h1 className="header-title">{title}</h1>
      </div>
      {hasAvatar && <div className="header-avatar"></div>}
    </div>
  );
}

export default Header;
