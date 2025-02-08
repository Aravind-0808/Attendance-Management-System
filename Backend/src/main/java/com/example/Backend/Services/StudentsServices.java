package com.example.Backend.Services;

import com.example.Backend.Entity.StudentsEntity;

import java.util.List;
import java.util.Optional;

public interface StudentsServices {

    StudentsEntity Save(StudentsEntity studentsEntity);
    StudentsEntity Update(Long id,StudentsEntity studentsEntity);
    List<StudentsEntity> GetAll();
    Optional<StudentsEntity> GetById(Long id);
    Optional<StudentsEntity> GetByEmail(String email);
    List<StudentsEntity> GetByCode(String code);
    String Delete(Long id);


}
