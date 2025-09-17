export default function Card({ title, description, buttonText }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{description}</p>
      <a href="#!" className="button">{buttonText || "Learn More"}</a>
    </div>
  );
}
