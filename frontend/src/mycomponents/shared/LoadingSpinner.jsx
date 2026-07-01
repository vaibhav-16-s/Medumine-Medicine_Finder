import Spinner from 'react-bootstrap/Spinner';

export const LoadingSpinner = () => {
    return (
        <div className="loading-spinner">
            <Spinner animation="border" variant="primary" role="status">
                <span className="visually-hidden">Loading...</span>
            </Spinner>
        </div>
    );
};
