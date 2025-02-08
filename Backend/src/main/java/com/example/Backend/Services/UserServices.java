package com.example.Backend.Services;

import com.example.Backend.Entity.UserEntity;

import java.util.List;
import java.util.Optional;

public interface UserServices {

    UserEntity Save(UserEntity userEntity);
    UserEntity Update(Long id,UserEntity userEntity);
    List<UserEntity> GetAll();
    Optional<UserEntity> GetById(Long id);
    Optional<UserEntity> GetByEmail(String emil);
    String Delete(Long id);
    Optional<UserEntity> Login(String email, String password);
}
