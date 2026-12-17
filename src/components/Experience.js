const practice = [
  ["01", "Product engineering", "Build applications around a clear user need, balancing the product experience with the implementation behind it."],
  ["02", "Full-stack development", "Work across React and Next.js interfaces, Node.js services, REST APIs and data stores such as MongoDB and SQL."],
  ["03", "Systems integration", "Connect application components and external services with attention to maintainability and dependable behavior."],
  ["04", "Delivery & operations", "Use Git, Docker and AWS as part of the toolkit for shipping and running modern web applications."],
];

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="shell experience-grid">
        <div className="reveal"><p className="eyebrow">03 / Experience</p><h2 className="section-heading" style={{ marginTop: 22 }}>Engineering from<br />idea to operation.</h2><p className="experience-copy" style={{ marginTop: 22 }}>My portfolio reflects work across fintech, analytics, marketplaces and event products. Across these domains, I bring a full-stack perspective to product engineering and the systems that support it.</p></div>
        <div className="experience-content reveal delay-1">
          <div className="practice-list">{practice.map(([num, title, description]) => <article className="practice-item" key={num}><span className="practice-num">{num}</span><div><h3>{title}</h3><p>{description}</p></div></article>)}</div>
          <aside className="creative-strategy">
            <p className="eyebrow">Beyond Engineering</p>
            <h3>Beyond Engineering — Creative Strategy</h3>
            <p>I’m interested in the thinking that gives a digital product direction: creative direction, product positioning, brand storytelling and the visual communication of an experience. I enjoy translating business objectives into clear, considered digital journeys—alongside the engineering that makes them work.</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
