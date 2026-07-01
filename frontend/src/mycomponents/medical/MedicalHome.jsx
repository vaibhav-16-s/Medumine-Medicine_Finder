import { useNavigate } from "react-router-dom";
import { MedicalNav } from "./MedicalNav";
import { PageLayout } from '../shared/PageLayout';
import { PageHeader } from '../shared/PageHeader';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';
import { useEffect } from "react";
import axios from "axios";

const dashboardLinks = [
    { to: '/medicinereg', icon: 'bi-plus-circle', color: 'teal', title: 'Add Medicine', desc: 'Register a new medicine to your inventory' },
    { to: '/show_all_medicines', icon: 'bi-capsule', color: 'green', title: 'View Inventory', desc: 'Browse and manage all your medicines' },
];

export const MedicalHome = () => {
    const navigate = useNavigate();

    useEffect(() => {
        handleVerifyAndUpload();
    }, []);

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
            <PageHeader
                title="Pharmacy Dashboard"
                subtitle="Manage your medicine inventory and store operations"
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
