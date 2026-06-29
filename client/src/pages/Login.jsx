import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return <div className="container"><form className="form" onSubmit={submit}><h2>Login</h2>{error && <p>{error}</p>}<input placeholder="Email" onChange={e=>setEmail(e.target.value)} /><input type="password" placeholder="Password" onChange={e=>setPassword(e.target.value)} /><button className="btn">Login</button></form></div>;
}
