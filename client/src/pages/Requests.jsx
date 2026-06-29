import { useEffect, useState } from 'react';
import api from '../services/api';

export default function Requests() {
  const [requests, setRequests] = useState([]);
  useEffect(() => { api.get('/requests').then(res => setRequests(res.data)); }, []);
  return <div className="container"><h2>My Requests</h2><div className="grid">{requests.map(r => <div className="card" key={r._id}><h3>{r.skill?.title}</h3><p>{r.message}</p><span className="badge">{r.status}</span></div>)}</div></div>;
}
