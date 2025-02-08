import { useEffect, useState } from "react";
import { Button, Table, Modal, Form } from "react-bootstrap";
import Swal from "sweetalert2";

function SuperAdminData() {
  const [students, setStudents] = useState([]);
  const [show, setShow] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState({
    id: "",
    name: "",
    rollnumber: "",
    email: "",
    departement: "",
    year: "",
    section: "",
    code: "",
  });

  // Fetch Student Data
  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await fetch("http://localhost:8080/students");
      const data = await response.json();
      setStudents(data);
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };

  // Handle Form Input Change
  const handleChange = (e) => {
    setSelectedStudent({ ...selectedStudent, [e.target.name]: e.target.value });
  };

  // Handle Add or Update Student
  const handleSave = async () => {
    const url = editMode
      ? `http://localhost:8080/students/${selectedStudent.id}`
      : "http://localhost:8080/students";
    const method = editMode ? "PUT" : "POST";

    try {
      const response = await fetch(url, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(selectedStudent),
      });

      if (!response.ok) {
        throw new Error(`Failed to ${editMode ? "update" : "add"} student`);
      }

      Swal.fire({
        title: editMode ? "Updated!" : "Added!",
        text: `Student has been ${editMode ? "updated" : "added"} successfully.`,
        icon: "success",
      });

      setShow(false);
      fetchStudents(); // Refresh data
      resetForm(); // Reset form after saving
    } catch (error) {
      console.error("Error:", error);
      Swal.fire("Error", "Something went wrong", "error");
    }
  };

  // Reset Form
  const resetForm = () => {
    setSelectedStudent({
      id: "",
      name: "",
      rollnumber: "",
      email: "",
      departement: "",
      year: "",
      section: "",
      code: "",
    });
  };

  // Handle Delete Student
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

          if (response.ok) {
            Swal.fire("Deleted!", "Student has been deleted.", "success");
            fetchStudents();
          } else {
            throw new Error("Failed to delete student");
          }
        } catch (error) {
          console.error("Error:", error);
        }
      }
    });
  };

  return (
    <div className="attendance-container">
      <div className="class-info">
        <h2>Student Details</h2>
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
          Add Student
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
                  className="action-btn edit btn-secondary me-2"
                  onClick={() => {
                    setSelectedStudent(student);
                    setEditMode(true);
                    setShow(true);
                  }}
                >
                  Edit
                </Button>
                <Button
                  className="action-btn delete btn-danger"
                  onClick={() => handleDelete(student.id)}
                >
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* Modal for Adding/Editing Student */}
      <Modal show={show} onHide={() => setShow(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{editMode ? "Edit Student" : "Add Student"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={selectedStudent.name}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Roll Number</Form.Label>
              <Form.Control
                type="text"
                name="rollnumber"
                value={selectedStudent.rollnumber}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={selectedStudent.email}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Department</Form.Label>
              <Form.Control
                type="text"
                name="departement"
                value={selectedStudent.departement}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Year</Form.Label>
              <Form.Control
                type="text"
                name="year"
                value={selectedStudent.year}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Section</Form.Label>
              <Form.Control
                type="text"
                name="section"
                value={selectedStudent.section}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Code</Form.Label>
              <Form.Control
                type="text"
                name="code"
                value={selectedStudent.code}
                onChange={handleChange}
              />
            </Form.Group>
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

export default SuperAdminData;
