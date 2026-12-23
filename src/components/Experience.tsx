import { motion } from "framer-motion";
import { experiences } from "../data";
import SectionHeading from "./SectionHeading";
export default function Experience() {
  return (
    <div className="shell section-pad">
      <SectionHeading
        label="PROFESSIONAL HISTORY"
        title="Experience"
      />
      <div className="experience-list">
        {experiences.map((item) => (
          <article className="experience-row" key={item.company}>
            <motion.span className="marker" aria-hidden initial={false} whileInView={{ scale: [0.5, 1] }} viewport={{ once: true }} />
            <div>
              <p className="eyebrow">{item.period}</p>
              <h3>{item.company}</h3>
              <p className="role">{item.role}</p>
              {item.location && <p>{item.location}</p>}
            </div>
            <div>
              <ul className="detail-list">
                {item.points.map((point) => (
                  <li key={point}>{point.split(/(30% increase in user engagement)/).map((part, i) => i === 1 ? <strong key={i}>{part}</strong> : part)}</li>
                ))}
              </ul>
              <ul className="tags">
                {item.tech.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
