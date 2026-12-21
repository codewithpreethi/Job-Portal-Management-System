package com.preethi.jobportal.service;

import com.preethi.jobportal.entity.Job;
import com.preethi.jobportal.repository.JobRepository;
import org.springframework.stereotype.Service;
import com.preethi.jobportal.dto.JobRequest;
import com.preethi.jobportal.dto.JobResponse;
import java.util.List;
@Service
public class JobService {
    private final JobRepository jobRepository;

    public JobService(JobRepository jobRepository){
        this.jobRepository=jobRepository;
    }

   public JobResponse addJob(JobRequest request){
        Job job=new Job();
        job.setTitle(request.getTitle());
       job.setCompanyName(request.getCompanyName());
        job.setDescription(request.getDescription());
        job.setLocation(request.getLocation());
        job.setSalary(request.getSalary());
        job.setJobType(request.getJobType());

        Job savedJob=jobRepository.save(job);

        JobResponse response=new JobResponse();

        response.setId(savedJob.getId());
       response.setTitle(savedJob.getTitle());
       response.setCompanyName(savedJob.getCompanyName());
       response.setDescription(savedJob.getDescription());
       response.setLocation(savedJob.getLocation());
       response.setSalary(savedJob.getSalary());
       response.setJobType(savedJob.getJobType());

       return response;
   }


    public Job getJobId(int id){
        return jobRepository.findById(id).orElse(null);
    }
    public void deleteJob(int id){
        jobRepository.deleteById(id);
    }
    public List<JobResponse> getAllJobs() {
        return jobRepository.findAll().stream().map(job -> {
            JobResponse response = new JobResponse();

            response.setId(job.getId());
            response.setTitle(job.getTitle());
            response.setCompanyName(job.getCompanyName());
            response.setDescription(job.getDescription());
            response.setLocation(job.getLocation());
            response.setSalary(job.getSalary());
            response.setJobType(job.getJobType());

            return response;
        }).toList();
    }
}
