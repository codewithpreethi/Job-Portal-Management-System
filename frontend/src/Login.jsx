import { useState } from "react";
import { Link } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import loginGirl from "./assets/images/login-girl.png";
import axios from "axios";
function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const[emailError,setEmailError]=useState("");
const[passwordError,setPasswordError]=useState("");
const handleLogin=async()=>{
   setEmailError("");
   setPasswordError("");
   let isValid=true;
   if(email.trim()===""){
    setEmailError("Email is required");
    isValid=false;
   }
     else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setEmailError("Please enter a valid email address");
        isValid = false;
    }
   if(password===""){
    setPasswordError("Password is required");
    isValid=false;
   }
   else if(password.length<8){
    setPasswordError("Password must be at least 8 characters long");
    isValid=false;
   }
   if(!isValid){
    return;
   }
   try{
    const response=await axios.post(
       "http://localhost:8080/api/users/login",
       {email,password}
    );
    alert("Login Successful");
    console.log(response.data);
   }
    catch(error){
   console.log("Login Validation Successful");
     if (error.response?.status === 401) {
        alert("Invalid email or password");
    } else {
        alert("Login failed. Please try again.");
    }
    }
};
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
       {emailError && <p className="error-message">{emailError}</p>}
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
        {passwordError && <p className="error-message">{passwordError}</p>}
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