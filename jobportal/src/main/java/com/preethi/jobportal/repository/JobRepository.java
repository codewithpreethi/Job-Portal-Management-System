package com.preethi.jobportal.repository;
import com.preethi.jobportal.entity.Job;
import org.springframework.data.jpa.repository.JpaRepository;
public interface JobRepository extends JpaRepository<Job,Integer>{

}
