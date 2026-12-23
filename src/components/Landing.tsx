import {
  GithubOutlined,
  LinkedinOutlined,
  ArrowRightOutlined,
  DownloadOutlined,
} from "@ant-design/icons";
import { projects } from "../data";

const careerPath = projects.find((project) => project.id === "career-path")!;

export default function Landing() {
  return (
    <div className="hero shell">
      <header className="hero-heading">
        <p className="eyebrow">Full-Stack Software Engineer</p>
        <h1>
          Hi, I’m <span className="animated-name" aria-label="Rong Wei.">{Array.from("Rong Wei.").map((letter, index) => (
            <span aria-hidden="true" key={index} style={{ animationDelay: `${index * 36}ms` }}>{letter === " " ? "\u00a0" : letter}</span>
          ))}</span>
          <small>You can call me Rose.</small>
        </h1>
      </header>
      <div className="hero-copy">
        <p className="hero-summary">
          I build full-stack applications for the web and mobile.
        </p>
        <p className="hero-detail">
          I work with React, TypeScript, Node.js, and PostgreSQL. I’m pursuing a Master of Computer Science at UIUC.
        </p>
        <div className="actions">
          <a className="button primary" href="#experience">
            View experience <ArrowRightOutlined />
          </a>
          <a className="button" href="/Rong_Resume.pdf" download>
            <DownloadOutlined /> Download résumé
          </a>
        </div>
        <div className="hero-social">
          <a
            href="https://github.com/Rose-Wei10"
            target="_blank"
            rel="noreferrer"
          >
            <GithubOutlined /> GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/rong-wei10/"
            target="_blank"
            rel="noreferrer"
          >
            <LinkedinOutlined /> LinkedIn
          </a>
        </div>
      </div>
      <a className="hero-preview" href={`#${careerPath.id}`}>
        <img src="/career-path-overview.png" alt="" width="1440" height="1743" />
        <span>Explore {careerPath.title}<ArrowRightOutlined aria-hidden="true" /></span>
      </a>
    </div>
  );
}
