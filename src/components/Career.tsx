import "./styles/Career.css";
import { CAREER, RESEARCH_PAPERS } from "../data/profile";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Education <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          {CAREER.map((entry) => (
            <div className="career-info-box" key={entry.subtitle}>
              <div className="career-info-in">
                <div className="career-role">
                  <h4>{entry.title}</h4>
                  <h5>{entry.subtitle}</h5>
                </div>
                <h3>{entry.period}</h3>
              </div>
              <p>
                {entry.description}
                {entry.links && (
                  <span className="career-links">
                    {entry.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        data-cursor="disable"
                      >
                        {link.label}
                      </a>
                    ))}
                  </span>
                )}
              </p>
            </div>
          ))}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Research Papers</h4>
                <h5>Accepted, 2026</h5>
              </div>
              <h3>{RESEARCH_PAPERS.length}</h3>
            </div>
            <ul className="career-papers">
              {RESEARCH_PAPERS.map((paper) => (
                <li key={paper.title}>
                  {paper.title}
                  <span>
                    {paper.venue}
                    {paper.firstAuthor && " · first author"}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
