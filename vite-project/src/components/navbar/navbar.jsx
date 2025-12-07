import React, { useEffect, useState } from "react";
import "./navbar.css";
import { assets } from "../../assets/assets/assets";
import { Link } from "react-scroll";

const Navbar = () => {
  const [sticky, setSticky] = useState(false);
  useEffect(() => {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 700) {
        setSticky(true);
      } else {
        setSticky(false);
      }
    });
  }, []);
  const [hide, setHide] = useState(false)
  const Toggle = () => {
    if (hide) {
      setHide(false)
    } else {
      setHide(true)
    }
  }
  return (
    <nav className={`container ${sticky ? "sticky" : ""}`}>
      <img src={assets.logo} alt="logo" className="logo" />
      <ul className={hide?"":"hide-menu"} >
        <li>
          <Link to="hero" smooth={true} offset={0} duration={500}>
            Home
          </Link>
        </li>
        <li>
          <Link to="program" smooth={true} offset={-260} duration={500}>
            Program
          </Link>
        </li>
        <li>
          <Link to="about" smooth={true} offset={-150} duration={500}>
            About Us
          </Link>
        </li>
        <li>
          <Link to="campus" smooth={true} offset={-260} duration={500}>
            Campus
          </Link>
        </li>
        <li>
          <Link to="testimonials" smooth={true} offset={-260} duration={500}>
            Testimonials
          </Link>
        </li>
        <li>
          <Link
            to="contact"
            smooth={true}
            offset={-260}
            duration={500}
            className="btn"
          >
            Contact us
          </Link>
        </li>
      </ul>
      <img onClick={Toggle} src={assets.menu_icon} alt="menu" className="menu" />
    </nav>
  );
};

export default Navbar;
