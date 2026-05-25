package com.example.register.auth.config.services;

import com.example.register.auth.config.entities.User;
import com.example.register.auth.config.mappers.UserMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor

public class UserServiceImpl implements UserService {

    private final UserMapper userMapper;
    private final BCryptPasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    @Override
    public String register(User user) {

        int existingEmail = userMapper.checkEmailExist(user.getEmail());

        if(existingEmail > 0){

            throw new RuntimeException(
                    " Email already exists!"
            );
        }

        String hashedPassword = passwordEncoder.encode(user.getPassword());
        user.setPassword(hashedPassword);

        userMapper.insertUser(user);

        return "Register Success";
    }

//    @Override
//    public String login(String username, String password) {
//
//        User user = userMapper.findByUsername(username);
//        if(user == null){
//            throw  new RuntimeException("Invalid Username");
//        }
//
//        boolean isMatch = passwordEncoder.matches(password,user.getPassword());
//
//        // Wrong password
//        if (!isMatch) {
//
//            throw new RuntimeException(
//                    "Wrong password!"
//            );
//        }
//
////        return "Login Successful! Welcome " + user.getUsername() + " 🎉";
//        return  jwtService.generateToken(user.getUsername());
//
//    }

@Override
public String login(String username, String password) {

    User user = userMapper.findByUsername(username);
    if(user == null){
        throw  new RuntimeException("Invalid Username");
    }

    String cleanedRawPassword = password.trim();
    String cleanedDbPassword = user.getPassword().trim();

    boolean isMatch = passwordEncoder.matches(cleanedRawPassword, cleanedDbPassword);

    // Wrong password
    if (!isMatch) {
        throw new RuntimeException("Wrong password!");
    }

    return jwtService.generateToken(user.getUsername());
}

}