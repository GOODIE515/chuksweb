import React from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { GrFacebookOption } from "react-icons/gr";
// import { Link } from "react-router-dom";

const Account = ({ onSwitch }) => {
  return (
    // const [isSignIn, setIsSignIn] = useState(false);
    <section id="account">

      <div className="accountContainer">

        {/* LEFT SIDE */}
        <div className="accountLeft">
          <div className="overlay">
            <h1>Chuks Kitchen</h1>
            <p>
              Your journey to delicious, authentic Nigerian meals starts here. Sign up or log in to order your favorites today!
            </p>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="accountRight">
          <div className="formBox">

            <h2 className="logo">Chuks Kitchen</h2>
            <h3>Create Your Account</h3>

            <label>Email</label>
            <input type="email" placeholder="name@gmail.com" />

            <label>Phone number</label>
            <input type="text" placeholder="8123340690" />

            <label>Password</label>
            <div className="passwordField">
              <input type="password" placeholder="QWE123#" />
              <FaEyeSlash className="eye" />
            </div>

            <label>Confirm password</label>
            <div className="passwordField">
              <input type="password" placeholder="QWE123#" />
              <FaEye className="eye" />
            </div>

            <div className="terms">
              <input type="checkbox" defaultChecked />
              <span>
                I agree to the Terms & Conditions and Privacy Policy
              </span>
            </div>

            <button className="continueBtn">Continue</button>

            <p className="or">Or continue with</p>

            <button className="googleBtn">
              <FcGoogle /> Continue with Google
            </button>

            <button className="appleBtn">
              <span className="facebook"><GrFacebookOption /></span> Continue with Apple
            </button>

            <p className="signin">
              Already have an account? <span onClick={onSwitch} style={{ cursor: "pointer", color: "red" }}>
                Sign In
              </span>
            </p>

          </div>
        </div>
      </div>
    </section>

  );
};

export default Account;