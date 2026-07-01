import axios from "axios";
import { useEffect } from "react";
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from "react-router-dom";
import { HomeNav } from "./HomeNav";
import { PageLayout } from '../shared/PageLayout';

const Logout = () => {
    useEffect(() => {
        handleLogout();
    }, []);

    const handleLogout = async () => {
        try {
            await axios.get("http://localhost:5000/logout");
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <PageLayout nav={<HomeNav />}>
            <Card className="form-card auth-card">
                <Card.Body className="success-card">
                    <div className="success-icon">
                        <i className="bi bi-check-lg"></i>
                    </div>
                    <h4 className="fw-semibold mb-2">Logged Out Successfully</h4>
                    <p className="text-muted mb-4">You have been safely signed out of your account.</p>
                    <div className="d-flex gap-2 justify-content-center">
                        <Button as={Link} to="/login" variant="primary">Sign In Again</Button>
                        <Button as={Link} to="/" variant="outline-secondary">Go Home</Button>
                    </div>
                </Card.Body>
            </Card>
        </PageLayout>
    );
};

export default Logout;
