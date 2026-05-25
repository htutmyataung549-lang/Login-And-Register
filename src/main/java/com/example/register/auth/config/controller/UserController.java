package com.example.register.auth.config.controller;

import com.example.register.auth.config.entities.User;
import com.example.register.auth.config.services.UserService;

import com.example.register.auth.config.dto.RegisterRequest;
import com.example.register.auth.config.dto.LoginRequest;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@CrossOrigin(origins =  "http://localhost:3000")
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) { // 💡 DTO သုံးထားခြင်း
        try {
            User user = new User();
            user.setUsername(request.getUsername());
            user.setEmail(request.getEmail());
            user.setPassword(request.getPassword());

            userService.register(user);
            return ResponseEntity.ok(Map.of("status", "Success", "message", "Register Successful."));
        } catch (Exception e) {
            return ResponseEntity.status(400).body(Map.of("status", "Fail", "message", e.getMessage()));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        try {
            String token = userService.login(request.getUsername(), request.getPassword());
            return ResponseEntity.ok(Map.of(
                    "status", "Success",
                    "message", "Login Successful!",
                    "token", token
            ));
        } catch (Exception e) {
            return ResponseEntity.ok(Map.of(
                    "status", "Fail",
                    "message", e.getMessage() != null ? e.getMessage() : "Invalid username or password"
            ));
        }
    }
}