import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';
import { HomeNav } from "./HomeNav";
import { PageLayout } from '../shared/PageLayout';

export const AuthError = () => {
    return (
        <PageLayout nav={<HomeNav />}>
            <Card className="form-card auth-card">
                <Card.Body className="text-center py-5">
                    <div className="empty-state-icon text-danger">
                        <i className="bi bi-shield-exclamation"></i>
                    </div>
                    <h4 className="fw-semibold mb-2">Access Denied</h4>
                    <p className="text-muted mb-4">
                        You don't have permission to view this page. Please log in with the correct account.
                    </p>
                    <Button as={Link} to="/login" variant="primary">
                        Go to Login
                    </Button>
                </Card.Body>
            </Card>
        </PageLayout>
    );
};
