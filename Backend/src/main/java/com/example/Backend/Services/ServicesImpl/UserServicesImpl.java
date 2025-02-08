package com.example.Backend.Services.ServicesImpl;

import com.example.Backend.Entity.UserEntity;
import com.example.Backend.Repository.UserRepository;
import com.example.Backend.Services.UserServices;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UserServicesImpl implements UserServices {

    @Autowired
    private UserRepository userRepository;

    @Override
    public UserEntity Save(UserEntity userEntity) {
        return userRepository.save(userEntity);
    }

    @Override
    public UserEntity Update(Long id, UserEntity userEntity) {
        Optional<UserEntity> existingUser = userRepository.findById(id);
        if (existingUser.isPresent()) {
            UserEntity updatedUser = existingUser.get();
            updatedUser.setName(userEntity.getName());
            updatedUser.setEmail(userEntity.getEmail());
            updatedUser.setPassword(userEntity.getPassword());
            updatedUser.setType(userEntity.getType());
            return userRepository.save(updatedUser);
        }
        return null;
    }

    @Override
    public List<UserEntity> GetAll() {
        return userRepository.findAll();
    }

    @Override
    public Optional<UserEntity> GetById(Long id) {
        return userRepository.findById(id);
    }

    @Override
    public Optional<UserEntity> GetByEmail(String email) {
        return userRepository.findByEmail(email);
    }

    @Override
    public String Delete(Long id) {
        if (userRepository.existsById(id)) {
            userRepository.deleteById(id);
            return "User deleted successfully";
        }
        return "User not found";
    }

    @Override
    public Optional<UserEntity> Login(String email, String password) {
        Optional<UserEntity> user = userRepository.findByEmail(email);

        if (user.isPresent() && user.get().getPassword().equals(password)) {
            return user;
        }

        return Optional.empty();
    }
}
