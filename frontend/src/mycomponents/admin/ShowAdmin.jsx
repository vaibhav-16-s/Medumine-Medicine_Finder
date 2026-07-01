import { useEffect, useState } from "react";
import axios from "axios";
import Table from 'react-bootstrap/Table';
import Card from 'react-bootstrap/Card';
import { useNavigate } from "react-router-dom";
import { AdminNav } from "./AdminNav";
import { PageLayout } from '../shared/PageLayout';
import { PageHeader } from '../shared/PageHeader';
import { LoadingSpinner } from '../shared/LoadingSpinner';

export const ShowAdmin = () => {
    const [adminData, setAdminData] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchAdmins();
        handleVerifyAndUpload();
    }, []);

    const fetchAdmins = async () => {
        try {
            const response = await axios.get('http://localhost:5000/show_all_admin');
            setAdminData(response.data);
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
            <PageHeader title="Administrators" subtitle="All registered admin accounts" />
            {loading ? (
                <LoadingSpinner />
            ) : adminData.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-state-icon"><i className="bi bi-people"></i></div>
                    <h5>No admins found</h5>
                </div>
            ) : (
                <Card className="data-card">
                    <Card.Body className="p-0">
                        <div className="table-responsive">
                            <Table className="data-table mb-0" hover>
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Address</th>
                                        <th>Contact</th>
                                        <th>Email</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {adminData.map((item, index) => (
                                        <tr key={index}>
                                            <td><strong>{item.name}</strong></td>
                                            <td>{item.address}</td>
                                            <td>{item.contact}</td>
                                            <td>{item.email}</td>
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
