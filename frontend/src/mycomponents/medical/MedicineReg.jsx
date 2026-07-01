import { useEffect, useState } from 'react';
import axios from 'axios';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { toast } from 'react-toastify';
import { MedicalNav } from './MedicalNav';
import { PageLayout } from '../shared/PageLayout';
import { PageHeader } from '../shared/PageHeader';
import { useNavigate } from 'react-router-dom';

export const MedicineReg = () => {
    const [medicineName, setMedicineName] = useState("");
    const [medicineType, setMedicineType] = useState("");
    const [medicineLicense, setMedicineLicense] = useState("");
    const [medicineCompany, setMedicineCompany] = useState("");
    const [medicineDesc, setMedicineDesc] = useState("");
    const [medicinePurpose, setMedicinePurpose] = useState("");
    const [medicinePrice, setMedicinePrice] = useState("");
    const navigate = useNavigate();

    useEffect(() => { handleVerifyAndUpload(); }, []);

    const handleVerifyAndUpload = async () => {
        try {
            const response = await axios.get("http://localhost:5000/isUser");
            let data = await response.data;
            if (!data.usertype || data.usertype === "No User" || data.usertype !== "Medical") {
                navigate("/autherror", { replace: true });
            }
        } catch (error) { console.log(error); }
    };

    const addMedicine = async (e) => {
        e.preventDefault();
        if (!medicineName || !medicineType || !medicineLicense) {
            toast.error("Please fill in all required fields.");
            return;
        }
        const response = await axios.post('http://localhost:5000/medicine_registration', {
            medicineName, medicineDesc, medicineLicense, medicinePurpose,
            medicineCompany, medicineType, medicinePrice
        });
        if (response.data) {
            toast.success("Medicine registered successfully!");
            setMedicineDesc(""); setMedicineLicense(""); setMedicinePrice("");
            setMedicineCompany(""); setMedicineName(""); setMedicineType(""); setMedicinePurpose("");
        }
    };

    return (
        <PageLayout nav={<MedicalNav />}>
            <PageHeader title="Add Medicine" subtitle="Register a new medicine to your inventory" />
            <Card className="form-card">
                <Card.Body>
                    <Form onSubmit={addMedicine}>
                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Medicine Name</Form.Label>
                                    <Form.Control value={medicineName} onChange={(e) => setMedicineName(e.target.value)} />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Type</Form.Label>
                                    <Form.Control value={medicineType} onChange={(e) => setMedicineType(e.target.value)} placeholder="e.g. Tablet, Syrup" />
                                </Form.Group>
                            </Col>
                        </Row>
                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>License Number</Form.Label>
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
                        <Button type="submit" variant="primary">Register Medicine</Button>
                    </Form>
                </Card.Body>
            </Card>
        </PageLayout>
    );
};
