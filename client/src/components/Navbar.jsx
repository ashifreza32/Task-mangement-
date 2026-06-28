import { Link } from "react-router-dom";
import "../styles/navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h2 className="logo">TaskFlow Pro</h2>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/add">Add Task</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;