import { useState, useEffect } from "react";
import axios from 'axios';
import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Badge from 'react-bootstrap/Badge';
import { Link, useNavigate } from "react-router-dom";
import { MedicalNav } from "./MedicalNav";
import { PageLayout } from '../shared/PageLayout';
import { PageHeader } from '../shared/PageHeader';
import { LoadingSpinner } from '../shared/LoadingSpinner';

export const ShowMedicine = () => {
    const [medicineData, setMedicineData] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchMedicine();
        handleVerifyAndUpload();
    }, []);

    const fetchMedicine = async () => {
        try {
            const response = await axios.get('http://localhost:5000/show_all_medicines');
            setMedicineData(response.data);
        } catch (e) {
            console.log(e);
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyAndUpload = async () => {
        try {
            const response = await axios.get("http://localhost:5000/isUser");
            let data = await response.data;

            if (!data.usertype || data.usertype === "No User" || data.usertype !== "Medical") {
                navigate("/autherror", { replace: true });
            }
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <PageLayout nav={<MedicalNav />}>
            <PageHeader title="Medicine Inventory" subtitle="View and manage all medicines in your store" />
            {loading ? (
                <LoadingSpinner />
            ) : medicineData.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-state-icon"><i className="bi bi-capsule"></i></div>
                    <h5>No medicines in inventory</h5>
                    <p>Add your first medicine to start building your catalog.</p>
                    <Button as={Link} to="/medicinereg" variant="primary">Add Medicine</Button>
                </div>
            ) : (
                <Card className="data-card">
                    <Card.Body className="p-0">
                        <div className="table-responsive">
                            <Table className="data-table mb-0" hover>
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Type</th>
                                        <th>Company</th>
                                        <th>Purpose</th>
                                        <th>Price</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {medicineData.map((item) => (
                                        <tr key={item._id}>
                                            <td><strong>{item.Name}</strong></td>
                                            <td><Badge bg="light" text="dark">{item.Type}</Badge></td>
                                            <td>{item.Company}</td>
                                            <td className="small">{item.Purpose}</td>
                                            <td className="fw-semibold text-primary">Rs. {item.Price}</td>
                                            <td>
                                                <Button as={Link} to={`/edit_medicine/${item._id}`} variant="outline-primary" size="sm" className="me-1">
                                                    <i className="bi bi-pencil"></i>
                                                </Button>
                                                <Button as={Link} to={`/delete_medicine/${item._id}`} variant="outline-danger" size="sm">
                                                    <i className="bi bi-trash"></i>
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                        </div>
                    </Card.Body>
                </Card>
            )}
        </PageLayout>
    );
};
