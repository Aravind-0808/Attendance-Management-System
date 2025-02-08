package com.example.Backend.Services;

import com.example.Backend.Entity.AttendanceEntity;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.Optional;

public interface AttendanceServices {

    AttendanceEntity Save(AttendanceEntity attendanceEntity);
    AttendanceEntity Update(Long id,AttendanceEntity attendanceEntity);
    Optional<AttendanceEntity> GetById(Long id);
    List<AttendanceEntity> GetAll();
    List<AttendanceEntity> GetByCode(String code);
    List<AttendanceEntity> GetByRollnumber(String rollnumber);
    Map<String, Long> getAttendanceCountByDate(String code, LocalDate date);
    String Delete(Long id);

}
