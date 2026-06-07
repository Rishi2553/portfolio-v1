
import './profile.css';
import profileImage from '../assets/profile_images/profile.jpg';
import InfoCard from './infoCard';

function Profile({ active, content, onClose }) {
  const title = active === 'contacts' ? 'Contacts' : active === 'education' ? 'Education' : active === 'experience' ? 'Experience' : 'Projects';

  return (
    <div className={`profile ${active ? 'has-box' : ''}`}>
      {!active ? (
        <div className="profile-photo-only">
          <div className="profile-container">
            <div className="profile-photo">
              <img src={profileImage} alt="Profile Photo"></img>
            </div>
          </div>
        </div>
      ) : (
        <div className="profile-shell profile-shell-open">
          <div className="profile-column profile-column-photo">
            <div className="profile-container">
              <div className="profile-photo">
                <img src={profileImage} alt="Profile Photo"></img>
              </div>
            </div>
          </div>

          <div className="profile-column profile-column-content">
            <InfoCard
              title={title}
              className="profile-text-box-single open"
              onClose={onClose}
            >
              {content}
            </InfoCard>
          </div>
        </div>
      )}
    </div>
  );
}

export default Profile;