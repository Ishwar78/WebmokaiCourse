
import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  Instagram,
  Youtube,
  Linkedin,
  Send,
  CheckCircle2
} from "lucide-react";

import { useState } from "react";

import "./Footer.css";

export default function Footer() {

  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    setSubscribed(true);
    setEmail("");
  };

  return (

    <footer className="site-footer">

      {/* =================================
          FOOTER TOP
      ================================== */}

      <div className="footer-top">


        {/* BRAND COLUMN */}

        <div className="footer-brand-col">

          <Link
            to="/"
            className="footer-brand"
          >

            <img
              src="/Webmoklogo.png"
              alt="WebMok AI Tools Logo"
              className="footer-logo"
            />

          </Link>


          <p className="footer-description">
            Ideas deserve to move. Create expressive,
            cinematic videos with a studio built for
            your imagination.
          </p>


          {/* SOCIAL LINKS */}

          <div className="social-links">

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <Instagram size={21} />
            </a>

            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
            >
              <Youtube size={21} />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={21} />
            </a>

          </div>

        </div>


        {/* EXPLORE COLUMN */}

        <div className="footer-column">

          <h4>Explore</h4>

          <Link to="/digital-marketing">Digital Marketing</Link>

          <Link to="/web-development">Web Development</Link>

          <Link to="/graphic-designing">Graphic Designing</Link>

          <Link to="/ai-tools">AI Tools</Link>

          <Link to="/contact">Contact Us</Link>

        </div>


        {/* AI TOOLS COLUMN */}

        <div className="footer-column">

          <h4>AI Tools</h4>

          <Link to="/features">Text to Video</Link>

          <Link to="/features">Image to Video</Link>

          <Link to="/features">Video Generator</Link>

          <Link to="/features">Image Generator</Link>

          <Link to="/features">Creative Studio</Link>

        </div>


        {/* NEWSLETTER COLUMN */}

        <div className="footer-newsletter">

          <div className="newsletter-heading">

            <span className="newsletter-icon">
              <Send size={19} />
            </span>

            <h4>
              Stay in the creative loop
            </h4>

          </div>


          <p>
            Get product updates, new features and
            creative inspiration delivered to your inbox.
          </p>


          <form
            className="footer-newsletter-form"
            onSubmit={handleSubscribe}
          >

            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setSubscribed(false);
              }}
              required
            />

            <button
              type="submit"
              aria-label="Subscribe"
            >
              <ArrowUpRight size={21} />
            </button>

          </form>


          {subscribed && (

            <div className="newsletter-success">

              <CheckCircle2 size={17} />

              <span>
                Thanks for subscribing!
              </span>

            </div>

          )}

          <span className="newsletter-note">
            No spam. Just creative inspiration.
          </span>

        </div>

      </div>


      {/* =================================
          FOOTER DIVIDER
      ================================== */}

      <div className="footer-divider"></div>


      {/* =================================
          FOOTER BOTTOM
      ================================== */}

      <div className="footer-bottom">

        <span className="footer-copyright">
          © 2026 WebMok AI Tools. All rights reserved.
        </span>


        <div className="footer-legal-links">

          <Link to="/privacy">
            Privacy Policy
          </Link>

          <Link to="/terms">
            Terms & Conditions
          </Link>

          <Link to="/cookies">
            Cookies
          </Link>

        </div>


        <Link
          to="/"
          className="back-to-top"
          onClick={() => {
            window.scrollTo({
              top: 0,
              behavior: "smooth"
            });
          }}
        >
          Back to top

          <ArrowUpRight size={16} />

        </Link>

      </div>

    </footer>

  );

}
