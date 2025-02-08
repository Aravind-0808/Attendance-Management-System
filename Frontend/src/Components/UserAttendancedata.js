import React, { useState, useEffect } from "react";
import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import "jspdf-autotable";
import "../Styles/AttendanceData.css";

const UserAttendancedata = () => {
  const [attendanceData, setAttendanceData] = useState([]);
  const [userData, setUserData] = useState({});
  const [searchTerm, setSearchTerm] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [selectedPeriod, setSelectedPeriod] = useState("");
  const [loading, setLoading] = useState(true);

  const email = localStorage.getItem("email");

  useEffect(() => {
    fetch(`http://localhost:8080/students/email/${email}`)
      .then((response) => response.json())
      .then((data) => {
        setUserData(data);
      })
      .catch((error) => console.error("Error fetching user data:", error));
  }, []);

  useEffect(() => {
    if (userData.rollnumber) {
      fetch(`http://localhost:8080/attendance/rollnumber/${userData.rollnumber}`)
        .then((response) => response.json())
        .then((data) => {
          setAttendanceData(data);
          setLoading(false);
        })
        .catch((error) => console.error("Error fetching attendance data:", error));
    }
  }, [userData.rollnumber]);

  // Extract Unique Periods for the Dropdown
  const uniquePeriods = [...new Set(attendanceData.map((student) => student.period))];

  // Filter Data
  const filteredData = attendanceData.filter((student) => {
    const searchTermLower = searchTerm.toLowerCase();
    const matchesSearch =
      student.name.toLowerCase().includes(searchTermLower) ||
      student.rollnumber.includes(searchTermLower) ||
      student.code.toLowerCase().includes(searchTermLower) ||
      student.status.toLowerCase().includes(searchTermLower);

    // Date filter
    const studentDate = new Date(student.date);
    const from = fromDate ? new Date(fromDate) : null;
    const to = toDate ? new Date(toDate) : null;
    const withinDateRange = (!from || studentDate >= from) && (!to || studentDate <= to);

    // Period filter
    const matchesPeriod = selectedPeriod ? student.period === selectedPeriod : true;

    return matchesSearch && withinDateRange && matchesPeriod;
  });

  // Export to Excel
  const exportToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(filteredData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "AttendanceData");
    XLSX.writeFile(workbook, "AttendanceData.xlsx");
  };

  // Export to PDF
  const exportToPDF = () => {
    const doc = new jsPDF();
    doc.text("Attendance Data", 10, 10);
    doc.autoTable({
      head: [["Sl No", "Date", "Time", "Class", "Roll No", "Name", "Period", "Status"]],
      body: filteredData.map((student, index) => [
        index + 1,
        student.date,
        student.time,
        student.code,
        student.rollnumber,
        student.name,
        student.period,
        student.status,
      ]),
    });
    doc.save("AttendanceData.pdf");
  };

  return (
    <div className="attendance-container">
      <h1 className="text-center mb-4">Attendance of {userData.name} - {userData.code}</h1>

      <div className="filters-container">
        {/* Search Input */}
        <Form.Control
          type="text"
          placeholder="Search by Name, Roll No, Class, or Status..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-bar"
        />

        {/* Date Filters */}
        <div className="date-filters">
          {/* Period Filter Dropdown */}
          <Form.Label>Period:</Form.Label>
          <Form.Select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="period-filter"
          >
            <option value="">All Periods</option>
            {uniquePeriods.map((period, index) => (
              <option key={index} value={period}>
                Period {period}
              </option>
            ))}
          </Form.Select>

          <Form.Label>From:</Form.Label>
          <Form.Control
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="date-input"
          />
          <Form.Label>To:</Form.Label>
          <Form.Control
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="date-input"
          />
        </div>

        {/* Export Buttons */}
        <div className="export-buttons">
          <Button className="export-btn excel" onClick={exportToExcel}>
            Export Excel
          </Button>
          <Button className="export-btn pdf" onClick={exportToPDF}>
            Export PDF
          </Button>
        </div>
      </div>

        <Table striped bordered hover responsive className="custom-table">
          <thead>
            <tr>
              <th>Sl No</th>
              <th>Date</th>
              <th>Time</th>
              <th>Period</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((student, index) => (
              <tr key={student.id}>
                <td>{index + 1}</td>
                <td>{student.date}</td>
                <td>{student.time}</td>
                <td>{student.period}</td>
                <td className={student.status === "Present" ? "present" : "absent"}>
                  {student.status}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
    </div>
  );
};

export default UserAttendancedata;
