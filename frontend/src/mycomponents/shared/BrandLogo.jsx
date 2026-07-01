export const BrandLogo = ({ light = false }) => (
    <span className={`med-brand ${light ? 'text-white' : ''}`}>
        <span className="med-brand-icon">
            <i className="bi bi-capsule"></i>
        </span>
        MeduMine
    </span>
);
