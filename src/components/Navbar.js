// src/components/Navbar.js
import React from "react";
import { Link } from "react-router-dom";
import "../App.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      {/* Home */}
      <div className="menu-item">
        <Link to="/" className="nav-link">
          Home
        </Link>
      </div>

      {/* About Us */}
      <div className="menu-item">
        <Link to="/about" className="nav-link">
          About Us
        </Link>
      </div>

      {/* Academics */}
      <div className="menu-item">
        <span className="dropdown-title">Academics ▾</span>
        <div className="dropdown-content">
          <Link to="/academics/curriculum" className="dropdown-link">
            Curriculum (CBC)
          </Link>
          <Link to="/academics/classes" className="dropdown-link">
            Class Structure
          </Link>
          <Link to="/academics/calendar" className="dropdown-link">
            Academic Calendar
          </Link>
          <Link to="/academics/results" className="dropdown-link">
            Exam Results
          </Link>
        </div>
      </div>

      {/* Admissions */}
      <div className="menu-item">
        <span className="dropdown-title">Admissions ▾</span>
        <div className="dropdown-content">
          <Link to="/admissions/apply" className="dropdown-link">
            How to Apply
          </Link>
          <Link to="/admissions/requirements" className="dropdown-link">
            Requirements
          </Link>
          <Link to="/admissions/fees" className="dropdown-link">
            Fees Structure
          </Link>
          <Link to="/admissions/uniform" className="dropdown-link">
            Uniform Details
          </Link>
        </div>
      </div>

      {/* Events & News */}
      <div className="menu-item">
        <span className="dropdown-title">News & Events ▾</span>
        <div className="dropdown-content">
          <Link to="/events/upcoming" className="dropdown-link">
            Upcoming Events
          </Link>
          <Link to="/events/newsletters" className="dropdown-link">
            Newsletters
          </Link>
          <Link to="/events/calendar" className="dropdown-link">
            School Calendar
          </Link>
        </div>
      </div>

      {/* Co-Curricular */}
      <div className="menu-item">
        <span className="dropdown-title">Co-Curricular ▾</span>
        <div className="dropdown-content">
          <Link to="/co-curricular/clubs" className="dropdown-link">
            Clubs & Societies
          </Link>
          <Link to="/co-curricular/sports" className="dropdown-link">
            Sports
          </Link>
          <Link to="/co-curricular/arts" className="dropdown-link">
            Music & Drama
          </Link>
        </div>
      </div>

      {/* More */}
      <div className="menu-item">
        <span className="dropdown-title">More ▾</span>
        <div className="dropdown-content">
          <Link to="/gallery" className="dropdown-link">
            Gallery
          </Link>
          <Link to="/policies" className="dropdown-link">
            School Policies
          </Link>
        </div>
      </div>

      {/* Contact Us */}
      <div className="menu-item">
        <Link to="/contact" className="nav-link">
          Contact Us
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
