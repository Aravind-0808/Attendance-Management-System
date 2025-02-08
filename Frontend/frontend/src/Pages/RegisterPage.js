import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Alert from "react-bootstrap/Alert";
import Swal from "sweetalert2"; // Import SweetAlert2
import "../Styles/Login.css";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [type, setType] = useState(""); // User type state
  const [alert, setAlert] = useState({ show: false, type: "", message: "" });
  const navigate = useNavigate();

  // Function to validate email format
  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Client-side validation
    if (!name.trim()) {
      setAlert({ show: true, type: "primary", message: "Name is required!" });
      return;
    }

    if (!validateEmail(email)) {
      setAlert({ show: true, type: "primary", message: "Invalid email format!" });
      return;
    }

    if (password.length < 6) {
      setAlert({ show: true, type: "primary", message: "Password must be at least 6 characters!" });
      return;
    }

    if (password !== confirmPassword) {
      setAlert({ show: true, type: "primary", message: "Passwords do not match!" });
      return;
    }

    if (!type) {
      setAlert({ show: true, type: "primary", message: "Please select a user type!" });
      return;
    }

    const registerData = { name, email, password, type };

    try {
      const response = await fetch("http://localhost:8080/users/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(registerData),
      });

      if (response.ok) {
        // Show SweetAlert2 success message
        Swal.fire({
          title: "Registration Successful!",
          text: "You have been registered successfully.",
          icon: "success",
          confirmButtonText: "OK",
        }).then(() => {
          navigate("/"); // Redirect to login page
        });
      } else {
        throw new Error("Registration failed. Use different email");
      }
    } catch (error) {
      setAlert({ show: true, type: "primary", message: error.message });
    }
  };

  return (
    <div className="container-main">
      <div className="login-form">
        <h1 className="text-center">Register</h1>

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter your name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter your email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Enter your password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Confirm Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Re-enter your password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Select User Type</Form.Label>
            <Form.Select
              required
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option value="">Select</option>
              <option value="Superadmin">Superadmin</option>
              <option value="Admin">Admin</option>
              <option value="User">User</option>
            </Form.Select>
          </Form.Group>

          {/* Alert Message */}
          {alert.show && (
            <Alert className="text-center text-danger" variant={alert.type}>
              {alert.message}
            </Alert>
          )}

          <Button type="submit" className="btn btn-primary w-100 login-btn">
            Register
          </Button>

          <p className="text-center mt-3">
            Already registered?{" "}
            <Link to="/" className="text-primary">
              Login
            </Link>
          </p>
        </Form>
      </div>
    </div>
  );
}

export default Register;
