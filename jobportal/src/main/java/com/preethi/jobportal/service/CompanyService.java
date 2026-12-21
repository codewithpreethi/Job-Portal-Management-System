package com.preethi.jobportal.service;

import com.preethi.jobportal.entity.Company;
import com.preethi.jobportal.repository.CompanyRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class CompanyService {
    private final CompanyRepository companyRepository;

    public CompanyService(CompanyRepository companyRepository){
        this.companyRepository=companyRepository;
    }
    public Company addCompany(Company company){
        return companyRepository.save(company);
    }
    public List<Company> getAllCompany(){
        return companyRepository.findAll();
    }
    public Company getCompanyId(int id){
        return companyRepository.findById(id).orElse(null);
    }
    public void deleteById(int id){
        companyRepository.deleteById(id);
    }
}
