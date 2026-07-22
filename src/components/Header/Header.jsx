import Icon from "../Icon/Icon";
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
          <Icon name="arrowLeft" />
        </button>
        <h1>{title}</h1>
      </div>
      {hasAvatar && <div className="header-avatar"></div>}
    </div>
  );
}

export default Header;
