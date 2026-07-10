import React, { useState } from "react";
import { Link } from "react-router-dom";

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav aria-label="Primary navigation">
      <div className="nav-bar">
        <Link to="/" className="logo" aria-label="Little Lemon home">
          Little Lemon
        </Link>
        <button
          className="nav-toggle"
          aria-expanded={isOpen}
          aria-controls="primary-menu"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsOpen((open) => !open)}
        >
          <span aria-hidden="true">{isOpen ? "✕" : "☰"}</span>
        </button>
      </div>
      <ul id="primary-menu" className={isOpen ? "nav-links open" : "nav-links"}>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/booking">Reservations</Link>
        </li>
        <li>
          <a href="#footer">Contact</a>
        </li>
      </ul>
    </nav>
  );
};

export default Nav;
