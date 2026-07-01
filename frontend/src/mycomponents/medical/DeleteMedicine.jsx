import axios from "axios";
import { useState, useEffect } from "react";
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { toast } from 'react-toastify';
import { useNavigate, useParams, Link } from "react-router-dom";
import { MedicalNav } from "./MedicalNav";
import { PageLayout } from '../shared/PageLayout';
import { PageHeader } from '../shared/PageHeader';

export const DeleteMedicine = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [medicineName, setMedicineName] = useState("");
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
        setMedicineName(response.data.Name);
        setMedicineType(response.data.Type);
        setMedicineLicense(response.data.License);
        setMedicineCompany(response.data.Company);
        setMedicineDesc(response.data.Desc);
        setMedicinePurpose(response.data.Purpose);
        setMedicinePrice(response.data.Price);
    };

    const deleteMedicine = async () => {
        if (!window.confirm("Are you sure you want to delete this medicine? This action cannot be undone.")) return;
        const response = await axios.post('http://localhost:5000/deletemedicine', { id });
        if (response.data) {
            toast.success("Medicine deleted successfully!");
            setTimeout(() => navigate("/show_all_medicines", { replace: true }), 1000);
        }
    };

    return (
        <PageLayout nav={<MedicalNav />}>
            <PageHeader title="Delete Medicine" subtitle="Review medicine details before deleting" />
            <Card className="form-card">
                <Card.Body>
                    <div className="delete-warning">
                        <strong><i className="bi bi-exclamation-triangle me-2"></i>Warning:</strong> This will permanently remove the medicine from your inventory.
                    </div>
                    <Form>
                        <Form.Group className="mb-3">
                            <Form.Label>Medicine ID</Form.Label>
                            <Form.Control readOnly value={id} />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Name</Form.Label>
                            <Form.Control readOnly value={medicineName} />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Type</Form.Label>
                            <Form.Control readOnly value={medicineType} />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>License</Form.Label>
                            <Form.Control readOnly value={medicineLicense} />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Company</Form.Label>
                            <Form.Control readOnly value={medicineCompany} />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Purpose</Form.Label>
                            <Form.Control readOnly value={medicinePurpose} />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Description</Form.Label>
                            <Form.Control readOnly as="textarea" rows={2} value={medicineDesc} />
                        </Form.Group>
                        <Form.Group className="mb-4">
                            <Form.Label>Price (Rs.)</Form.Label>
                            <Form.Control readOnly value={medicinePrice} />
                        </Form.Group>
                        <div className="d-flex gap-2">
                            <Button variant="danger" onClick={deleteMedicine}>
                                <i className="bi bi-trash me-1"></i> Delete Medicine
                            </Button>
                            <Button as={Link} to="/show_all_medicines" variant="outline-secondary">Cancel</Button>
                        </div>
                    </Form>
                </Card.Body>
            </Card>
        </PageLayout>
    );
};
