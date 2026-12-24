package com.preethi.jobportal.controller;

import com.preethi.jobportal.entity.User;
import com.preethi.jobportal.dto.UserRequest;
import com.preethi.jobportal.service.UserService;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import com.preethi.jobportal.dto.UserResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import com.preethi.jobportal.dto.ForgotPasswordRequest;
import com.preethi.jobportal.dto.ResetPasswordRequest;

@RestController
@RequestMapping("/api/users")
public class UserController {
    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public UserResponse register(@RequestBody UserRequest request) {
        return userService.register(request);
    }

    @GetMapping
    public List<User> getAllUser() {
        return userService.getAllUser();
    }

    @GetMapping("/{id}")
    public User getUserById(@PathVariable int id) {
        return userService.getUserById(id);
    }

    @DeleteMapping("/{id}")
    public void deleteUser(@PathVariable int id) {
        userService.deleteUserById(id);
    }

    @PostMapping("/login")
    public ResponseEntity<UserResponse> login(@RequestBody User user) {

        UserResponse response = userService.login(
                user.getEmail(),
                user.getPassword()
        );

        if (response == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        return ResponseEntity.ok(response);
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<String> forgotPassword(
            @RequestBody ForgotPasswordRequest request) {

        String token = userService.forgotPassword(request);

        return ResponseEntity.ok(token);
    }

    @PostMapping("/reset-password")
    public ResponseEntity<String> resetPassword(
            @RequestBody ResetPasswordRequest request) {

        String message = userService.resetPassword(request);

        return ResponseEntity.ok(message);
    }
}
