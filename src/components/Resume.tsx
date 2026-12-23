import SectionHeading from "./SectionHeading";
const skills: Record<string, string[]> = {
  Languages: ["TypeScript", "JavaScript", "Python", "SQL", "Java", "C++", "HTML", "CSS"],
  "Web & Mobile": ["React", "Next.js", "React Native", "Expo", "Vite", "Node.js", "Express", "REST APIs"],
  Databases: ["PostgreSQL", "Prisma", "ClickHouse", "MySQL", "MongoDB", "Neo4j", "Firestore"],
  "Data Tools": ["Databricks", "PySpark", "Spark SQL", "Delta Lake", "Unity Catalog", "pandas", "NumPy"],
  "Cloud & Testing": ["AWS (S3, IAM)", "Firebase", "Docker", "Linux", "Git", "GitHub Actions", "Jest", "Playwright"],
};
export default function Resume({
  educationOnly = false,
}: {
  educationOnly?: boolean;
}) {
  if (educationOnly) {
    return (
      <div className="shell section-pad education-panel">
        <SectionHeading label="ACADEMIC BACKGROUND" title="Education" />
        <div className="education-grid">
          <article>
            <p className="eyebrow">JUNE 2025 — PRESENT</p>
            <h3>University of Illinois Urbana-Champaign</h3>
            <p>Master of Computer Science</p>
            <p>Coursework: Database Systems, Applied Machine Learning, Deep Learning for Healthcare, Foundations of Data Curation.</p>
          </article>
          <article>
            <p className="eyebrow">SEPT 2020 — JUNE 2024</p>
            <h3>Western Washington University</h3>
            <p>Bachelor of Science in Computer Science</p>
            <p>GPA: 3.61 / 4.00</p>
          </article>
        </div>
      </div>
    );
  }
  return (
    <div className="shell section-pad">
      <SectionHeading
        label="TOOLKIT"
        title="Technical skills"
      />
      <div className="skills-grid">
        {Object.entries(skills).map(([name, items]) => (
          <article className="panel" key={name}>
            <h3>{name}</h3>
            <ul className="tags">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
