package com.example.Backend.Services;

import com.example.Backend.Entity.TeacherEntity;

import java.util.List;
import java.util.Optional;

public interface TeachersServices {

    TeacherEntity Save(TeacherEntity teacherEntity);
    TeacherEntity Update(Long id,TeacherEntity teacherEntity);
    List<TeacherEntity> GetAll();
    Optional<TeacherEntity> GetAllByEmail(String  email);
    Optional<TeacherEntity> GetById(Long id);
    String Delete(Long id);
}
