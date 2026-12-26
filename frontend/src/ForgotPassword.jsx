import { useState } from "react";
import { Link } from "react-router-dom";
import forgotGirl from "./assets/images/forgot-password-girl.png";
import axios from "axios";
function ForgotPassword() {
    const [email, setEmail] = useState("");

    const handleReset = async() => {
        if (email.trim() === "") {
            alert("Email is required");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            alert("Please enter a valid email");
            return;
        }

        try{
            const response=await axios.post("http://localhost:8080/api/users/forgot-password",
                 { email });
            alert("Reset token generated successfully!");
            console.log("Reset Token:",response.data);
        }catch(error){
            console.log("Error:",error);
            alert("Unable to process your request.");
        }
    };

    return (
        <div className="forgot-container">
            <div className="forgot-image">
                <img src={forgotGirl} alt="Forgot Password" />
            </div>

            <div className="forgot-form">
                <h1>Forgot Password?</h1>

                <p>Enter your registered email to reset your password.</p>

                <label>Email Address</label>

                <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <button onClick={handleReset}>Reset Password</button>

                <p className="back-login">
                    Back to <Link to="/login">Login</Link>
                </p>
            </div>
        </div>
    );
}

export default ForgotPassword;