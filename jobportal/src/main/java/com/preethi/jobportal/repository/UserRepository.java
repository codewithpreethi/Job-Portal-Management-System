package com.preethi.jobportal.repository;

import com.preethi.jobportal.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
public interface UserRepository extends JpaRepository<User, Integer>{

}
