import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="container">
      <nav
        className="navbar navbar-expand-lg border-bottom"
        style={{ backgroundColor: "#FFF" }}
      >
        <div className="container p-2">
          {/* Logo Link */}
          <Link className="navbar-brand" to="/">
            <img
              src="/media/images/logo.svg" // ✅ Use public folder path with leading slash
              alt="logo"
              style={{ width: "25%" }}
            />
          </Link>

          {/* Toggler for mobile */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Navbar Links */}
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav mb-lg-0 ms-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/signup">Signup</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">About</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/product">Product</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/pricing">Pricing</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/support">Support</Link>
              </li>
              <li className="nav-item">
                {/* FontAwesome icon (hamburger) */}
                <a className="nav-link" href="#">
                  <i className="fa fa-bars" aria-hidden="true"></i>
                </a>
              </li>
            </ul>

            {/* Optional search or extra component */}
            <form className="d-flex" role="search">
              {/* You can add input/button here if needed */}
            </form>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;