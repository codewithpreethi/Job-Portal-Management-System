package com.preethi.jobportal.controller;

import com.preethi.jobportal.dto.JobRequest;
import com.preethi.jobportal.dto.JobResponse;
import com.preethi.jobportal.entity.Job;
import com.preethi.jobportal.service.JobService;
import org.springframework.web.bind.annotation.*;
import com.preethi.jobportal.entity.User;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins="http://localhost:5173")
@RequestMapping("/api/jobs")
public class JobController {
    private final JobService jobService;

    public JobController(JobService jobService){
        this.jobService=jobService;
    }

    //add
    @PostMapping
    public JobResponse addJob(@RequestBody JobRequest request){
        return jobService.addJob(request);
    }

    //getall

    @GetMapping
    public List<JobResponse> getAllJobs(){
        return jobService.getAllJobs();
    }
    //get by id
    @GetMapping("/{id}")
    public Job getJobById(@PathVariable int id){
        return jobService.getJobId(id);
    }

    @DeleteMapping("/{id}")
        public void deleteJob(@PathVariable int id){
        jobService.deleteJob(id);
    }
}



