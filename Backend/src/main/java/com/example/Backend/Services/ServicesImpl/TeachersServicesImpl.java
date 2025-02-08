package com.example.Backend.Services.ServicesImpl;

import com.example.Backend.Entity.TeacherEntity;
import com.example.Backend.Repository.TeachersRepository;
import com.example.Backend.Services.TeachersServices;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TeachersServicesImpl implements TeachersServices {

    @Autowired
    private TeachersRepository teachersRepository;

    @Override
    public TeacherEntity Save(TeacherEntity teacherEntity) {
        return teachersRepository.save(teacherEntity);
    }

    @Override
    public TeacherEntity Update(Long id, TeacherEntity teacherEntity) {
        Optional<TeacherEntity> existingTeacher = teachersRepository.findById(id);
        if (existingTeacher.isPresent()) {
            teacherEntity.setId(id);
            return teachersRepository.save(teacherEntity);
        }
        return null;
    }

    @Override
    public List<TeacherEntity> GetAll() {
        return teachersRepository.findAll();
    }

    @Override
    public Optional<TeacherEntity> GetAllByEmail(String email) {
        return teachersRepository.findByEmail(email);
    }


    @Override
    public Optional<TeacherEntity> GetById(Long id) {
        return teachersRepository.findById(id);
    }

    @Override
    public String Delete(Long id) {
        if (teachersRepository.existsById(id)) {
            teachersRepository.deleteById(id);
            return "Teacher deleted successfully";
        }
        return "Teacher not found";
    }
}
