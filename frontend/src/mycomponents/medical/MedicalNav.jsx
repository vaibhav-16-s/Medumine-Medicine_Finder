import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { Link } from 'react-router-dom';
import { BrandLogo } from '../shared/BrandLogo';

export const MedicalNav = () => {
    return (
        <Navbar expand="lg" className="med-navbar med-navbar-dark" sticky="top" data-bs-theme="dark">
            <Container>
                <Navbar.Brand as={Link} to="/medicalhome">
                    <BrandLogo light />
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="medical-navbar" />
                <Navbar.Collapse id="medical-navbar">
                    <Nav className="ms-auto">
                        <Nav.Link as={Link} to="/medicalhome">Home</Nav.Link>
                        <Nav.Link as={Link} to="/medicinereg">Register Medicine</Nav.Link>
                        <Nav.Link as={Link} to="/show_all_medicines">Show All Medicines</Nav.Link>
                        <NavDropdown title="Account" id="account-nav-dropdown">
                            <NavDropdown.Item as={Link} to="/logout">Logout</NavDropdown.Item>
                        </NavDropdown>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};
