package com.example.register.auth.config.services;

import com.example.register.auth.config.entities.User;

public interface UserService {
    String register(User user);

    String login(String username, String password);
}
