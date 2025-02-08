package com.example.Backend.Controller;

import com.example.Backend.Entity.StudentsEntity;
import com.example.Backend.Services.StudentsServices;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/students")
public class StudentsController {

    @Autowired
    private StudentsServices studentsServices;

    // Endpoint to get all students
    @GetMapping
    public List<StudentsEntity> getAllStudents() {
        return studentsServices.GetAll();
    }

    // Endpoint to get a student by ID
    @GetMapping("/{id}")
    public ResponseEntity<StudentsEntity> getStudentById(@PathVariable Long id) {
        Optional<StudentsEntity> student = studentsServices.GetById(id);
        return student.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND).build());
    }

    // Endpoint to get a student by email
    @GetMapping("/email/{email}")
    public ResponseEntity<StudentsEntity> getStudentByEmail(@PathVariable String email) {
        Optional<StudentsEntity> student = studentsServices.GetByEmail(email);
        return student.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND).build());
    }
    @GetMapping("/code/{code}")
    public List<StudentsEntity> getStudentByCode(@PathVariable String code) {
        return studentsServices.GetByCode(code);
    }

    // Endpoint to add a new student
    @PostMapping
    public ResponseEntity<StudentsEntity> addStudent(@RequestBody StudentsEntity studentsEntity) {
        StudentsEntity savedStudent = studentsServices.Save(studentsEntity);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedStudent);
    }

    // Endpoint to update a student's details
    @PutMapping("/{id}")
    public ResponseEntity<StudentsEntity> updateStudent(@PathVariable Long id, @RequestBody StudentsEntity studentsEntity) {
        StudentsEntity updatedStudent = studentsServices.Update(id, studentsEntity);
        return updatedStudent != null ? ResponseEntity.ok(updatedStudent) : ResponseEntity.status(HttpStatus.NOT_FOUND).build();
    }

    // Endpoint to delete a student
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteStudent(@PathVariable Long id) {
        String response = studentsServices.Delete(id);
        return response.equals("Student deleted successfully")
                ? ResponseEntity.ok(response)
                : ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
    }
}
