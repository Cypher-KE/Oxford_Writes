import { Link } from 'react-router-dom';
import logoImage from '../assets/oxford-writes-logo.jpeg';

export default function Logo({ compact = false }) {
  return (
    <Link className="brand" to="/" aria-label="Oxford Writes home">
      <span className="brand-mark brand-image-mark" aria-hidden="true">
        <img className="brand-logo-image" src={logoImage} alt="" decoding="async" />
      </span>
      {!compact && (
        <span className="brand-text">
          <strong>Oxford</strong>
          <span>Writes</span>
        </span>
      )}
    </Link>
  );
}
