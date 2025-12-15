import { Link } from "react-router-dom";
import "./Header.css";

const Header = () => {
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">

          <Link className="name" to="/Main">
            <strong><i className="bi bi-columns-gap"></i> ABC Transport</strong>
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarText"
            aria-controls="navbarText"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="names">
            <span className="navbar-text">
              <Link to="/Bookings" className="no-underline"><strong className="text1">Your bookings</strong></Link>
            </span>

            <span className="navbar-text">
              <strong>About us</strong>
            </span> 
          </div>

        </div>
      </nav>
    </>
  );
};

export default Header;
