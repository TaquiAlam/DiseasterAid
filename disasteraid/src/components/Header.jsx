import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header>
  <Link to="/" className="logo">
    <img src="/logo.svg" alt="" className="logo" />

    <span>DisasterAid</span>
  </Link>
  <nav>
    <Link to="/">Home</Link>
    <Link to="/sos">SOS</Link>
    <Link to="/training">Training</Link>
    {/* <Link to="/volunteers">Volunteers</Link> 
    <Link to="/resources">Resources</Link> */}
    <Link to="/ai">AI</Link>
    <Link to="/logistics">Logistics</Link>
    <Link to="/alerts">Alerts</Link>
    {/* <Link to="/analytics">Analytics</Link> */}
    <Link to="/donations">Donations</Link>
    <Link to="/mental-health">Mental Health</Link>
    <Link to="/about">About</Link>
  </nav>
</header>

  );
}
