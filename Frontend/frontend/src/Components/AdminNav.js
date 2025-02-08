import { Link } from "react-router-dom";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Container from "react-bootstrap/Container";
import "../Styles/Navbar.css";

function AdminNavBar() {
  return (
    <Navbar expand="lg" className="custom-navbar">
      <Container>
        <Navbar.Brand as={Link} to="/Superadmin" className="brand">
          AM System
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/Superadmin">Home</Nav.Link>
            <Nav.Link as={Link} to="/Superadmin/userdata">User data</Nav.Link>
            <Nav.Link as={Link} to="/Superadmin/admindata">Admin data</Nav.Link>
            <Nav.Link as={Link} to="/help">Help</Nav.Link>
            <Nav.Link as={Link} to="/" className="logout-btn">
              Logout
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default AdminNavBar;
