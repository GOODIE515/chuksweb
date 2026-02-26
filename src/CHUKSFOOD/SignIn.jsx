import React from "react";
// import { Link } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { GrFacebookOption } from "react-icons/gr";

const SignIn = ({ onSwitch }) => {
  return (
    <div className="signin-container">

      {/* LEFT SIDE */}
      <div className="signin-left">
        <div className="overlay">
          <h1>Chuks Kitchen</h1>
          <p>
            Your journey to delicious, authentic Nigerian meals starts here. Sign up or log in to order your favorites today!
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="signin-right">
        <div className="form-box">
          <h3 className="brand">Chuks Kitchen</h3>
          <h2>Login your Account</h2>

          <label>Email or phone number</label>
          <input type="text" placeholder="name@gmail.com" />

          <label>Password</label>
          <input type="password" placeholder="••••••••" />

          <a href="#" className="forgot">Forgot Password?</a>

          <button className="continue">Continue</button>

          <p className="divider">Or continue with</p>

          <button className="google"> <span><FcGoogle /> </span>     Continue with Google</button>


          <button className="apple"> <span className="facebook"><GrFacebookOption /></span>      Continue with Apple</button>

          <p className="signup">
            Don’t have an account?<span onClick={onSwitch} style={{ cursor: "pointer", color: "red" }}>
              Create Account
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignIn;