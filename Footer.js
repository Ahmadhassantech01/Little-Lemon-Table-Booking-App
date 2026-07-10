import React from "react";

const Footer = () => {
  return (
    <footer id="footer">
      <div className="footer-content">
        <h2>Little Lemon</h2>
        <address>
          123 Main Street, Chicago, IL
          <br />
          <a href="tel:+11234567890">+1 (123) 456-7890</a>
        </address>
        <p>&copy; {new Date().getFullYear()} Little Lemon Restaurant. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
