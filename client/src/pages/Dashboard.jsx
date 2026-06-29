import { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();
  const [data, setData] = useState({ totalSkills: 0, totalRequests: 0, myRequests: 0 });
  useEffect(() => { api.get('/analytics').then(res => setData(res.data)); }, []);
  return <div className="container"><h2>Dashboard</h2><p>Welcome, {user?.name}</p><div className="grid"><div className="card"><h3>Total Skills</h3><h1>{data.totalSkills}</h1></div><div className="card"><h3>Total Requests</h3><h1>{data.totalRequests}</h1></div><div className="card"><h3>My Requests</h3><h1>{data.myRequests}</h1></div></div></div>;
}
