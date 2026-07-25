import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <h2>Cipher</h2>
      </div>

      <div className="navbar-links">
        <NavLink to="/homepage" className="nav-link">
          Home
        </NavLink>

        <NavLink to="/dashboard" className="nav-link">
          Dashboard
        </NavLink>

        <NavLink to="/goalboard" className="nav-link">
          Goalboard
        </NavLink>
        <NavLink to="/timerpage" className="nav-link">
          Timerpage
        </NavLink>
        <NavLink to="/moodboard" className="nav-link">
          Moodboard
        </NavLink>
        <NavLink to="/feature-studio" className="nav-link">
          Feature-Studio
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
