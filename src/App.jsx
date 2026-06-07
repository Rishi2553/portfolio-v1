import LeftCornerButton from './components/leftButton'
import RightCornerButton from './components/rightButton'
import Profile from './components/profile'
import './App.css'
import { useState } from 'react'

const CONTENT = {
  contacts: (
    <div className="contact-box">
      <div className="contact-item"><span>Phone:</span><span>9941796850</span></div>
      <div className="contact-item"><span>Email:</span><a href="mailto:rishipanneerselvam@gmail.com">rishipanneerselvam@gmail.com</a></div>
      <div className="contact-item"><span>Location:</span><span>Chennai</span></div>
      <div className="contact-item"><span>LinkedIn:</span><a href="https://www.linkedin.com/in/rishi-panneerselvam/" target="_blank" rel="noreferrer">Rishi Panneerselvam</a></div>
      <div className="contact-item"><span>GitHub:</span><a href="https://github.com/Rishi2553" target="_blank" rel="noreferrer">Rishi2553</a></div>
      <div className="contact-item"><span>LeetCode:</span><a href="https://leetcode.com/u/Rishi2553/" target="_blank" rel="noreferrer">Rishi2553</a></div>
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
        <a href="https://github.com/orgs/Bus-Plus/repositories" target="_blank" rel="noreferrer">BusTrackPlus</a>
        <div className="project-tech-stack"><strong>Tech Stack:</strong> Flutter, Dart, Firebase Firestore, Java, Spring Boot, Microservices Architecture, MySQL.</div>
        <div className="project-overview"><strong>Overview:</strong> Built a scalable bus management system using Flutter and Firebase.</div>
      </div>
    </div>
  )
}

function App() {
  const [active, setActive] = useState(null)

  return (
    <div className="page-grid">
      <div className="page-column left-column">
        <LeftCornerButton onSelect={setActive} />
      </div>

      <div className="page-column center-column">
        <Profile active={active} content={active ? CONTENT[active] : null} onClose={() => setActive(null)} />
      </div>

      <div className="page-column right-column">
        <RightCornerButton onSelect={setActive} />
      </div>
    </div>
  )
}

export default App
