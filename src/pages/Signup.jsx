import { Link } from "react-router-dom";
import "../styles/Signup.css";

function Signup() {
  return (
    <div className="signup-container">
      <div className="mobile-screen">
        <div className="signup-content">

          <h1>Create your PopX account</h1>

          <div className="input-group">
            <label>Full Name*</label>
            <input type="text" placeholder="Marry Doe" />
          </div>

          <div className="input-group">
            <label>Phone number*</label>
            <input type="text" placeholder="Marry Doe" />
          </div>

          <div className="input-group">
            <label>Email address*</label>
            <input type="email" placeholder="Marry Doe" />
          </div>

          <div className="input-group">
            <label>Password*</label>
            <input type="password" placeholder="Marry Doe" />
          </div>

          <div className="input-group">
            <label>Company name</label>
            <input type="text" placeholder="Marry Doe" />
          </div>

          <div className="agency">
            <p>Are you an Agency?*</p>

            <label>
              <input type="radio" name="agency" defaultChecked />
              Yes
            </label>

            <label>
              <input type="radio" name="agency" />
              No
            </label>
          </div>

          <Link to="/profile">
            <button className="create-account">
              Create Account
            </button>
          </Link>

        </div>
      </div>
    </div>
  );
}

export default Signup;