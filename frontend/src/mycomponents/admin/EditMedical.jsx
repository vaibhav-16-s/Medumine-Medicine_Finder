import axios from "axios";
import { useEffect, useState } from "react";
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { toast } from 'react-toastify';
import { useNavigate, useParams, Link } from "react-router-dom";
import { AdminNav } from "./AdminNav";
import { PageLayout } from '../shared/PageLayout';
import { PageHeader } from '../shared/PageHeader';

export const EditMedical = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [storeName, setStoreName] = useState("");
    const [owner, setOwner] = useState("");
    const [license, setLicense] = useState("");
    const [address, setAddress] = useState("");
    const [contact, setContact] = useState("");
    const [email, setEmail] = useState("");

    useEffect(() => {
        handleVerifyAndUpload();
        fetchMedical();
    }, []);

    const handleVerifyAndUpload = async () => {
        try {
            const response = await axios.get("http://localhost:5000/isUser");
            let data = await response.data;
            if (!data.usertype || data.usertype === "No User" || data.usertype !== "Admin") {
                navigate("/autherror", { replace: true });
            }
        } catch (error) { console.log(error); }
    };

    const fetchMedical = async () => {
        const response = await axios.post('http://localhost:5000/get_medical', { id });
        setOwner(response.data.Owner);
        setStoreName(response.data.StoreName);
        setLicense(response.data.License);
        setAddress(response.data.Address);
        setContact(response.data.Contact);
        setEmail(response.data.Email);
    };

    const saveChanges = async (e) => {
        e.preventDefault();
        const response = await axios.post('http://localhost:5000/update_medical', { owner, license, address, email, contact, storeName });
        if (response.data) {
            toast.success("Store updated successfully!");
        }
    };

    return (
        <PageLayout nav={<AdminNav />}>
            <PageHeader title="Edit Medical Store" subtitle={`Editing store: ${storeName || id}`} />
            <Card className="form-card">
                <Card.Body>
                    <Form onSubmit={saveChanges}>
                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Store Name</Form.Label>
                                    <Form.Control value={storeName} onChange={(e) => setStoreName(e.target.value)} />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Owner Name</Form.Label>
                                    <Form.Control value={owner} onChange={(e) => setOwner(e.target.value)} />
                                </Form.Group>
                            </Col>
                        </Row>
                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>License Number</Form.Label>
                                    <Form.Control value={license} onChange={(e) => setLicense(e.target.value)} />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Contact</Form.Label>
                                    <Form.Control value={contact} onChange={(e) => setContact(e.target.value)} />
                                </Form.Group>
                            </Col>
                        </Row>
                        <Form.Group className="mb-3">
                            <Form.Label>Address</Form.Label>
                            <Form.Control value={address} onChange={(e) => setAddress(e.target.value)} />
                        </Form.Group>
                        <Form.Group className="mb-4">
                            <Form.Label>Email</Form.Label>
                            <Form.Control value={email} onChange={(e) => setEmail(e.target.value)} />
                        </Form.Group>
                        <div className="d-flex gap-2">
                            <Button type="submit" variant="primary">Save Changes</Button>
                            <Button as={Link} to="/show_all_medicals" variant="outline-secondary">Cancel</Button>
                        </div>
                    </Form>
                </Card.Body>
            </Card>
        </PageLayout>
    );
};
