import { useState, useEffect } from "react";
import axios from 'axios';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { toast } from 'react-toastify';
import { AdminNav } from "./AdminNav";
import { PageLayout } from '../shared/PageLayout';
import { PageHeader } from '../shared/PageHeader';
import { useNavigate } from "react-router-dom";

export const MedicalReg = () => {
    const [storeName, setStoreName] = useState("");
    const [owner, setOwner] = useState("");
    const [license, setLicense] = useState("");
    const [address, setAddress] = useState("");
    const [contact, setContact] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirm, setConfirm] = useState("");
    const [errors, setErrors] = useState({
        storeName: "", owner: "", license: "", address: "", contact: "", email: "", password: "", confirm: ""
    });
    const navigate = useNavigate();

    useEffect(() => { handleVerifyAndUpload(); }, []);

    const handleVerifyAndUpload = async () => {
        try {
            const response = await axios.get("http://localhost:5000/isUser");
            let data = response.data;
            if (!data.usertype || data.usertype === "No User" || data.usertype !== "Admin") {
                navigate("/autherror", { replace: true });
            }
        } catch (error) { console.log(error); }
    };

    const validateStoreName = () => {
        if (!storeName.trim()) return "Store name is required.";
        if (storeName.trim().length < 3) return "Store name must be at least 3 characters.";
        return "";
    };
    const validateOwner = () => {
        if (!owner.trim()) return "Owner name is required.";
        if (!/^[A-Za-z ]+$/.test(owner)) return "Owner name should contain only letters and spaces.";
        if (owner.trim().length < 3) return "Owner name must be at least 3 characters.";
        return "";
    };
    const validateLicense = () => {
        if (!license.trim()) return "License number is required.";
        if (license.trim().length < 5) return "License number is too short.";
        return "";
    };
    const validateAddress = () => {
        if (!address.trim()) return "Address is required.";
        if (address.trim().length < 10) return "Address must be at least 10 characters.";
        return "";
    };
    const validateContact = () => {
        if (!contact.trim()) return "Contact number is required.";
        if (!/^[0-9]{10}$/.test(contact)) return "Contact number must contain exactly 10 digits.";
        return "";
    };
    const validateEmail = () => {
        if (!email.trim()) return "Email is required.";
        if (!/^\S+@\S+\.\S+$/.test(email)) return "Enter a valid email.";
        return "";
    };
    const validatePassword = () => {
        if (!password) return "Password is required.";
        if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&_]).{8,}$/.test(password)) {
            return "Password must contain at least 8 characters, one uppercase, one lowercase, one number and one special character.";
        }
        return "";
    };
    const validateConfirm = () => {
        if (!confirm) return "Please confirm your password.";
        if (password !== confirm) return "Passwords do not match.";
        return "";
    };
    const validateForm = () => {
        const newErrors = {
            storeName: validateStoreName(), owner: validateOwner(), license: validateLicense(),
            address: validateAddress(), contact: validateContact(), email: validateEmail(),
            password: validatePassword(), confirm: validateConfirm()
        };
        setErrors(newErrors);
        return Object.values(newErrors).every(error => error === "");
    };

    const handleEvent = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;
        try {
            const response = await axios.post("http://localhost:5000/medical_registration", {
                storeName: storeName.trim(), owner: owner.trim(), license: license.trim(),
                address: address.trim(), contact, email: email.trim(), password
            });
            if (response.data) {
                toast.success("Medical store registered successfully!");
                setStoreName(""); setOwner(""); setLicense(""); setAddress("");
                setContact(""); setEmail(""); setPassword(""); setConfirm("");
                setErrors({ storeName: "", owner: "", license: "", address: "", contact: "", email: "", password: "", confirm: "" });
            }
        } catch (error) {
            console.log(error);
            toast.error("Something went wrong. Please try again.");
        }
    };

    const field = (label, value, onChange, error, type = "text") => (
        <Form.Group className="mb-3">
            <Form.Label>{label}</Form.Label>
            <Form.Control type={type} value={value} onChange={onChange} />
            {error && <div className="form-error">{error}</div>}
        </Form.Group>
    );

    return (
        <PageLayout nav={<AdminNav />}>
            <PageHeader title="Register Medical Store" subtitle="Onboard a new pharmacy to the platform" />
            <Card className="form-card">
                <Card.Body>
                    <Form onSubmit={handleEvent}>
                        <Row>
                            <Col md={6}>{field("Store Name", storeName, (e) => { setStoreName(e.target.value); setErrors({ ...errors, storeName: "" }); }, errors.storeName)}</Col>
                            <Col md={6}>{field("Owner Name", owner, (e) => { setOwner(e.target.value); setErrors({ ...errors, owner: "" }); }, errors.owner)}</Col>
                        </Row>
                        <Row>
                            <Col md={6}>{field("License Number", license, (e) => { setLicense(e.target.value); setErrors({ ...errors, license: "" }); }, errors.license)}</Col>
                            <Col md={6}>{field("Contact Number", contact, (e) => {
                                const value = e.target.value;
                                if (/^\d*$/.test(value)) { setContact(value); setErrors({ ...errors, contact: "" }); }
                            }, errors.contact)}</Col>
                        </Row>
                        {field("Address", address, (e) => { setAddress(e.target.value); setErrors({ ...errors, address: "" }); }, errors.address)}
                        {field("Email", email, (e) => { setEmail(e.target.value); setErrors({ ...errors, email: "" }); }, errors.email, "email")}
                        <Row>
                            <Col md={6}>{field("Password", password, (e) => { setPassword(e.target.value); setErrors({ ...errors, password: "" }); }, errors.password, "password")}</Col>
                            <Col md={6}>{field("Confirm Password", confirm, (e) => { setConfirm(e.target.value); setErrors({ ...errors, confirm: "" }); }, errors.confirm, "password")}</Col>
                        </Row>
                        <Button type="submit" variant="primary">Register Store</Button>
                    </Form>
                </Card.Body>
            </Card>
        </PageLayout>
    );
};
