import React, { useEffect, useState } from "react";
import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Swal from "sweetalert2";
import "../Styles/AttendanceTable.css";

function AttendanceTable() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [code, setCode] = useState("");
  const [attendanceRecords, setAttendanceRecords] = useState([]); // Store fetched attendance records

  useEffect(() => {
    const fetchAdminCode = async () => {
      const AdminEmail = localStorage.getItem("email");
      try {
        const response = await fetch(`http://localhost:8080/teachers/email/${AdminEmail}`);
        if (!response.ok) throw new Error("Failed to fetch admin details");
        const data = await response.json();
        setCode(data.code);
      } catch (error) {
        console.error("Error fetching admin code:", error);
      }
    };

    const fetchStudents = async () => {
      try {
        const response = await fetch("http://localhost:8080/students");
        if (!response.ok) throw new Error("Failed to fetch students");
        const data = await response.json();
        setStudents(data);
      } catch (error) {
        console.error("Error fetching students:", error);
      } finally {
        setLoading(false);
      }
    };

    const fetchAttendanceRecords = async () => {
      try {
        const response = await fetch("http://localhost:8080/attendance");
        if (!response.ok) throw new Error("Failed to fetch attendance records");
        const data = await response.json();
        setAttendanceRecords(data);
      } catch (error) {
        console.error("Error fetching attendance records:", error);
      }
    };

    fetchAdminCode();
    fetchStudents();
    fetchAttendanceRecords();
  }, []);

  const markAttendance = async (student, period, status) => {
    if (!period) {
      Swal.fire("Warning", "Please select a period!", "warning");
      return;
    }

    // Check if attendance is already marked
    const selectedDate = new Date().toISOString().split("T")[0];
    const isAlreadyMarked = attendanceRecords.some(
      (record) =>
        record.rollnumber === student.rollnumber &&
        record.period === period &&
        record.date === selectedDate &&
        ["Present", "Absent", "On Duty"].includes(record.status)  
    );
    

    if (isAlreadyMarked) {
      Swal.fire("Info", "Attendance already marked for this period!", "info");
      return;
    }

    // Proceed with marking attendance
    Swal.fire({
      title: `Mark ${status} for ${student.name}?`,
      text: `Roll No: ${student.rollnumber}, Period: ${period}`,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, Mark It",
      cancelButtonText: "Cancel",
    }).then(async (result) => {
      if (result.isConfirmed) {
        const attendanceData = {
          period,
          code,
          name: student.name,
          rollnumber: student.rollnumber,
          status,
        };

        try {
          const postResponse = await fetch("http://localhost:8080/attendance", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(attendanceData),
          });

          if (!postResponse.ok) throw new Error("Failed to mark attendance");

          Swal.fire("Success", `Attendance marked as ${status}`, "success");

          // Refresh attendance records after marking
          const updatedRecords = await fetch("http://localhost:8080/attendance").then((res) =>
            res.json()
          );
          setAttendanceRecords(updatedRecords);
        } catch (error) {
          Swal.fire("Error", "Failed to mark attendance", "error");
          console.error("Error marking attendance:", error);
        }
      }
    });
  };

  return (
    <div className="attendance-container">
      <div className="class-info">
        <h2>
          Attendance for Class: <span>{code}</span>
        </h2>
      </div>

      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <Table striped bordered hover responsive className="custom-table">
          <thead>
            <tr>
              <th>Sl No</th>
              <th>Roll No</th>
              <th>Name</th>
              <th>Email</th>
              <th>Period</th>
              <th>Attendance</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, index) => (
              <tr key={student.id}>
                <td>{index + 1}</td>
                <td>{student.rollnumber}</td>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>
                  <Form.Select
                    aria-label="Select Period"
                    onChange={(e) => (student.selectedPeriod = e.target.value)}
                  >
                    <option value="">Select</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                  </Form.Select>
                </td>
                <td>
                  <Button
                    className="attendance-btn present"
                    onClick={() => markAttendance(student, student.selectedPeriod, "Present")}
                  >
                    P
                  </Button>
                  <Button
                    className="attendance-btn absent"
                    onClick={() => markAttendance(student, student.selectedPeriod, "Absent")}
                  >
                    A
                  </Button>
                  <Button
                    className="attendance-btn od"
                    onClick={() => markAttendance(student, student.selectedPeriod, "On Duty")}
                  >
                    OD
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  );
}

export default AttendanceTable;
