import React from "react";
import { NavLink } from "react-router-dom";

import logo from "../../../Assets/Images/logo.png";
import "./about.css";

const About = () => {
  return (
    <section className="about_sect">
      <header className="login_header about_login_header">
        <nav>
          <img src={logo} alt="logo" className="logo about_header_logo" />
          <ul>
            <li>
              <NavLink to="/" className="link">
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/main" className="link">
                Main
              </NavLink>
            </li>
          </ul>
        </nav>
      </header>
      <div className="about_main_sect">
        <div className="about_main_image">
          <img src={logo} alt="logo" className="about_logo" />
        </div>
        <div className="about_main_content">
          <p>
           Life is a journey filled with countless voices, ideas, and dreams waiting
            to be shared. Stories are everywhere—woven into our thoughts, experiences,
            and imaginations.At NorieVerse, we believe that everyone has a story worth telling.
            Within these pages, you will discover tales from others and, if you feel inspired, 
            you can create and share your own. Use this platform to write. 
            This space is yours to write freely—let your creativity flow, whether through 
            fiction, experiences, or pure imagination.You may even connect with readers who
            resonate with your words just as deeply as you enjoy writing them.
            Express yourself. Explore new worlds. Share your story in NorieVerse…
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
