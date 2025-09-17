import API from '../api';

export const getAlerts = async () => {
  const res = await API.get('/alerts');
  return res.data;
};

export const createAlert = async (data) => {
  const res = await API.post('/alerts', data);
  return res.data;
};

export const updateAlertStatus = async (id, status) => {
  const res = await API.put(`/alerts/${id}`, { status });
  return res.data;
};
