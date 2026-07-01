import axios from "axios";
import { useEffect, useState } from "react";
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { toast } from 'react-toastify';
import { useNavigate } from "react-router-dom";
import { AdminNav } from "./AdminNav";
import { PageLayout } from '../shared/PageLayout';
import { PageHeader } from '../shared/PageHeader';

export const UpdatePass = () => {
    const [pass, setPass] = useState("");
    const [cPass, setCPass] = useState("");
    const [email, setEmail] = useState("");
    const [errors, setErrors] = useState({ pass: "", cPass: "" });
    const navigate = useNavigate();

    useEffect(() => { handleVerifyAndUpload(); fetchPass(); }, []);

    const handleVerifyAndUpload = async () => {
        try {
            const response = await axios.get("http://localhost:5000/isUser");
            let data = await response.data;
            if (!data.usertype || data.usertype === "No User" || data.usertype !== "Admin") {
                navigate("/autherror", { replace: true });
            }
        } catch (error) { console.log(error); }
    };

    const fetchPass = async () => {
        try {
            const response = await axios.post("http://localhost:5000/fetchpass");
            setEmail(response.data.email);
        } catch (error) { console.log(error); }
    };

    const validatePassword = () => {
        if (!pass) return "Password is required.";
        if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(pass)) {
            return "Password must contain at least 8 characters, one uppercase, one lowercase, one number and one special character.";
        }
        return "";
    };

    const validateConfirm = () => {
        if (!cPass) return "Please confirm your password.";
        if (pass !== cPass) return "Passwords do not match.";
        return "";
    };

    const validateForm = () => {
        const newErrors = { pass: validatePassword(), cPass: validateConfirm() };
        setErrors(newErrors);
        return Object.values(newErrors).every(error => error === "");
    };

    const saveChanges = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;
        try {
            const response = await axios.post("http://localhost:5000/changepass", { pass });
            if (response.data) {
                toast.success("Password updated successfully!");
                setPass(""); setCPass("");
                setErrors({ pass: "", cPass: "" });
            }
        } catch (error) {
            console.log(error);
            toast.error("Something went wrong.");
        }
    };

    return (
        <PageLayout nav={<AdminNav />}>
            <PageHeader title="Update Password" subtitle="Change your account password" />
            <Card className="form-card auth-card">
                <Card.Body>
                    <Form onSubmit={saveChanges}>
                        <Form.Group className="mb-3">
                            <Form.Label>Email</Form.Label>
                            <Form.Control readOnly type="email" value={email} />
                        </Form.Group>
                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>New Password</Form.Label>
                                    <Form.Control type="password" value={pass} onChange={(e) => { setPass(e.target.value); setErrors({ ...errors, pass: "" }); }} />
                                    {errors.pass && <div className="form-error">{errors.pass}</div>}
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Confirm Password</Form.Label>
                                    <Form.Control type="password" value={cPass} onChange={(e) => { setCPass(e.target.value); setErrors({ ...errors, cPass: "" }); }} />
                                    {errors.cPass && <div className="form-error">{errors.cPass}</div>}
                                </Form.Group>
                            </Col>
                        </Row>
                        <Button type="submit" variant="primary">Save Changes</Button>
                    </Form>
                </Card.Body>
            </Card>
        </PageLayout>
    );
};
