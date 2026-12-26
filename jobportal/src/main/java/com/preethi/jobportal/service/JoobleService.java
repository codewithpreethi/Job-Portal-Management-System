package com.preethi.jobportal.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import java.util.Map;

@Service
public class JoobleService {

    @Value("${jooble.api.key}")
    private String apiKey;
    private final RestTemplate restTemplate=new RestTemplate();
    public String searchJobs(String keyword,String location){
        String url="https://in.jooble.org/api/"+apiKey;
        Map<String,String> requestBody=Map.of(
                "keywords",keyword,
                "location",location
        );
        HttpHeaders headers=new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<Map<String,String>> request=new HttpEntity<>(requestBody,headers);
        ResponseEntity<String>response=restTemplate.postForEntity(
                url,request,String.class
        );
        return response.getBody();

    }
}
