import { useEffect, useState } from "react";
import axios from "axios";
import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link, useNavigate } from "react-router-dom";
import { AdminNav } from "./AdminNav";
import { PageLayout } from '../shared/PageLayout';
import { PageHeader } from '../shared/PageHeader';
import { LoadingSpinner } from '../shared/LoadingSpinner';

export const ShowMedical = () => {
    const [medData, setMedData] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchMedicals();
        handleVerifyAndUpload();
    }, []);

    const fetchMedicals = async () => {
        try {
            const response = await axios.get('http://localhost:5000/show_all_medicals');
            setMedData(response.data);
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

            if (!data.usertype || data.usertype === "No User" || data.usertype !== "Admin") {
                navigate("/autherror", { replace: true });
            }
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <PageLayout nav={<AdminNav />}>
            <PageHeader title="Medical Stores" subtitle="View and manage all registered pharmacies" />
            {loading ? (
                <LoadingSpinner />
            ) : medData.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-state-icon"><i className="bi bi-shop"></i></div>
                    <h5>No stores registered yet</h5>
                    <p>Register your first medical store to get started.</p>
                    <Button as={Link} to="/medicalregistration" variant="primary">Register Store</Button>
                </div>
            ) : (
                <Card className="data-card">
                    <Card.Body className="p-0">
                        <div className="table-responsive">
                            <Table className="data-table mb-0" hover>
                                <thead>
                                    <tr>
                                        <th>Store</th>
                                        <th>Owner</th>
                                        <th>License</th>
                                        <th>Contact</th>
                                        <th>Email</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {medData.map((item) => (
                                        <tr key={item.Email}>
                                            <td>
                                                <strong>{item.StoreName}</strong>
                                                <div className="small text-muted">{item.Address}</div>
                                            </td>
                                            <td>{item.Owner}</td>
                                            <td>{item.License}</td>
                                            <td>{item.Contact}</td>
                                            <td>{item.Email}</td>
                                            <td>
                                                <Button as={Link} to={`/edit_medical/${item.Email}`} variant="outline-primary" size="sm" className="me-1">
                                                    <i className="bi bi-pencil"></i>
                                                </Button>
                                                <Button as={Link} to={`/delete_medical/${item.Email}`} variant="outline-danger" size="sm">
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
