package com.example.register.auth.config.mappers;

import com.example.register.auth.config.entities.User;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface UserMapper {
    List<User> getAllUsers();

    void insertUser(User user);

    User findByUsername(@Param("username") String username);

    int checkUserExist(@Param("username") String name , @Param("email") String email);

}
