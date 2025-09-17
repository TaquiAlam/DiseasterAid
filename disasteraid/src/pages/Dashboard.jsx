import { useEffect, useState, useContext } from 'react';
import { getAlerts, updateAlertStatus } from '../services/alertService';
import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
  const [alerts, setAlerts] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetchAlerts();
  }, []);

  const fetchAlerts = async () => {
    const data = await getAlerts();
    setAlerts(data);
  };

  const handleResolve = async (id) => {
    await updateAlertStatus(id, 'Resolved');
    fetchAlerts();
  };

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
      {alerts.map((alert) => (
        <div key={alert._id} className="border rounded p-4 shadow">
          <h3 className="font-bold text-lg">{alert.title}</h3>
          <p>{alert.description}</p>
          <p className="text-sm text-gray-500">Location: {alert.location}</p>
          <p className="text-sm text-gray-500">Status: {alert.status}</p>
          {user?.isAdmin && alert.status !== 'Resolved' && (
            <button
              onClick={() => handleResolve(alert._id)}
              className="mt-2 bg-green-500 text-white px-2 py-1 rounded"
            >
              Mark Resolved
            </button>
          )}
        </div>
      ))}
    </div>
  );
};

export default Dashboard;
