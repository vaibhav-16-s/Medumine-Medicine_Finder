import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

export const Footer = () => {
    return (
        <footer className="site-footer">
            <Container>
                <Row className="align-items-center">
                    <Col md={6} className="text-center text-md-start mb-2 mb-md-0">
                        <span className="fw-semibold text-primary">MeduMine</span>
                        <span className="mx-2 text-muted">&mdash;</span>
                        <span>Smart Medicine Management</span>
                    </Col>
                    <Col md={6} className="text-center text-md-end text-muted small">
                        &copy; {new Date().getFullYear()} MeduMine. All rights reserved.
                    </Col>
                </Row>
            </Container>
        </footer>
    );
};
