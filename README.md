# Attendance Management System

## 1. Project Overview

A full-stack attendance management system for managing users, teachers, students, attendance records, and role-based dashboards.

The project consists of:

- **Frontend:** React single-page application
- **Backend:** Java Spring Boot REST API
- **Database:** MySQL
- **ORM:** Hibernate/JPA
- **Build Tools:** npm and Maven
- **Branch:** `master`

## 2. Technology Stack

### Frontend

- React 19
- React Router DOM 7
- React Bootstrap
- Bootstrap 5
- Axios-free REST communication using `fetch`
- SweetAlert2
- XLSX
- jsPDF
- jspdf-autotable
- Create React App
- Jest and React Testing Library

### Backend

- Java 17
- Spring Boot 3.4.2
- Spring Web
- Spring Data JPA
- Hibernate
- Lombok
- MySQL Connector/J
- Maven

### Database

- MySQL
- Database name: `ams`
- Hibernate DDL mode: `update`
- Four main tables:
  - `user_details`
  - `teachers_details`
  - `students_details`
  - `attendance_details`

## 3. User Roles

### Superadmin

- Views all attendance records.
- Manages student records.
- Manages admin/teacher records.
- Filters attendance by search, period, and date range.
- Views user and attendance data dashboards.

### Admin

- Marks student attendance.
- Supports Present, Absent, and On Duty status.
- Uses periods 1 through 5.
- Views attendance records.
- Manages students associated with an assigned class code.

### User/Student

- Views personal attendance records.
- Filters attendance by name, roll number, class, status, period, and date.
- Exports personal attendance to Excel or PDF.

## 4. System Architecture

```text
React Frontend
      |
      | HTTP/JSON
      v
Spring Boot REST Controllers
      |
      v
Spring Service Interfaces
      |
      v
Service Implementations
      |
      v
Spring Data JPA Repositories
      |
      v
MySQL Database
