import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';
import { BrandLogo } from '../shared/BrandLogo';

export const HomeNav = () => {
    return (
        <Navbar expand="lg" className="med-navbar" sticky="top">
            <Container>
                <Navbar.Brand as={Link} to="/">
                    <BrandLogo />
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="home-navbar" />
                <Navbar.Collapse id="home-navbar">
                    <Nav className="ms-auto align-items-lg-center gap-lg-1">
                        <Nav.Link as={Link} to="/">Home</Nav.Link>
                        <Nav.Link as={Link} to="/search">Search</Nav.Link>
                        <Nav.Link as={Link} to="/login" className="nav-login-btn">
                            Login
                        </Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};
