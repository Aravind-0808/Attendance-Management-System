package com.example.Backend.Repository;

import com.example.Backend.Entity.StudentsEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface StudentsRepository extends JpaRepository<StudentsEntity,Long> {

    Optional<StudentsEntity> findByEmail(String email);
    List<StudentsEntity> findByCode(String code);
}
