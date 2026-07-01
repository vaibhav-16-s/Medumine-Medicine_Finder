import axios from "axios";
import { useState, useEffect } from "react";
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { toast } from 'react-toastify';
import { useNavigate, useParams, Link } from "react-router-dom";
import { MedicalNav } from "./MedicalNav";
import { PageLayout } from '../shared/PageLayout';
import { PageHeader } from '../shared/PageHeader';

export const EditMedicine = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [medicineName, setmedicineName] = useState("");
    const [medicineType, setMedicineType] = useState("");
    const [medicineLicense, setMedicineLicense] = useState("");
    const [medicineCompany, setMedicineCompany] = useState("");
    const [medicineDesc, setMedicineDesc] = useState("");
    const [medicinePurpose, setMedicinePurpose] = useState("");
    const [medicinePrice, setMedicinePrice] = useState("");

    useEffect(() => {
        handleVerifyAndUpload();
        fetchMedicinedetails();
    }, []);

    const handleVerifyAndUpload = async () => {
        try {
            const response = await axios.get("http://localhost:5000/isUser");
            let data = await response.data;
            if (!data.usertype || data.usertype === "No User" || data.usertype !== "Medical") {
                navigate("/autherror", { replace: true });
            }
        } catch (error) { console.log(error); }
    };

    const fetchMedicinedetails = async () => {
        const response = await axios.post('http://localhost:5000/fetchmedicinedetails', { id });
        setmedicineName(response.data.Name);
        setMedicineType(response.data.Type);
        setMedicineLicense(response.data.License);
        setMedicineCompany(response.data.Company);
        setMedicineDesc(response.data.Desc);
        setMedicinePurpose(response.data.Purpose);
        setMedicinePrice(response.data.Price);
    };

    const saveChanges = async (e) => {
        e.preventDefault();
        const response = await axios.post('http://localhost:5000/savemedicinechanges', {
            medicineCompany, medicineName, medicinePurpose, medicineLicense,
            medicineType, medicineDesc, medicinePrice, id
        });
        if (response.data) {
            toast.success("Medicine updated successfully!");
        }
    };

    return (
        <PageLayout nav={<MedicalNav />}>
            <PageHeader title="Edit Medicine" subtitle={`Editing: ${medicineName || id}`} />
            <Card className="form-card">
                <Card.Body>
                    <Form onSubmit={saveChanges}>
                        <Form.Group className="mb-3">
                            <Form.Label>Medicine ID</Form.Label>
                            <Form.Control readOnly value={id} />
                        </Form.Group>
                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Name</Form.Label>
                                    <Form.Control value={medicineName} onChange={(e) => setmedicineName(e.target.value)} />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Type</Form.Label>
                                    <Form.Control value={medicineType} onChange={(e) => setMedicineType(e.target.value)} />
                                </Form.Group>
                            </Col>
                        </Row>
                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>License</Form.Label>
                                    <Form.Control value={medicineLicense} onChange={(e) => setMedicineLicense(e.target.value)} />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Company</Form.Label>
                                    <Form.Control value={medicineCompany} onChange={(e) => setMedicineCompany(e.target.value)} />
                                </Form.Group>
                            </Col>
                        </Row>
                        <Form.Group className="mb-3">
                            <Form.Label>Purpose</Form.Label>
                            <Form.Control value={medicinePurpose} onChange={(e) => setMedicinePurpose(e.target.value)} />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Description</Form.Label>
                            <Form.Control as="textarea" rows={3} value={medicineDesc} onChange={(e) => setMedicineDesc(e.target.value)} />
                        </Form.Group>
                        <Form.Group className="mb-4">
                            <Form.Label>Price (Rs.)</Form.Label>
                            <Form.Control value={medicinePrice} onChange={(e) => setMedicinePrice(e.target.value)} />
                        </Form.Group>
                        <div className="d-flex gap-2">
                            <Button type="submit" variant="primary">Save Changes</Button>
                            <Button as={Link} to="/show_all_medicines" variant="outline-secondary">Cancel</Button>
                        </div>
                    </Form>
                </Card.Body>
            </Card>
        </PageLayout>
    );
};
