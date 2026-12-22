import { useState } from "react";
import { Link } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import loginGirl from "./assets/images/login-girl.png";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const handleLogin=()=>{
    if(email===""||password===""){
        alert("Please enter email and password");
        return;
    }
    console.log("Email:",email);
    console.log("Password:",password);
    alert("Login validation sucessful!");
}
  return (
    <div className="login-container">

      {/* LEFT CONTENT */}
      <div className="login-left">

        <span className="welcome-tag">
          🚀 Your Career Starts Here
        </span>

        <h1>
          Welcome Back to <br />
          <span>JobPortal</span>
        </h1>

        <p className="welcome-description">
          Discover exciting career opportunities,
          connect with companies and take the next
          step in your professional journey.
        </p>

        <div className="login-benefits">
          <p>✓ &nbsp; Find your dream job</p>
          <p>✓ &nbsp; Connect with top companies</p>
          <p>✓ &nbsp; Track your applications</p>
          <p>✓ &nbsp; Build your career</p>
        </div>

      </div>

      {/* CENTER IMAGE */}
      <div className="login-image">
        <img
          src={loginGirl}
          alt="Girl working on laptop"
        />
      </div>

      {/* RIGHT LOGIN CARD */}
      <div className="login-card">

        <h1>Welcome Back!</h1>

        <p className="login-subtitle">
          Login to your JobPortal account
        </p>

        <label>Email Address</label>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <label>Password</label>

        <div className="password-field">

          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <span onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>

        </div>

        <div className="forgot-password">
          <Link to="/forgot-password">
            Forgot Password?
          </Link>
        </div>

        <button type="submit" onClick={handleLogin}>
          Login
        </button>

        <div className="register-text">
          Don't have an account?
          <Link to="/register"> Register</Link>
        </div>

      </div>

    </div>
  );
}

export default Login;