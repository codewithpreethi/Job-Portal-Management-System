import { useState } from "react";
import axios from "axios";
import "./Jobs.css";
import jobsBanner from "./assets/images/jobs-banner.png";
function Jobs(){
    const [keyword, setKeyword] = useState("");
const [location, setLocation] = useState("");
const [jobs, setJobs] = useState([]);
const [loading, setLoading] = useState(false);
const [searched, setSearched] = useState(false);
const[jobType,setJobType]=useState("All");
const filteredJobs = jobs.filter((job) => {
    const isOpen = !job.title.toLowerCase().includes("position closed");

    const matchesType =
        jobType === "All" ||
        job.type?.toLowerCase().includes(jobType.toLowerCase());

    return isOpen && matchesType;
});
const searchJobs=async()=>{
    try{
        setLoading(true);
        const response=await axios.get(
            "http://localhost:8080/api/external-jobs/search",
            {
                params:{
                    keyword:keyword,
                    location:location
                }
            }
        );
        setJobs(response.data.jobs || []);
        console.log(
    response.data.jobs.map((job) => ({
        title: job.title,
        type: job.type
    }))
);
        setSearched(true);
    }
    catch(error){
        console.log("Error fetching jobs:",error);
         alert("Unable to fetch jobs. Please try again.");

    }
    finally{
        setLoading(false);
    }
}
return(
    <div className="jobs-page">
<div className="job-search">
    
    <input
    type="text"
    placeholder="Search job title..."
    value={keyword}
    onChange={(e)=>setKeyword(e.target.value)}
    />
    <input
        type="text"
        placeholder="Enter location..."
        value={location}
        onChange={(e) => setLocation(e.target.value)}
    />
    <select 
    value={jobType}
    onChange={(e)=>setJobType(e.target.value)}
    >
        <option value="All">All Job Types</option>
    <option value="Full-time">Full-time</option>
    <option value="Part-time">Part-time</option>
    <option value="Contract">Contract</option>
    <option value="Internship">Internship</option>

    </select>

    <button onClick={searchJobs}>
        Search Jobs
    </button>
</div>
{searched && (
    <div className="job-list">
    {
        searched && !loading &&(
            <p className="job-content">
             {filteredJobs.length} jobs found
            </p>
        )
    }
    {loading && <p>Loading jobs...</p>}
    {searched && !loading && filteredJobs.length===0 && (
        <p>No jobs found. Search for another job.</p>
    )}
  {filteredJobs.map((job) => (
    <div className="job-card" key={job.id}>
        <h2>{job.title}</h2>

            <p>{job.company}</p>

            <p>{job.location}</p>

           <p>
    Updated: {job.updated
        ? new Date(job.updated).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        })
        : "Date not available"}
</p>

            <p>{job.salary || "Salary not disclosed"}</p>

           <p>{job.snippet?.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ")}</p>
            <a
            href={job.link}
            target="_blank"
            rel="noreferrer"
            >View Details</a>
    </div>
   ))}
</div>
)}
{!searched && (
    <div className="jobs-welcome">
        <img src={jobsBanner} alt="Job opportunities banner" />
    </div>
)}
</div>
);
}
export default Jobs;