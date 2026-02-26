import React from "react";


const Footer = () => {
  return (
    <section id="footer">
      <footer className="footer">
        <div className="footer-container">

          {/* LEFT */}
          <div className="footer-brand">
            <h2>Chuks Kitchen</h2>
            <p>
              Bringing the authentic flavors of Nigerian home cooking to your
              table, with passion and care.
            </p>

            <span className="copyright">
              © 2020 Lift Media. All rights reserved.
            </span>
          </div>

          {/* QUICK LINKS */}
          <div className="footer-links">
            <h3>Quick Links</h3>
            <ul>
              <li>Home</li>
              <li>Explore</li>
              <li>My Order</li>
              <li>Account</li>
              <li>Contact</li>
            </ul>
          </div>

          {/* CONTACT */}
          <div className="footer-contact">
            <h3>Contact Us</h3>
            <p>+234 801 234 5678</p>
            <p>hello@chukskitchen.com</p>
            <p>123 Taste Blvd, Lagos, Nigeria</p>
          </div>

          {/* SOCIALS */}
          <div className="footer-socials">
            <ul>
              <li>Facebook</li>
              <li>Twitter</li>
              <li>LinkedIn</li>
              <li>Instagram</li>
            </ul>
          </div>
        </div>

        {/* SCROLL TO TOP BUTTON */}
        <button
          className="scroll-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          ↑
        </button>
      </footer>
    </section>

  );
};

export default Footer;
