import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="container">
      <div className="hero">
        <h1>Learn Skills. Share Skills. Grow Together.</h1>
        <p>SkillSwap Hub is a MERN platform where users can offer skills and request learning sessions from others.</p>
        <Link to="/skills" className="btn">Explore Skills</Link>
      </div>
    </div>
  );
}
