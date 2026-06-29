import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function AddSkill() {
  const [form, setForm] = useState({ title: '', description: '', category: '', level: 'Beginner' });
  const navigate = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    await api.post('/skills', form);
    navigate('/skills');
  };
  return <div className="container"><form className="form" onSubmit={submit}><h2>Add Skill</h2><input placeholder="Skill Title" onChange={e=>setForm({...form,title:e.target.value})} /><textarea placeholder="Description" onChange={e=>setForm({...form,description:e.target.value})}></textarea><input placeholder="Category" onChange={e=>setForm({...form,category:e.target.value})} /><select onChange={e=>setForm({...form,level:e.target.value})}><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select><button className="btn">Save Skill</button></form></div>;
}
