import { skillCategories } from "../data/skills";

export default function Skills() {
  return (
    <div className="container">
      <section className="page-heading">
        <p className="eyebrow">Technical Expertise</p>

        <h1>Skills & Technologies</h1>

        <p>
          Technologies, tools, and professional capabilities
          developed through academic research, software
          development projects, and leadership experience.
        </p>
      </section>

      <section
        className="skills-grid"
        aria-label="Skill categories"
      >
        {skillCategories.map((category) => (
          <article
            key={category.title}
            className="card skill-category"
          >
            <h2>{category.title}</h2>

            <p>{category.description}</p>

            <ul className="badge-group skill-list">
              {category.skills.map((skill) => (
                <li key={skill} className="badge">
                  {skill}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>
    </div>
  );
}