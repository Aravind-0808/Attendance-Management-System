package com.example.Backend.Controller;

import com.example.Backend.Entity.AttendanceEntity;
import com.example.Backend.Services.AttendanceServices;
import lombok.Getter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/attendance")
public class AttendanceController {

    @Autowired
    private AttendanceServices attendanceServices;

    @PostMapping
    public ResponseEntity<AttendanceEntity> saveAttendance(@RequestBody AttendanceEntity attendanceEntity) {
        AttendanceEntity savedAttendance = attendanceServices.Save(attendanceEntity);
        return ResponseEntity.ok(savedAttendance);
    }

    @PutMapping("/{id}")
    public ResponseEntity<AttendanceEntity> updateAttendance(@PathVariable Long id, @RequestBody AttendanceEntity attendanceEntity) {
        AttendanceEntity updatedAttendance = attendanceServices.Update(id, attendanceEntity);
        if (updatedAttendance != null) {
            return ResponseEntity.ok(updatedAttendance);
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/{id}")
    public ResponseEntity<AttendanceEntity> getAttendanceById(@PathVariable Long id) {
        Optional<AttendanceEntity> attendance = attendanceServices.GetById(id);
        return attendance.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @GetMapping
    public ResponseEntity<List<AttendanceEntity>> getAllAttendance() {
        List<AttendanceEntity> attendanceList = attendanceServices.GetAll();
        return ResponseEntity.ok(attendanceList);
    }

    @GetMapping("/code/{code}")
    public  ResponseEntity<List<AttendanceEntity>> getAllByCode(@PathVariable String code){
        List<AttendanceEntity> attendanceEntityList = attendanceServices.GetByCode(code);
        return ResponseEntity.ok(attendanceEntityList);
    }

    @GetMapping("/rollnumber/{rollnumber}")
    public  ResponseEntity<List<AttendanceEntity>> getAllByName(@PathVariable String rollnumber){
        List<AttendanceEntity> attendanceEntityList = attendanceServices.GetByRollnumber(rollnumber);
        return ResponseEntity.ok(attendanceEntityList);
    }

    @GetMapping("/count/{code}/{date}")
    public Map<String, Long> getAttendanceCountByDate(@PathVariable String code, @PathVariable String date) {
        LocalDate parsedDate = LocalDate.parse(date); // Convert String to LocalDate
        return attendanceServices.getAttendanceCountByDate(code, parsedDate);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteAttendance(@PathVariable Long id) {
        String result = attendanceServices.Delete(id);
        if (result.equals("Attendance record deleted successfully")) {
            return ResponseEntity.ok(result);
        }
        return ResponseEntity.notFound().build();
    }
}
