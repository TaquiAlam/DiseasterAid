export default function Resources() {
  return (
    <div className="section">
      <h1>Resource & NGO Dashboard</h1>
      <p>Manage supply-demand mapping for relief materials.</p>
      <div className="card">
        <h3>Available Resources</h3>
        <ul>
          <li>Water Bottles: 500</li>
          <li>Food Packets: 1200</li>
          <li>Medical Kits: 300</li>
        </ul>
      </div>
      <div className="card">
        <h3>NGO Requests</h3>
        <ul>
          <li>NGO A – 200 food packets</li>
          <li>NGO B – 100 medical kits</li>
        </ul>
      </div>
    </div>
  );
}
