import { useState } from "react";
import axios from "axios";
function PostJob(){
const[job,setJob]=useState({
    title:"",
    companyName:"",
    description: "",
    location: "",
    salary: "",
    jobType: ""
});
const handleChange = (e)=>{
    setJob({
        ...job,
        [e.target.name]:e.target.value
    });
};
const handleSubmit=(e)=>{
    e.preventDefault();
   axios.post("http://localhost:8080/api/jobs",job)
   .then(response=>{
    console.log("JOb saved:",response.data);
    alert("Job Postedd Sucessfully!");
   })
   .catch(error=>{
    console.log("Error:",error);
    alert("Failed to post job!");
   });
};
return(
<>
<div className="post-job-container">
    <div className="post-job-card">
        <h1>Post a Job</h1>
       <form onSubmit={handleSubmit}>
        <label>Job Title </label>
        <input 
        type="text"
        name="title"
        value={job.title}
        onChange={handleChange}
        placeholder="Enter job title" /> 
       <label>Company Name</label> 
       <input 
       type="text"
       name="companyName"
       value={job.companyName}
       onChange={handleChange}
       placeholder="Enter company name" />
       <label>Description</label>
            <textarea
                name="description"
                value={job.description}
                onChange={handleChange}
                placeholder="Enter job description"
            />

            <label>Location</label>
            <input
                type="text"
                name="location"
                value={job.location}
                onChange={handleChange}
                placeholder="Enter location"
            />

            <label>Salary</label>
            <input
                type="number"
                name="salary"
                value={job.salary}
                onChange={handleChange}
                placeholder="Enter salary"
            />
           <label>Job Type</label>
           <select 
           name="jobType"
           value={job.jobType}
           onChange={handleChange}
           > <option value="">Select job type</option>
                <option value="Full Time">Full Time</option>
                <option value="Part Time">Part Time</option>
                <option value="Internship">Internship</option>
                <option value="Contract">Contract</option>

           </select>
           <button type="submit">Post Job</button>

           </form>
              </div>
</div>
</>
);
}
export default PostJob;