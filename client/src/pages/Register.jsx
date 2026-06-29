import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await register(form.name, form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Register failed');
    }
  };

  return <div className="container"><form className="form" onSubmit={submit}><h2>Create Account</h2>{error && <p>{error}</p>}<input placeholder="Name" onChange={e=>setForm({...form,name:e.target.value})} /><input placeholder="Email" onChange={e=>setForm({...form,email:e.target.value})} /><input type="password" placeholder="Password" onChange={e=>setForm({...form,password:e.target.value})} /><button className="btn">Register</button></form></div>;
}
