import { useEffect, useState } from "react";
import axios from 'axios';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { toast } from 'react-toastify';
import { useNavigate, useParams, Link } from "react-router-dom";
import { AdminNav } from "./AdminNav";
import { PageLayout } from '../shared/PageLayout';
import { PageHeader } from '../shared/PageHeader';

export const DeleteMedical = () => {
    const { id } = useParams();
    const [storeName, setStoreName] = useState("");
    const [owner, setOwner] = useState("");
    const [license, setLicense] = useState("");
    const [address, setAddress] = useState("");
    const [contact, setContact] = useState("");
    const [email, setEmail] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        fetchDetails();
        handleVerifyAndUpload();
    }, []);

    const fetchDetails = async () => {
        const response = await axios.post('http://localhost:5000/get_medical/', { id });
        let result = response.data;
        if (result) {
            setStoreName(result.StoreName);
            setOwner(result.Owner);
            setLicense(result.License);
            setAddress(result.Address);
            setContact(result.Contact);
            setEmail(result.Email);
        }
    };

    const handleVerifyAndUpload = async () => {
        try {
            const response = await axios.get("http://localhost:5000/isUser");
            let data = await response.data;
            if (!data.usertype || data.usertype === "No User" || data.usertype !== "Admin") {
                navigate("/autherror", { replace: true });
            }
        } catch (error) { console.log(error); }
    };

    const deleteMedical = async () => {
        if (!window.confirm("Are you sure you want to delete this medical store? This action cannot be undone.")) return;
        const response = await axios.post('http://localhost:5000/delete_medical', { id });
        if (response.data) {
            toast.success("Store deleted successfully!");
            setTimeout(() => navigate("/show_all_medicals", { replace: true }), 1000);
        }
    };

    return (
        <PageLayout nav={<AdminNav />}>
            <PageHeader title="Delete Medical Store" subtitle="Review store details before deleting" />
            <Card className="form-card">
                <Card.Body>
                    <div className="delete-warning">
                        <strong><i className="bi bi-exclamation-triangle me-2"></i>Warning:</strong> This will permanently remove the store and cannot be undone.
                    </div>
                    <Form>
                        <Form.Group className="mb-3">
                            <Form.Label>Store Name</Form.Label>
                            <Form.Control readOnly value={storeName} />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Owner</Form.Label>
                            <Form.Control readOnly value={owner} />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>License</Form.Label>
                            <Form.Control readOnly value={license} />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Address</Form.Label>
                            <Form.Control readOnly value={address} />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Contact</Form.Label>
                            <Form.Control readOnly value={contact} />
                        </Form.Group>
                        <Form.Group className="mb-4">
                            <Form.Label>Email</Form.Label>
                            <Form.Control readOnly value={email} />
                        </Form.Group>
                        <div className="d-flex gap-2">
                            <Button variant="danger" onClick={deleteMedical}>
                                <i className="bi bi-trash me-1"></i> Delete Store
                            </Button>
                            <Button as={Link} to="/show_all_medicals" variant="outline-secondary">Cancel</Button>
                        </div>
                    </Form>
                </Card.Body>
            </Card>
        </PageLayout>
    );
};
