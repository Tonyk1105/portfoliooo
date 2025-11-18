import './Projects.css'
import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { faCalendarAlt, faCode, faCircleInfo } from '@fortawesome/free-solid-svg-icons';
import {motion} from "framer-motion";

const projectSecVar = {
  hidden : {opacity:0},
  visible: {
      opacity:1,
      transition :{
          staggerChildren : 0.5,
          delay :0.2
      }
  },
}

const h2variant ={
  hidden:{opacity:0,
          y:75
  },
  visible:{opacity:1,
      y:0,
      ease:"easeOut",
  }
} 

function Projects() {
  return (
    <div className="projects">
      <motion.h2 className='intro' initial="hidden" animate="visible" variants={h2variant}>Projects I have worked on.</motion.h2>
      <motion.section initial="hidden" animate="visible" variants={projectSecVar}>
        
      

        {/* Gym Management System */}
        <motion.div className="project" variants={h2variant}>
          <a href="#" target="_blank" rel="noopener noreferrer">
            <h2 style={{ color: '#1e90ff' }}>Gym Management System</h2>
          </a>
          <p><FontAwesomeIcon icon={faCircleInfo} className="icon" />
           Developed a desktop application for gym management using Java Swing and JDBC.
          
          </p>
          <p><FontAwesomeIcon icon={faCode} className="icon" />
            Java(Swing),MySQL
          </p>
          <p><FontAwesomeIcon icon={faCalendarAlt} className="icon" />
            2025
          </p>
          <p>
            <FontAwesomeIcon icon={faGithub} className="icon" />
            <a href="https://github.com/Tonyk1105/Gym-Management-System-" target="_blank" rel="noopener noreferrer"> Git Repository</a>
          </p>
        </motion.div>

        {/* web-based Weather App*/}
        <motion.div className="project" variants={h2variant}>
          <a href="#" target="_blank" rel="noopener noreferrer">
            <h2 style={{ color: '#1e90ff' }}>Web-based Weather App</h2>
          </a>
          <p><FontAwesomeIcon icon={faCircleInfo} className="icon" />
             Integrated the OpenWeatherMap API to fetch real-time weather data
            by city, displaying temperature, humidity,wind speed, and weather
            conditions
          </p>
          <p><FontAwesomeIcon icon={faCode} className="icon" />
            HTML, CSS, and JavaScript.
          </p>
          <p><FontAwesomeIcon icon={faCalendarAlt} className="icon" />
            2025
          </p>
          <p>
            <FontAwesomeIcon icon={faGithub} className="icon" />
            <a href="https://github.com/Tonyk1105" target="_blank" rel="noopener noreferrer"> Git Repository</a>
          </p>
        </motion.div>

        {/* Indian Stock Market Average Calculator */}
        <motion.div className="project" variants={h2variant}>
          <a href="#" target="_blank" rel="noopener noreferrer">
            <h2 style={{ color: '#1e90ff' }}>Indian Stock Market Average Calculator</h2>
          </a>
          <p><FontAwesomeIcon icon={faCircleInfo} className="icon" />
            A stock market utility tool to calculate the average buying price of multiple stock entries.  
            Helps investors quickly track and manage average costs for better decision-making.
          </p>
          <p><FontAwesomeIcon icon={faCode} className="icon" />
            React, JavaScript
          </p>
          <p><FontAwesomeIcon icon={faCalendarAlt} className="icon" />
            2025
          </p>
          <p>
            <FontAwesomeIcon icon={faGithub} className="icon" />
            <a href="hhttps://github.com/Tonyk1105" target="_blank" rel="noopener noreferrer"> Git Repository</a>
          </p>
        </motion.div>

      </motion.section>
    </div>
  );
}

export default Projects;
