import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <main id="main-content">
      <section className="hero" aria-labelledby="hero-heading">
        <h1 id="hero-heading">Little Lemon</h1>
        <h2>Chicago</h2>
        <p>
          We are a family-owned Mediterranean restaurant, focused on
          traditional recipes served with a modern twist.
        </p>
        <Link to="/booking" className="btn-primary">
          Reserve a Table
        </Link>
      </section>
    </main>
  );
};

export default Home;
