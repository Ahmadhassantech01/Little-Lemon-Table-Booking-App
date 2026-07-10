import React from "react";
import { Link } from "react-router-dom";

const ConfirmedBooking = () => {
  return (
    <main id="main-content">
      <section className="confirmation" aria-labelledby="confirmation-heading">
        <h1 id="confirmation-heading">Booking Confirmed!</h1>
        <p>Thank you for reserving a table with Little Lemon. We look forward to seeing you.</p>
        <Link to="/" className="btn-primary">
          Back to Home
        </Link>
      </section>
    </main>
  );
};

export default ConfirmedBooking;
