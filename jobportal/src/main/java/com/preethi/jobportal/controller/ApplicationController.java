package com.preethi.jobportal.controller;

import com.preethi.jobportal.entity.Application;
import com.preethi.jobportal.service.ApplicationService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@RestController
@RequestMapping("/api/applications")
public class ApplicationController {
    private final ApplicationService applicationService;
    public ApplicationController(ApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    @PostMapping
    public Application addApplication(@RequestBody Application application){
        return applicationService.addApplication(application);
    }

    @GetMapping
    public List<Application> getAllApplication(){
        return applicationService.getAllApplications();
    }
    @GetMapping("/{id}")
    public Application getApplicationById(@PathVariable int id){
        return applicationService.getApplicationById(id);
    }
    @DeleteMapping("/{id}")
    public void deleteApplicationById(@PathVariable int id){
        applicationService.deleteApplicationById(id);
    }
}
