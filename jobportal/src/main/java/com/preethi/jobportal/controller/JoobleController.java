package com.preethi.jobportal.controller;

import com.preethi.jobportal.service.JoobleService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/external-jobs")
public class JoobleController {
    public final JoobleService joobleService;
    public JoobleController(JoobleService joobleService){
        this.joobleService=joobleService;
    }
    @GetMapping("/search")
    public String searchJobs(
            @RequestParam String keyword,
            @RequestParam String location
    ){
        return joobleService.searchJobs(keyword,location);
    }
}
