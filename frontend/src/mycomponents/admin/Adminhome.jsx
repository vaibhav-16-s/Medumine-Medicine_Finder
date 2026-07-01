import { useEffect } from "react";
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';
import { AdminNav } from "./AdminNav";
import { PageLayout } from '../shared/PageLayout';
import { PageHeader } from '../shared/PageHeader';
import axios from "axios";
import { useNavigate } from "react-router-dom";

const dashboardLinks = [
    { to: '/adminregistration', icon: 'bi-person-plus', color: 'teal', title: 'Register Admin', desc: 'Add a new administrator account' },
    { to: '/show_all_admin', icon: 'bi-people', color: 'blue', title: 'View Admins', desc: 'Browse all registered admins' },
    { to: '/medicalregistration', icon: 'bi-shop', color: 'green', title: 'Register Store', desc: 'Onboard a new medical store' },
    { to: '/show_all_medicals', icon: 'bi-building', color: 'amber', title: 'View Stores', desc: 'Manage all medical stores' },
    { to: '/update_pass', icon: 'bi-key', color: 'teal', title: 'Update Password', desc: 'Change your account password' },
];

export const AdminHome = () => {
    const navigate = useNavigate();

    useEffect(() => {
        handleVerifyAndUpload();
    }, []);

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
            <PageHeader
                title="Admin Dashboard"
                subtitle="Manage administrators, medical stores, and your account"
            />
            <Row className="g-3">
                {dashboardLinks.map((item) => (
                    <Col key={item.to} sm={6} lg={4}>
                        <Link to={item.to} className="dashboard-card">
                            <Card className="h-100 border-0">
                                <Card.Body>
                                    <div className={`dashboard-icon ${item.color}`}>
                                        <i className={`bi ${item.icon}`}></i>
                                    </div>
                                    <h5 className="fw-semibold mb-1">{item.title}</h5>
                                    <p className="text-muted small mb-0">{item.desc}</p>
                                </Card.Body>
                            </Card>
                        </Link>
                    </Col>
                ))}
            </Row>
        </PageLayout>
    );
};
