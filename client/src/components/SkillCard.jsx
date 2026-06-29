export default function SkillCard({ skill, onRequest }) {
  return (
    <div className="card">
      <span className="badge">{skill.category}</span>
      <h3>{skill.title}</h3>
      <p>{skill.description}</p>
      <p><b>Level:</b> {skill.level}</p>
      <p><b>Teacher:</b> {skill.owner?.name || 'Unknown'}</p>
      {onRequest && <button className="btn" onClick={() => onRequest(skill._id)}>Send Request</button>}
    </div>
  );
}
