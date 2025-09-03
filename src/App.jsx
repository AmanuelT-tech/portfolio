import React from "react";
import Amu from "./components/picture/Amu.jpg";
import "./App.css"; // import the CSS file

function Button() {
  function handleClick() {
    prompt("You clicked the button!");
  }
  return (
    <button className="my-button" onClick={handleClick}>
      Click Me
    </button>
  );
}

export default function Buttons() {
  return (
    <div className="portfolio-container">
      <img src={Amu} alt="Amanuel" className="profile-img" />
      <h1>Amanuel Tesfamichael</h1>
      <h2>Computer Science Student | Web Developer</h2>

      <p>
        I am a 5th year Computer Science student passionate about web
        development, problem-solving, and building user-friendly applications.
      </p>

      <h3>Skills</h3>
      <ul className="skills-list">
        <li>JavaScript / React</li>
        <li>Python</li>
        <li>Problem Solving</li>
        <li>Database</li>
      </ul>

      <p>
        Email:{" "}
        <a href="mailto:amanueltesfay0305@gmail.com" className="email">
          amanueltesfay0305@gmail.com
        </a>
      </p>
      <p>
        LinkedIn:{" "}
        <a
          href="https://www.linkedin.com/in/amanuel-tesfamichael-83874a346"
          target="_blank"
          rel="noreferrer"
          className="linkedin"
        >
          My LinkedIn
        </a>
      </p>

      <Button />
    </div>
  );
}
