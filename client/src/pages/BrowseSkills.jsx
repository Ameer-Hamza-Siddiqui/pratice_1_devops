import { useEffect, useState } from 'react';
import api from '../services/api';
import SkillCard from '../components/SkillCard';
import { useAuth } from '../context/AuthContext';

export default function BrowseSkills() {
  const [skills, setSkills] = useState([]);
  const [search, setSearch] = useState('');
  const { user } = useAuth();

  const loadSkills = async () => {
    const { data } = await api.get('/skills');
    setSkills(data);
  };

  const sendRequest = async (skillId) => {
    await api.post('/requests', { skill: skillId, message: 'I want to learn this skill.' });
    alert('Request sent successfully');
  };

  useEffect(() => { loadSkills(); }, []);
  const filtered = skills.filter(s => s.title.toLowerCase().includes(search.toLowerCase()) || s.category.toLowerCase().includes(search.toLowerCase()));

  return <div className="container"><h2>Browse Skills</h2><input placeholder="Search skill or category" onChange={e=>setSearch(e.target.value)} /><div className="grid">{filtered.map(skill => <SkillCard key={skill._id} skill={skill} onRequest={user ? sendRequest : null} />)}</div></div>;
}
