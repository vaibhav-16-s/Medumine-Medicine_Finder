import { Link } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { HomeNav } from './HomeNav';
import { PageLayout } from '../shared/PageLayout';

const features = [
    {
        icon: 'bi-search',
        title: 'Find Medicines Fast',
        desc: 'Search by name, type, or purpose and discover nearby pharmacies that carry them.',
    },
    {
        icon: 'bi-shop',
        title: 'Pharmacy Management',
        desc: 'Medical stores can register, manage inventory, and keep medicine details up to date.',
    },
    {
        icon: 'bi-shield-check',
        title: 'Secure Access',
        desc: 'Role-based dashboards for admins and pharmacy staff keep your data protected.',
    },
];

const Home = () => {
    return (
        <PageLayout nav={<HomeNav />} fluid>
            <section className="hero-section">
                <Container>
                    <Row className="align-items-center">
                        <Col lg={7}>
                            <h1>Smart Medicine Management, Simplified</h1>
                            <p className="lead">
                                MeduMine connects patients with pharmacies. Search medicines, compare prices,
                                and find stores near you — all in one place.
                            </p>
                            <div className="hero-cta d-flex flex-wrap gap-2">
                                <Button as={Link} to="/search" variant="light" size="lg">
                                    <i className="bi bi-search me-2"></i>
                                    Search Medicines
                                </Button>
                                <Button as={Link} to="/login" variant="outline-light" size="lg">
                                    <i className="bi bi-box-arrow-in-right me-2"></i>
                                    Staff Login
                                </Button>
                            </div>
                        </Col>
                        <Col lg={5} className="d-none d-lg-block text-center">
                            <div className="hero-visual">
                                <i className="bi bi-heart-pulse"></i>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>

            <Container>
                <Row className="text-center mb-4">
                    <Col>
                        <h2 className="fw-bold section-title">Why MeduMine?</h2>
                        <p className="text-muted">Everything you need for medicine discovery and pharmacy operations</p>
                    </Col>
                </Row>
                <Row className="g-4 mb-5">
                    {features.map((f) => (
                        <Col key={f.title} md={4}>
                            <div className="feature-card h-100">
                                <div className="feature-icon">
                                    <i className={`bi ${f.icon}`}></i>
                                </div>
                                <h5 className="fw-semibold mb-2">{f.title}</h5>
                                <p className="text-muted mb-0">{f.desc}</p>
                            </div>
                        </Col>
                    ))}
                </Row>

                <Card className="cta-banner border-0 mb-2">
                    <Card.Body className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-3 py-4 px-4">
                        <div>
                            <h4 className="fw-semibold mb-1">Ready to find your medicine?</h4>
                            <p className="text-muted mb-0">Start searching our catalog of medicines and nearby stores.</p>
                        </div>
                        <Button as={Link} to="/search" variant="primary" size="lg" className="flex-shrink-0">
                            Get Started
                        </Button>
                    </Card.Body>
                </Card>
            </Container>
        </PageLayout>
    );
};

export default Home;
