package com.example.Backend.Services.ServicesImpl;

import com.example.Backend.Entity.StudentsEntity;
import com.example.Backend.Repository.StudentsRepository;
import com.example.Backend.Services.StudentsServices;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class StudentsServicesImpl implements StudentsServices {

    @Autowired
    private StudentsRepository studentRepository;

    @Override
    public StudentsEntity Save(StudentsEntity studentsEntity) {
        return studentRepository.save(studentsEntity);
    }

    @Override
    public StudentsEntity Update(Long id, StudentsEntity studentsEntity) {
        Optional<StudentsEntity> existingStudent = studentRepository.findById(id);
        if (existingStudent.isPresent()) {
            StudentsEntity updatedStudent = existingStudent.get();
            updatedStudent.setName(studentsEntity.getName());
            updatedStudent.setRollnumber(studentsEntity.getRollnumber());
            updatedStudent.setEmail(studentsEntity.getEmail());
            updatedStudent.setCode(studentsEntity.getCode());
            updatedStudent.setDepartement(studentsEntity.getDepartement());
            updatedStudent.setYear(studentsEntity.getYear());
            updatedStudent.setSection(studentsEntity.getSection());
            return studentRepository.save(updatedStudent);
        }
        return null;  // Return null or throw an exception if student not found
    }

    @Override
    public List<StudentsEntity> GetAll() {
        return studentRepository.findAll();
    }

    @Override
    public Optional<StudentsEntity> GetById(Long id) {
        return studentRepository.findById(id);
    }

    @Override
    public Optional<StudentsEntity> GetByEmail(String email) {
        return studentRepository.findByEmail(email);
    }

    @Override
    public List<StudentsEntity> GetByCode(String code) {
        return studentRepository.findByCode(code);
    }

    @Override
    public String Delete(Long id) {
        Optional<StudentsEntity> student = studentRepository.findById(id);
        if (student.isPresent()) {
            studentRepository.delete(student.get());
            return "Student deleted successfully";
        }
        return "Student not found";
    }
}
