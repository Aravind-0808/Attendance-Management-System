package com.example.Backend.Repository;

import com.example.Backend.Entity.TeacherEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TeachersRepository extends JpaRepository<TeacherEntity,Long> {
    Optional<TeacherEntity> findByEmail(String email);
}
