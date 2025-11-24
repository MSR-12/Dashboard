import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Navbar.css";

function Navbar() {
  return (
    <div className="d-flex flex-column flex-shrink-0 p-3 text-white vh-100 position-fixed navbar" style={{ width: "250px" }}>
     
      <Link to="/profile" className="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-white text-decoration-none">
        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          alt="profile"
          width="40"
          height="40"
          className="rounded-circle me-2"
        />
        <span className="fs-4 fw-bold">Project</span>
      </Link>

      <hr className="border-light" />

      <ul className="nav nav-pills flex-column mb-auto">
        <li className="nav-item mb-2">
          <Link to="/" className="nav-link text-white lin">
            🎨 Design Features
          </Link>
        </li>
        <li className="nav-item mb-2">
          <Link to="/user" className="nav-link text-white lin">
            👥 User Interviews
          </Link>
        </li>
        <li className="nav-item mb-2">
          <Link to="/data" className="nav-link text-white lin">
            📊 Data Analysis
          </Link>
        </li>
        <li className="nav-item mb-2">
          <Link to="/ad" className="nav-link text-white lin">
            📢 Ad Campaign
          </Link>
        </li>
        <li className="nav-item mb-3">
          <Link to="/pro" className="nav-link text-white lin">
            📁 All Projects
          </Link>
        </li>
      </ul>

      <div className="mt-auto">
        <Link to="/all">
          <button className="btn btn-light w-100 fw-bold">
            ➕ New Project
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Navbar;
