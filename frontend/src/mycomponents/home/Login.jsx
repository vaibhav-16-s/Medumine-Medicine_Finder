import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Alert from 'react-bootstrap/Alert';
import { HomeNav } from "./HomeNav";
import { PageLayout } from '../shared/PageLayout';
import { PageHeader } from '../shared/PageHeader';

export const Login = () => {
    const [email, setEmail] = useState("");
    const [pass, setPass] = useState("");
    const [res, setRes] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleemployee = async (e) => {
        e.preventDefault();
        if (email === "" || pass === "") {
            setRes("Please enter both email and password.");
            return;
        }
        setLoading(true);
        setRes("");
        try {
            const response = await axios.post('http://localhost:5000/loginUser', { email, pass });
            let result = response.data;

            if (result === null) {
                setRes("Invalid email and/or password.");
            } else if (result.error === 'Invalid user') {
                setRes("Either email or password is incorrect.");
            } else {
                let ut = result.usertype;
                if (ut === "Admin") {
                    navigate('/adminhome', { replace: true });
                } else if (ut === "Medical") {
                    navigate('/medicalhome', { replace: true });
                } else {
                    setRes("Contact your administrator for access.");
                }
            }
        } catch {
            setRes("Unable to connect. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <PageLayout nav={<HomeNav />}>
            <PageHeader title="Welcome back" subtitle="Sign in to access your Medumine dashboard" />
            <Card className="form-card auth-card">
                <Card.Body>
                    <Form onSubmit={handleemployee}>
                        <Form.Group className="mb-3">
                            <Form.Label>Email address</Form.Label>
                            <Form.Control
                                type="email"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </Form.Group>
                        <Form.Group className="mb-4">
                            <Form.Label>Password</Form.Label>
                            <Form.Control
                                type="password"
                                placeholder="Enter your password"
                                value={pass}
                                onChange={(e) => setPass(e.target.value)}
                            />
                        </Form.Group>
                        {res && <Alert variant="danger" className="py-2">{res}</Alert>}
                        <Button type="submit" variant="primary" className="w-100" disabled={loading}>
                            {loading ? 'Signing in...' : 'Sign In'}
                        </Button>
                    </Form>
                </Card.Body>
            </Card>
        </PageLayout>
    );
};
