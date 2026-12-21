package com.preethi.jobportal.controller;

import com.preethi.jobportal.entity.Company;
import com.preethi.jobportal.service.CompanyService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/companies")
public class CompanyController {
    private final CompanyService companyService;

    public CompanyController(CompanyService companyService){
        this.companyService=companyService;
    }

    @PostMapping
    public  Company addCompany(@RequestBody Company company){
        return companyService.addCompany(company);
    }

    @GetMapping
    public List<Company> getAllCompanies(){
        return companyService.getAllCompany();
    }

    @GetMapping("/{id}")
    public Company getCompanyById(@PathVariable int id){
        return companyService.getCompanyId(id);
    }

    @DeleteMapping("/{id}")
    public void deleteById(@PathVariable int id){
        companyService.deleteById(id);
    }
}
