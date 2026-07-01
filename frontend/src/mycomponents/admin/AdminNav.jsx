import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { Link } from 'react-router-dom';
import { BrandLogo } from '../shared/BrandLogo';

export const AdminNav = () => {
    return (
        <Navbar expand="lg" className="med-navbar med-navbar-dark" sticky="top" data-bs-theme="dark">
            <Container>
                <Navbar.Brand as={Link} to="/adminhome">
                    <BrandLogo light />
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="admin-navbar" />
                <Navbar.Collapse id="admin-navbar">
                    <Nav className="ms-auto">
                        <Nav.Link as={Link} to="/adminhome">Home</Nav.Link>
                        <NavDropdown title="Admins" id="admin-nav-dropdown">
                            <NavDropdown.Item as={Link} to="/adminregistration">Register Admin</NavDropdown.Item>
                            <NavDropdown.Item as={Link} to="/show_all_admin">Show All Admins</NavDropdown.Item>
                        </NavDropdown>
                        <NavDropdown title="Medical Stores" id="medical-nav-dropdown">
                            <NavDropdown.Item as={Link} to="/medicalregistration">Register Medical Store</NavDropdown.Item>
                            <NavDropdown.Item as={Link} to="/show_all_medicals">Show All Medical Stores</NavDropdown.Item>
                        </NavDropdown>
                        <NavDropdown title="Account" id="account-nav-dropdown">
                            <NavDropdown.Item as={Link} to="/update_pass">Update Password</NavDropdown.Item>
                            <NavDropdown.Divider />
                            <NavDropdown.Item as={Link} to="/logout">Logout</NavDropdown.Item>
                        </NavDropdown>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};
