import { useLocation, Link } from "react-router-dom";

export default function DonationSuccess() {
  const location = useLocation();
  const data = location.state;

  if (!data) {
    return (
      <div className="section">
        <h1>No transaction found</h1>
        <Link to="/donations" className="button">Go Back</Link>
      </div>
    );
  }

  return (
    <div className="section">
      <h1>🎉 Donation Successful!</h1>
      <div className="card">
        <p><b>Token No:</b> {data.token}</p>
        <p><b>Name:</b> {data.name}</p>
        <p><b>Amount Donated:</b> ₹{data.amount}</p>
        <p><b>Points Earned:</b> {data.points}</p>
        <p><b>Date:</b> {data.date}</p>
      </div>
      <Link to="/" className="button">Back to Dashboard</Link>
    </div>
  );
}
