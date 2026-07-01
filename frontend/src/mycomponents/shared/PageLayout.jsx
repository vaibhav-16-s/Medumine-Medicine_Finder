import Container from 'react-bootstrap/Container';
import { Footer } from './Footer';

export const PageLayout = ({ nav, children, showFooter = true, fluid = false }) => {
    return (
        <div className="app-shell">
            {nav}
            <main className="app-main">
                {fluid ? children : <Container>{children}</Container>}
            </main>
            {showFooter && <Footer />}
        </div>
    );
};
