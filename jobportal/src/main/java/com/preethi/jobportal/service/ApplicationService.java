package com.preethi.jobportal.service;

import com.preethi.jobportal.entity.Application;
import com.preethi.jobportal.repository.ApplicationRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ApplicationService {

    private final ApplicationRepository applicationRepository;

    public ApplicationService(ApplicationRepository applicationRepository) {
        this.applicationRepository = applicationRepository;
    }

    // Add application
    public Application addApplication(Application application) {
        return applicationRepository.save(application);
    }

    // Get all applications
    public List<Application> getAllApplications() {
        return applicationRepository.findAll();
    }

    // Get application by ID
    public Application getApplicationById(int id) {
        return applicationRepository.findById(id).orElse(null);
    }

    // Delete application
    public void deleteApplicationById(int id) {
        applicationRepository.deleteById(id);
    }
}