import LeftCornerButton from './components/leftButton'
import RightCornerButton from './components/rightButton'
import Profile from './components/profile'
import './App.css'
import { useState } from 'react'
import phoneLogo from './assets/logo/phone.png'
import mailLogo from './assets/logo/mail.png'
import locationLogo from './assets/logo/location.png'
import linkedinLogo from './assets/logo/linkedin.png'
import githubLogo from './assets/logo/github.png'
import leetcodeLogo from './assets/logo/leetcode.png'

const CONTENT = {
  contacts: (
    <div className="contact-box">
      <div className="contact-item">
        <img className="contact-logo" src={phoneLogo} alt="Phone" />
        <span>9941796850</span>
      </div>
      <div className="contact-item">
        <img className="contact-logo" src={mailLogo} alt="Email" />
        <a href="mailto:rishipanneerselvam@gmail.com">rishipanneerselvam@gmail.com</a>
      </div>
      <div className="contact-item">
        <img className="contact-logo" src={locationLogo} alt="Location" />
        <span>Chennai</span>
      </div>
      <div className="contact-item">
        <img className="contact-logo" src={linkedinLogo} alt="LinkedIn" />
        <a href="https://www.linkedin.com/in/rishi-panneerselvam/" target="_blank" rel="noreferrer">Rishi Panneerselvam</a>
      </div>
      <div className="contact-item">
        <img className="contact-logo" src={githubLogo} alt="GitHub" />
        <a href="https://github.com/Rishi2553" target="_blank" rel="noreferrer">Rishi2553</a>
      </div>
      <div className="contact-item">
        <img className="contact-logo" src={leetcodeLogo} alt="LeetCode" />
        <a href="https://leetcode.com/u/Rishi2553/" target="_blank" rel="noreferrer">Rishi2553</a>
      </div>
    </div>
  ),
  education: (
    <div className="education-box">
      <div className="education-item">
        <span className="education-year">2023 - 2026</span>
        <span className="education-institution">SRM EASWARI ENGINEERING COLLEGE</span>
        <span className="education-details">Bachelor of Engineering in Computer Science and Engineering</span>
        <span className="education-cgpa">CGPA: 7.0 / 10</span>
      </div>
      <div className="education-item">
        <span className="education-year">2019 - 2022</span>
        <span className="education-institution">SAIRAM POLYTECHNIC COLLEGE</span>
        <span className="education-details">Diploma in Mechanical Engineering</span>
        <span className="education-percentage">Percentage: 89%</span>
      </div>
    </div>
  ),
  experience: (
    <div className="experience-box">
      <div className="experience-item">
        <span className="experience-company">PercyBen OPC Private Limited</span>
        <span className="experience-duration">DECEMBER 2025 - FEBRUARY 2026</span>
        <span className="experience-role">Software Intern</span>
      </div>
      <div className="experience-item">
        <span className="experience-company">Shriram Matriculation School</span>
        <span className="experience-duration">JANUARY 2025 - AUGUST 2025</span>
        <span className="experience-role">Python Instructor</span>
      </div>
      <div className="experience-item">
        <span className="experience-company">Sanmar Engineering Private Limited</span>
        <span className="experience-duration">JULY 2022 - JULY 2023</span>
        <span className="experience-role">Junior Engineer Trainee</span>
      </div>
    </div>
  ),
  projects: (
    <div className="projects-box">
      <div className="project-item">
        <a className="project-tittle" href="https://github.com/orgs/Bus-Plus/repositories" target="_blank" rel="noreferrer">BusTrackPlus</a>
        <div className="project-tech-stack"><strong>Tech Stack:</strong> Flutter, Dart, Firebase Firestore, Java, Spring Boot, Microservices Architecture, MySQL.</div>
        <div className="project-overview"><strong>Overview:</strong> Built a scalable bus management system using Flutter and Firebase.</div>
      </div>
    </div>
  )
}
const MESSAGE_DATA = {
  contacts: 'Here are my contact details. Feel free to reach out for collaboration or opportunities.',
  projects: 'Here are some of my projects. For more, please visit my GitHub profile in the Contacts section.',
  education: 'Here is an overview of my educational background and qualifications.',
  experience: 'Here is a summary of my professional work experience.'
};

function App() {
  const [active, setActive] = useState(null);
  const [lastActive, setLastActive] = useState(null);

  const handleSelect = (id) => {
    setActive(id);
    setLastActive(id);
  };
  

  return (
    <div className="page-grid">
      <div className="page-column left-column">
        <LeftCornerButton onSelect={handleSelect} />
      </div>

      <div className="page-column center-column">
        <Profile 
          active={active} 
          content={active ? CONTENT[lastActive] : null} 
          message={active ? MESSAGE_DATA[lastActive] : "Hi, I'm Rishi"}
          onClose={() => setActive(null)} />
      </div>

      <div className="page-column right-column">
        <RightCornerButton onSelect={handleSelect} />
      </div>
    </div>
  )
}

export default App
