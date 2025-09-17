import { useState } from 'react';
import { createAlert } from '../services/alertService';

const SOS = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createAlert({ title, description, location });
      alert('SOS Alert Submitted!');
      setTitle('');
      setDescription('');
      setLocation('');
    } catch (err) {
      alert(err.response?.data?.message || 'Submission failed');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Submit SOS Alert</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          className="w-full mb-3 p-2 border rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Description"
          className="w-full mb-3 p-2 border rounded"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          type="text"
          placeholder="Location"
          className="w-full mb-3 p-2 border rounded"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <button className="w-full bg-red-500 text-white p-2 rounded">Submit Alert</button>
      </form>
    </div>
  );
};

export default SOS;
