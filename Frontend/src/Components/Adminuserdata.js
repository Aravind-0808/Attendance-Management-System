import { useEffect, useState } from "react";
import { Button, Table, Modal, Form } from "react-bootstrap";
import Swal from "sweetalert2";

function Adminuserdata() {
  const [students, setStudents] = useState([]);
  const [userData, setUserData] = useState({});
  const [show, setShow] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(initialStudentState);

  const email = localStorage.getItem("email");

  useEffect(() => {
    if (email) {
      fetchUserData(email);
    }
  }, [email]);

  useEffect(() => {
    fetchStudents();
  }, [userData]);

  const fetchUserData = async (email) => {
    try {
      const response = await fetch(`http://localhost:8080/students/email/${email}`);
      if (!response.ok) throw new Error("Failed to fetch user data");
      const data = await response.json();
      setUserData(data);
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  };

  const fetchStudents = async () => {
    try {
      const response = await fetch(`http://localhost:8080/students/code/${userData.code}`);
      if (!response.ok) throw new Error("Failed to fetch students");
      const data = await response.json();
      setStudents(data);
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };

  const handleChange = (e) => {
    setSelectedStudent((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSave = async () => {
    const url = editMode
      ? `http://localhost:8080/students/${selectedStudent.id}`
      : "http://localhost:8080/students";
    const method = editMode ? "PUT" : "POST";

    try {
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(selectedStudent),
      });

      if (!response.ok) throw new Error(`Failed to ${editMode ? "update" : "add"} student`);

      Swal.fire({
        title: editMode ? "Updated!" : "Added!",
        text: `Student has been ${editMode ? "updated" : "added"} successfully.`,
        icon: "success",
      });

      setShow(false);
      fetchStudents();
      resetForm();
    } catch (error) {
      console.error("Error:", error);
      Swal.fire("Error", "Something went wrong", "error");
    }
  };

  const resetForm = () => {
    setSelectedStudent(initialStudentState);
  };

  const handleDelete = async (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const response = await fetch(`http://localhost:8080/students/${id}`, {
            method: "DELETE",
          });

          if (!response.ok) throw new Error("Failed to delete student");

          Swal.fire("Deleted!", "Student has been deleted.", "success");
          fetchStudents();
        } catch (error) {
          console.error("Error:", error);
        }
      }
    });
  };

  return (
    <div className="attendance-container">
      <div className="class-info">
        <h2>User Details</h2>
      </div>
      <div className="d-flex justify-content-end">
        <Button
          className="mb-3"
          onClick={() => {
            resetForm();
            setShow(true);
            setEditMode(false);
          }}
        >
          Add user
        </Button>
      </div>
      <Table striped bordered hover responsive className="custom-table">
        <thead>
          <tr>
            <th>Sl No</th>
            <th>Roll No</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Year</th>
            <th>Section</th>
            <th>Code</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student, index) => (
            <tr key={student.id}>
              <td>{index + 1}</td>
              <td>{student.rollnumber}</td>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.departement}</td>
              <td>{student.year}</td>
              <td>{student.section}</td>
              <td>{student.code}</td>
              <td>
                <Button
                  className="btn-secondary me-2"
                  onClick={() => {
                    setSelectedStudent(student);
                    setEditMode(true);
                    setShow(true);
                  }}
                >
                  Edit
                </Button>
                <Button className="btn-danger" onClick={() => handleDelete(student.id)}>
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Modal show={show} onHide={() => setShow(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{editMode ? "Edit Student" : "Add Student"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            {formFields.map((field) => (
              <Form.Group key={field.name} className="mb-3">
                <Form.Label>{field.label}</Form.Label>
                <Form.Control
                  type={field.type}
                  name={field.name}
                  value={selectedStudent[field.name]}
                  onChange={handleChange}
                />
              </Form.Group>
            ))}
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShow(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSave}>
            {editMode ? "Update" : "Add"}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

const initialStudentState = {
  id: "",
  name: "",
  rollnumber: "",
  email: "",
  department: "",
  year: "",
  section: "",
  code: "",
};

const formFields = [
  { name: "name", label: "Name", type: "text" },
  { name: "rollnumber", label: "Roll Number", type: "text" },
  { name: "email", label: "Email", type: "email" },
  { name: "department", label: "Department", type: "text" },
  { name: "year", label: "Year", type: "text" },
  { name: "section", label: "Section", type: "text" },
  { name: "code", label: "Code", type: "text" },
];

export default Adminuserdata;
