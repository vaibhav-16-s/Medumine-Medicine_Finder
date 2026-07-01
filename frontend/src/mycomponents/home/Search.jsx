import { useState } from 'react';
import axios from 'axios';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Badge from 'react-bootstrap/Badge';
import Alert from 'react-bootstrap/Alert';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import InputGroup from 'react-bootstrap/InputGroup';
import Spinner from 'react-bootstrap/Spinner';
import { HomeNav } from './HomeNav';
import { PageLayout } from '../shared/PageLayout';
import { PageHeader } from '../shared/PageHeader';

export const Search = () => {
    const [search, setSearch] = useState('');
    const [med, setMed] = useState([]);
    const [ajax,setsjax]=useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);

    const searchMed = async (e) => {
        e?.preventDefault();
        if (!search.trim()) {
            setError('Please enter a medicine name or keyword to search.');
            setMed([]);
            setSearched(false);
            return;
        }
        setLoading(true);
        setError('');
        try {
            const response = await axios.post('http://localhost:5000/searchMed', { search: search.trim() });
            if (response.data.length === 0) {
                setError('No medicines found matching your search. Try a different keyword.');
                setMed([]);
            } else {
                setMed(response.data);
            }
            setSearched(true);
        } catch {
            setError('Unable to search right now. Please try again.');
            setMed([]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <PageLayout nav={<HomeNav />}>
            <PageHeader
                title="Search Medicines"
                subtitle="Find medicines by name, type, company, or purpose"
            />

            <Card className="form-card mb-4">
                <Card.Body>
                    <Form onSubmit={searchMed}>
                        <InputGroup size="lg">
                            <InputGroup.Text className="bg-white">
                                <i className="bi bi-search text-primary"></i>
                            </InputGroup.Text>
                            <Form.Control
                                type="text"
                                placeholder="e.g. Paracetamol, cough syrup, pain relief..."
                                value={search}
                                onChange={(e) => {
                                    setSearch(e.target.value);
                                    setError('');
                                }}
                            />
                            <Button type="submit" variant="primary" disabled={loading}>
                                {loading ? (
                                    <>
                                        <Spinner animation="border" size="sm" className="me-2" />
                                        Searching...
                                    </>
                                ) : (
                                    'Search'
                                )}
                            </Button>
                        </InputGroup>
                    </Form>
                </Card.Body>
            </Card>

            {error && <Alert variant="warning">{error}</Alert>}

            {loading && (
                <div className="loading-spinner">
                    <Spinner animation="border" variant="primary" />
                </div>
            )}

            {!loading && searched && med.length > 0 && (
                <p className="text-muted mb-3">
                    Found <strong>{med.length}</strong> result{med.length !== 1 ? 's' : ''} for &ldquo;{search}&rdquo;
                </p>
            )}

            <Row className="g-3">
                {med.map((item) => (
                    <Col key={item._id} md={6} lg={4}>
                        <Card className="medicine-card h-100">
                            <Card.Body>
                                <div className="d-flex justify-content-between align-items-start mb-2">
                                    <Card.Title className="h5 mb-0">{item.Name}</Card.Title>
                                    <Badge bg="light" text="dark" className="medicine-type-badge">
                                        {item.Type}
                                    </Badge>
                                </div>
                                <Card.Subtitle className="text-muted small mb-2">
                                    <i className="bi bi-building me-1"></i>
                                    {item.Company}
                                </Card.Subtitle>
                                <p className="small mb-2">
                                    <strong>Purpose:</strong> {item.Purpose}
                                </p>
                                {item.Desc && (
                                    <p className="small text-muted mb-3">{item.Desc}</p>
                                )}
                                {item.store && item.store.length > 0 && (
                                    <div className="store-list mb-3">
                                        {item.store.map((st) => (
                                            <div key={st._id} className="store-item">
                                                <div className="fw-semibold small">
                                                    <i className="bi bi-geo-alt me-1 text-primary"></i>
                                                    {st.StoreName}
                                                </div>
                                                <div className="small text-muted">{st.Address}</div>
                                                <div className="small text-muted">
                                                    <i className="bi bi-telephone me-1"></i>
                                                    {st.Contact}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                                <div className="medicine-price">Rs. {item.Price}</div>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>

            {!loading && searched && med.length === 0 && !error && (
                <div className="empty-state">
                    <div className="empty-state-icon">
                        <i className="bi bi-capsule"></i>
                    </div>
                    <h5>No results found</h5>
                    <p>Try searching with a different medicine name or keyword.</p>
                </div>
            )}
        </PageLayout>
    );
};
