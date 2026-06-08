// import { useEffect, useRef } from 'react';
import './profile.css';
import profileImage from '../assets/profile_images/profile.jpg';
import InfoCard from './infoCard';

function Profile({ active, content, message, onClose }) {
  const title = active === 'contacts' ? 'Contacts' : active === 'education' ? 'Education' : active === 'experience' ? 'Experience' : 'Projects';
  // console.log("Bubble message:", message);
  

  return (
    <div className={`profile ${active ? 'has-box' : ''}`}>
      <div className={`profile-shell ${active ? 'has-box' : ''}`}>
        <div className="profile-column profile-column-photo">
          <div className="profile-container">
            <div className="profile-photo">
              <img src={profileImage} alt="Profile Photo"></img>
            </div>
             <div className="message-container">
            <div className="whatsapp-bubble">{message}</div>
          </div>

          </div>
        </div>

        <div className="profile-column profile-column-content">
          <InfoCard
            // ref={contentRef}
            title={title}
            className={`profile-text-box-single ${active ? 'open' : 'closed'}`}
            onClose={onClose}
          >
            {content}
          </InfoCard>
        </div>
      </div>
    </div>
  );
}

export default Profile;