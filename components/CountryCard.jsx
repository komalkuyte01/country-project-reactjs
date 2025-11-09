import { Link } from 'react-router-dom';

export default function CountryCard({ name, flag }) {
  return (
    <Link to={`/Country?name=${encodeURIComponent(name)}`} className="country-card">
      <img src={`${flag}`} alt={`${name}`} />
      <div className="card-text">
        <h3 className="card-title">{name}</h3>
      </div>
    </Link>
  );
}
