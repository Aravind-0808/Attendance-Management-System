package com.example.Backend.Repository;

import com.example.Backend.Entity.AttendanceEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface AttendanceRepository extends JpaRepository<AttendanceEntity,Long> {

    List<AttendanceEntity> getByCode(String code);
    List<AttendanceEntity> getByRollnumber(String rollnumber);

    @Query("SELECT COUNT(a) FROM AttendanceEntity a WHERE a.code = :code AND a.status = :status AND a.date = :date")
    long countByCodeAndStatusAndDate(@Param("code") String code, @Param("status") String status, @Param("date") LocalDate date);

}
