package com.example.Backend.Services.ServicesImpl;

import com.example.Backend.Entity.AttendanceEntity;
import com.example.Backend.Repository.AttendanceRepository;
import com.example.Backend.Services.AttendanceServices;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class AttendanceServicesImpl implements AttendanceServices {

    @Autowired
    private AttendanceRepository attendanceRepository;

    @Override
    public AttendanceEntity Save(AttendanceEntity attendanceEntity) {
        return attendanceRepository.save(attendanceEntity);
    }

    @Override
    public AttendanceEntity Update(Long id, AttendanceEntity attendanceEntity) {
        Optional<AttendanceEntity> existingAttendance = attendanceRepository.findById(id);
        if (existingAttendance.isPresent()) {
            attendanceEntity.setId(id);  // Ensure the ID remains the same
            return attendanceRepository.save(attendanceEntity);
        }
        return null;
    }

    @Override
    public Optional<AttendanceEntity> GetById(Long id) {
        return attendanceRepository.findById(id);
    }

    @Override
    public List<AttendanceEntity> GetAll() {
        return attendanceRepository.findAll();
    }

    @Override
    public List<AttendanceEntity> GetByCode(String code) {
        return attendanceRepository.getByCode(code);
    }

    @Override
    public List<AttendanceEntity> GetByRollnumber(String rollnumber) {
        return attendanceRepository.getByRollnumber(rollnumber);
    }

    @Override
    public Map<String, Long> getAttendanceCountByDate(String code, LocalDate date) {
        Map<String, Long> countMap = new HashMap<>();
        countMap.put("Present", attendanceRepository.countByCodeAndStatusAndDate(code, "Present", date));
        countMap.put("Absent", attendanceRepository.countByCodeAndStatusAndDate(code, "Absent", date));
        countMap.put("Onduty", attendanceRepository.countByCodeAndStatusAndDate(code, "Onduty", date));

        return countMap;
    }

    @Override
    public String Delete(Long id) {
        if (attendanceRepository.existsById(id)) {
            attendanceRepository.deleteById(id);
            return "Attendance record deleted successfully";
        }
        return "Attendance record not found";
    }
}
