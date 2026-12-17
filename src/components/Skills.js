const groups = [
  { title: "Frontend engineering", skills: ["React", "Next.js", "JavaScript", "TypeScript", "HTML", "CSS", "Responsive interfaces"] },
  { title: "Backend engineering", skills: ["Node.js", "Express", "REST APIs", "SQL", "MongoDB"] },
  { title: "Databases & infrastructure", skills: ["MongoDB", "SQL", "Docker", "AWS", "Git", "CI/CD"] },
  { title: "Product & delivery", skills: ["Technical problem solving", "System integration", "Agile delivery", "Team collaboration"] },
];

export default function Skills() {
  return (
    <section id="expertise" className="section">
      <div className="shell">
        <div className="reveal"><p className="eyebrow">04 / Technical expertise</p><h2 className="section-heading" style={{ marginTop: 22 }}>Tools for the whole<br />product lifecycle.</h2><p className="section-intro" style={{ marginTop: 20 }}>A practical toolkit for taking products from interface and API through delivery and ongoing operation.</p></div>
        <div className="skills-grid reveal delay-1">
          {groups.map((group) => <div className="skill-group" key={group.title}><h3>{group.title}</h3><div className="skill-list">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div>)}
        </div>
      </div>
    </section>
  );
}
