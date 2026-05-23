package com.example.register.auth.config.controller;

import com.example.register.auth.config.entities.User;
import com.example.register.auth.config.services.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@CrossOrigin("")
@RequestMapping("/api/auth")
@RequiredArgsConstructor

public class UserController {
    private final UserService userService;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user){
        try {
            userService.register(user);
            return ResponseEntity.ok(Map.of("status" , "Success" , "message", "Register Successful."));
        }catch (Exception e) {
            return ResponseEntity.status(400).body(Map.of("status", "Fail", "message", e.getMessage()));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User user){
        try {
            String token = userService.login(user.getUsername(), user.getPassword());
            return ResponseEntity.ok(Map.of(
                    "status" , "Success",
                    "message" , "Login Successful! Welcome " + user.getUsername() + " 🎉",
                    "token" , token));
        }catch (Exception e) {

            return ResponseEntity.status(400).body(
                    Map.of(
                            "status", "Fail",
                            "message", e.getMessage()
                    )
            );
        }
    }


}
