import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Alert from "react-bootstrap/Alert"; // Bootstrap Alert
import "../Styles/Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [alert, setAlert] = useState({ show: false, type: "", message: "" });
  const navigate = useNavigate();

  // Function to validate email format
  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Client-side validation
    if (!validateEmail(email)) {
      setAlert({
        show: true,
        type: "primary",
        message: "Invalid email format!",
      });
      return;
    }

    if (password.length < 6) {
      setAlert({
        show: true,
        type: "primary",
        message: "Password must be at least 6 characters!",
      });
      return;
    }

    if (password !== confirmPassword) {
      setAlert({
        show: true,
        type: "primary",
        message: "Passwords do not match!",
      });
      return;
    }

    const loginData = { email, password };

    try {
      const response = await fetch("http://localhost:8080/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginData),
      });

      if (response.ok) {
        const data = await fetch(`http://localhost:8080/users/email/${email}`);
        const user = await data.json();
        const type = user.type;

        if (type === "Superadmin") {
          navigate("/superadmin");
        } else if (type === "Admin") {
          navigate("/admin");
        } else if (type === "User") {
          navigate("/user");
        } else {
          throw new Error("Invalid email or password");
        }

        localStorage.setItem("email", email);
        localStorage.setItem("type", type);
        sessionStorage.setItem("login","login")
      } else {
        throw new Error("Invalid email or password");
      }
    } catch (error) {
      setAlert({ show: true, type: "primary", message: error.message });
    }
  };

  return (
    <div className="container-main">
      <div className="login-form">
        <h1 className="text-center">Login</h1>

        <Form onSubmit={handleSubmit}>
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

          {/* Alert Message */}
          {alert.show && (
            <Alert className="text-center text-danger" variant={alert.type}>
              {alert.message}
            </Alert>
          )}

          <Button type="submit" className="btn btn-primary w-100 login-btn">
            Submit
          </Button>
          <p className="text-center mt-3">
            Don't have an account?{" "}
            <Link to="/register" className="text-primary">
              Sign Up
            </Link>
          </p>
        </Form>
      </div>
    </div>
  );
}

export default Login;
