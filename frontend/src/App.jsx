import './App.css';
import PostJob from './PostJob';
import heroImg from './assets/images/hero-girl.png';
import { Routes, Route, Link } from 'react-router-dom';
import axios from 'axios';
import {useEffect, useState} from 'react';
import Login from './Login';
import Register from './Register';
import ForgotPassword from './ForgotPassword';
import Jobs from './Jobs';
import{
  FaCode,
  FaChartBar,
  FaCloud,
  FaPalette,
  FaBriefcase,
  FaUsers
}from 'react-icons/fa';
function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/post-job" element={<PostJob />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/jobs" element={<Jobs />} />
      </Routes>
    </>
  );
}
function Navbar() {
  return (
    <nav className="navbar">

      <h2>💼 JobPortal</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/jobs">Jobs</Link>
        <Link to="/companies">Companies</Link>
        <Link to="/about">About</Link>
      </div>

      <div className="nav-buttons">
        <Link to="/post-job" className="post-job-btn">
          Post a Job
        </Link>

        <Link to="/login" className="login-btn">
          Login
        </Link>

       <Link to="/register" className="register-btn">
  Register
</Link>
      </div>

    </nav>
  );
}
function Home(){
 
  const[jobs,setJobs]=useState([]);
  const sampleJobs = [
  {
    id: 101,
    title: "Java Developer",
    companyName: "TCS",
    description: "Looking for a Java Developer.",
    location: "Chennai",
    jobType: "Full Time",
    salary: 50000
  },
  {
    id: 102,
    title: "React Developer",
    companyName: "Infosys",
    description: "Looking for a React Developer.",
    location: "Bangalore",
    jobType: "Full Time",
    salary: 45000
  },
  {
    id: 103,
    title: "Software Engineer",
    companyName: "Accenture",
    description: "Looking for a Software Engineer.",
    location: "Hyderabad",
    jobType: "Full Time",
    salary: 60000
  }
];
  useEffect(()=>{
   axios.get("http://localhost:8080/api/jobs")
    .then(response=>{
      setJobs(response.data);
    })
    .catch(error=>{
      console.log("Error fetching jobs:",error);
    });
  },[]);
  return(
  <>
     {/* Hero Section */}
     <section className="hero">
     <div className="hero-content">
      <h1>Find Your <br />
      <span>Dream Job</span></h1>
      <p>
            Discover top job opportunities, connect with
            leading companies, and build your career.
          </p>

          <div className="search-box">
            <input type="text" placeholder="Job title, skills or company" />
            <input type="text" placeholder="Location" />
            <button>Search</button>
           </div>

            <div className="popular">
              <b>Popular:</b>
              <span>Java</span>
              <span>React</span>
            <span>Python</span>
            <span>Full Stack</span>
            <span>Internship</span>
            </div>
          
     </div>
     <div className="hero-image">
    <img src={heroImg} alt="Woman searching for jobs" />
</div>
     </section>
     <section className="categories">

      <div className="section-heading">
  <h2>Popular Job Categories</h2>
  <Link to="/jobs" className="view-all">
    View All →
  </Link>
</div>
      
        <div className="category-container">
         
         <div className="category-card">
           <FaCode className="category-icon"/>
           <h3>Software Engineer</h3>
           <p>120+ jobs</p>
         </div>
           
           <div className="category-card">
      <FaChartBar className="category-icon" />
      <h3>Data Science</h3>
      <p>60+ Jobs</p>
    </div>

    <div className="category-card">
      <FaCloud className="category-icon" />
      <h3>Cloud & DevOps</h3>
      <p>40+ Jobs</p>
    </div>

    <div className="category-card">
      <FaPalette className="category-icon" />
      <h3>UI/UX Design</h3>
      <p>35+ Jobs</p>
    </div>

    <div className="category-card">
      <FaBriefcase className="category-icon" />
      <h3>Product Management</h3>
      <p>25+ Jobs</p>
    </div>

    <div className="category-card">
      <FaUsers className="category-icon" />
      <h3>Others</h3>
      <p>50+ Jobs</p>
    </div>
        </div>

     </section>

     <section className="featured-jobs">
       
        <div className="section-heading">
    <h2>Featured Jobs</h2>
    <Link to="/jobs">View All Jobs →</Link>
  </div> 

  <div className="jobs-container">
   {
    (jobs.length > 0 ? jobs : sampleJobs).map(job=>(
     <div className="job-card" key={job.id}>
      <h3>{job.title}</h3>
      <p>{job.description}</p>
      <div className="job-details">
          <span>{job.location}</span>
          <span>{job.jobType}</span>
          <span>₹{job.salary}</span>
        </div>

        <button>Apply Now</button>
      </div>

    ))
   }    

  </div>
     </section>
  </>

  )
}
export default App;