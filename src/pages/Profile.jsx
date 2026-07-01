import "./../styles/Profile.css";
import hero from "../assets/Profile.png";
import { FaCamera } from "react-icons/fa";

function Profile() {
  return (
    <div className="profile-container">
      <div className="profile-card">

        <div className="profile-header">
          <h3>Account Settings</h3>
        </div>

        <div className="profile-info">

          <div className="profile-image-container">
            <img src={hero} alt="Profile" className="profile-image" />

            <div className="camera-icon">
              <FaCamera />
            </div>
          </div>

          <div className="profile-text">
            <h4>Marry Doe</h4>
            <p>MarryDoe@gmail.com</p>
          </div>

        </div>

        <div className="profile-description">
          <p>
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
            Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore
            Magna Aliquyam Erat, Sed Diam.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Profile;