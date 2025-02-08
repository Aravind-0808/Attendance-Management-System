package com.example.Backend.Controller;

import com.example.Backend.Entity.TeacherEntity;
import com.example.Backend.Services.TeachersServices;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/teachers")
public class TeachersController {

    @Autowired
    private TeachersServices teachersServices;

    @PostMapping
    public ResponseEntity<TeacherEntity> saveTeacher(@RequestBody TeacherEntity teacherEntity) {
        TeacherEntity savedTeacher = teachersServices.Save(teacherEntity);
        return ResponseEntity.ok(savedTeacher);
    }

    @PutMapping("/{id}")
    public ResponseEntity<TeacherEntity> updateTeacher(@PathVariable Long id, @RequestBody TeacherEntity teacherEntity) {
        TeacherEntity updatedTeacher = teachersServices.Update(id, teacherEntity);
        if (updatedTeacher != null) {
            return ResponseEntity.ok(updatedTeacher);
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping
    public ResponseEntity<List<TeacherEntity>> getAllTeachers() {
        List<TeacherEntity> teachers = teachersServices.GetAll();
        return ResponseEntity.ok(teachers);
    }

    @GetMapping("/email/{email}")
    public ResponseEntity <TeacherEntity> getTeachersByCode(@PathVariable String email) {
        Optional<TeacherEntity> teachers = teachersServices.GetAllByEmail(email);
        return teachers.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());

    }

    @GetMapping("/{id}")
    public ResponseEntity<TeacherEntity> getTeacherById(@PathVariable Long id) {
        Optional<TeacherEntity> teacher = teachersServices.GetById(id);
        return teacher.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteTeacher(@PathVariable Long id) {
        String result = teachersServices.Delete(id);
        if (result.equals("Teacher deleted successfully")) {
            return ResponseEntity.ok(result);
        }
        return ResponseEntity.notFound().build();
    }
}
