import "./About.css";
import developer from "../assets/developer.png";
import React from "react";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faReact,
  faNodeJs,
  faJs,
  faGitAlt,
  faGithub,
  faJava,
} from "@fortawesome/free-brands-svg-icons";
import { faDatabase, faLaptopCode } from "@fortawesome/free-solid-svg-icons";

const skills = [
  { name: "Java", icon: faJava },
  { name: "MySQL", icon: faDatabase },
  { name: "JavaScript", icon: faJs },
  { name: "React", icon: faReact },
  { name: "Node.js", icon: faNodeJs },
  { name: "Problem_Solving", icon: faLaptopCode },
  { name: "Git", icon: faGitAlt },
  { name: "GitHub", icon: faGithub },
];

const h2variant = {
  hidden: { opacity: 0, y: 75 },
  visible: { opacity: 1, y: 0, ease: "easeOut" }
};

const pvariant = {
  hidden: { opacity: 0, x: -100 },
  show: { opacity: 1, x: 0, ease: "easeOut" }
};

const imgvariant = {
  hidden: { opacity: 0, x: 100 },
  show: { opacity: 1, x: 0, ease: "easeOut" }
};

function About() {
  return (
    <div>
      <div className="About">
        <div>
          <motion.h2 initial="hidden" animate="visible" variants={h2variant}>
            Hey there! 🌸✨
          </motion.h2>
          <motion.p
            className="intro-para"
            variants={pvariant}
            initial="hidden"
            animate="show"
          >
            I am an aspiring full stack Java developer with a solid foundation
            in both backend and frontend technologies. I have hands-on 
            experience with Java, Spring Boot framework, MySQL, and frontend 
            web development including HTML, CSS, and JavaScript. I enjoy 
            building complete web applications end-to-end and solving coding
            challenges to sharpen my problem-solving skills. I am eager to 
            learn new frameworks, tools, and best practices every day to
            grow as a skilled and versatile developer.
            🚀💻🔥
          </motion.p>
        </div>
        <motion.div variants={imgvariant} initial="hidden" animate="show">
          <img src={developer} alt="developer-illustration" />
        </motion.div>
      </div>

      {/* ✅ Static 2-row skill grid */}
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <span key={index} className="skill-item">
            <FontAwesomeIcon icon={skill.icon} className="skill-icon" />{" "}
            {skill.name}
          </span>
        ))}
      </div>
    </div>
  );
}

export default About;
