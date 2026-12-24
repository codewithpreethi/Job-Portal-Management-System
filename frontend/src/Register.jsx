import { useState } from "react";
import axios from "axios";
import registerBoy from "./assets/images/register-boy.png";
import { Link } from "react-router-dom";

function Register() {
 const[name,setName]=useState("");
 const [email, setEmail] = useState("");
 const [phone, setPhone] = useState("");
 const [password, setPassword] = useState("");
 const [confirmPassword, setConfirmPassword] = useState("");
 const [role, setRole] = useState("");
 const handleRegister = async () => {
    if (!name || !email || !phone || !password || !confirmPassword || !role) {
        alert("Please fill all the fields");
        return;
    }  
    if (password.length < 8) {
    alert("Password must be at least 8 characters long");
    return;
}
    if (password !== confirmPassword) {
        alert("Passwords do not match");
        return;
    }
    try{
        const response=await axios.post(
            "http://localhost:8080/api/users/register",
            {name,email,phone,password,role}
        )
        alert("Registration successful!");
        console.log(response.data);
    } catch (error) {
    console.log("Full error:", error);
    console.log("Status:", error.response?.status);
    console.log("Backend message:", error.response?.data);

    alert("Registration failed. Check console.");
}
};
    return (
        <div className="register-container">

            <div className="register-image">
                <img src={registerBoy} alt="Registration illustration" />
            </div>

            <div className="register-form">

                <h1>Create Account</h1>

                <div className="register-field">
                    <label>Full Name</label>
                    <input type="text" placeholder="Enter your full name" value={name} onChange={(e) => setName(e.target.value)} />
                </div>

                <div className="register-field">
                    <label>Email Address</label>
                   <input
    type="email"
    placeholder="Enter your email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
/>
                </div>

                <div className="register-field">
                    <label>Phone Number</label>
                   <input
  type="tel"
  placeholder="Enter your phone number"
  value={phone}
  onChange={(e) => setPhone(e.target.value)}
/>
                </div>

                <div className="register-field">
                    <label>Password</label>
                    <input
  type="password"
  placeholder="Enter your password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
/>
                </div>

                <div className="register-field">
                    <label>Confirm Password</label>
                   <input
  type="password"
  placeholder="Confirm your password"
  value={confirmPassword}
  onChange={(e) => setConfirmPassword(e.target.value)}
/>
                </div>

                <div className="register-field">
                    <label>Register As</label>
                    <select value={role}
  onChange={(e) => setRole(e.target.value)}>
                        <option value="">Select your role</option>
                        <option value="JOB_SEEKER">Job Seeker</option>
                        <option value="RECRUITER">Recruiter</option>
                    </select>
                </div>

                <button type="submit" className="register-submit" onClick={handleRegister}>
                    Create Account
                </button>

                <p className="register-login">
                    Already have an account? <Link to="/login">Log in</Link>
                </p>

            </div>
        </div>
    );
}

export default Register;