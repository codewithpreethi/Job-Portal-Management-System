package com.preethi.jobportal.service;
import com.preethi.jobportal.dto.UserResponse;
import com.preethi.jobportal.entity.User;
import com.preethi.jobportal.repository.UserRepository;
import org.springframework.stereotype.Service;
import com.preethi.jobportal.dto.UserRequest;
import java.util.List;
import com.preethi.jobportal.dto.ForgotPasswordRequest;
import com.preethi.jobportal.entity.PasswordResetToken;
import com.preethi.jobportal.repository.PasswordResetTokenRepository;
import java.time.LocalDateTime;
import java.util.UUID;
import com.preethi.jobportal.dto.ResetPasswordRequest;
@Service
public class UserService {
    private final UserRepository userRepository;
    private final PasswordResetTokenRepository passwordResetTokenRepository;

    public UserService(UserRepository userRepository,
                       PasswordResetTokenRepository passwordResetTokenRepository) {
        this.userRepository = userRepository;
        this.passwordResetTokenRepository = passwordResetTokenRepository;
    }

    public User addUser(User user) {
        return userRepository.save(user);
    }

    public List<User> getAllUser() {
        return userRepository.findAll();
    }

    public User getUserById(int id) {
        return userRepository.findById(id).orElse(null);
    }

    public void deleteUserById(int id) {
        userRepository.deleteById(id);
    }
    public UserResponse register(UserRequest request) {

        User user = new User();

        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(request.getPassword());
        user.setPhone(request.getPhone());
        user.setRole(request.getRole());

        User savedUser = userRepository.save(user);

        UserResponse response = new UserResponse();

        response.setId(savedUser.getId());
        response.setName(savedUser.getName());
        response.setEmail(savedUser.getEmail());
        response.setPhone(savedUser.getPhone());
        response.setRole(savedUser.getRole());

        return response;
    }
    public UserResponse login(String email, String password) {

        User user = userRepository.findByEmail(email)
                .orElse(null);
        if (user == null) {
            return null;
        }
        if (!user.getPassword().equals(password)) {
            return null;
        }
        UserResponse response=new UserResponse();
        response.setId(user.getId());
        response.setName(user.getName());
        response.setEmail(user.getEmail());
        response.setPhone(user.getPhone());
        response.setRole(user.getRole());
        return response;
    }
    public String forgotPassword(ForgotPasswordRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        passwordResetTokenRepository.deleteByUserId(user.getId());

        String token = UUID.randomUUID().toString();

        PasswordResetToken resetToken = new PasswordResetToken(
                token,
                LocalDateTime.now().plusMinutes(15),
                user
        );

        passwordResetTokenRepository.save(resetToken);

        return token;
    }
    public String resetPassword(ResetPasswordRequest request) {

        PasswordResetToken resetToken = passwordResetTokenRepository
                .findByToken(request.getToken())
                .orElseThrow(() -> new RuntimeException("Invalid token"));

        if (resetToken.getExpiryDate().isBefore(LocalDateTime.now())) {
            passwordResetTokenRepository.delete(resetToken);
            throw new RuntimeException("Token expired");
        }

        User user = resetToken.getUser();

        user.setPassword(request.getNewPassword());

        userRepository.save(user);

        passwordResetTokenRepository.delete(resetToken);

        return "Password reset successful";
    }
}