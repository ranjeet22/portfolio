import { Fragment } from 'react';
import { assetUrl } from '../utils/assetUrl';

interface EducationItem {
  id: 'school' | 'jee' | 'college';
  title: string;
  institution: string;
  period: string;
  description: string;
  metrics: [string, string];
  imageSrc: string;
  imageAlt: string;
}

const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'school',
    title: 'School',
    institution: 'Sarvodaya Bal Vidyalaya',
    period: '2010 – 2023',
    description:
      'Developed a strong foundation in Physics, Chemistry and Mathematics, along with an early interest in science and problem-solving.',
    metrics: ['PCM', '86%'],
    imageSrc: '/images/school.png',
    imageAlt: 'Books illustration for School education',
  },
  {
    id: 'jee',
    title: 'JEE',
    institution: 'Joint Entrance Examination',
    period: '2024',
    description:
      'Sharpened quantitative reasoning, speed, and analytical accuracy under competitive national exam pressure.',
    metrics: ['96%ile', 'AIR 61K'],
    imageSrc: '/images/jee.png',
    imageAlt: 'Trophy illustration for JEE achievement',
  },
  {
    id: 'college',
    title: 'University',
    institution: 'Bhai Parmanand Delhi Skill and Entrepreneurship University',
    period: '2024 – 2028',
    description:
      'Pursuing a B.Tech in Artificial Intelligence, with a focus on machine learning, intelligent systems and practical AI applications.',
    metrics: ['B.Tech AI', '9.4 CGPA'],
    imageSrc: '/images/university.png',
    imageAlt: 'Graduation cap illustration for University education',
  },
];

function SequenceConnector() {
  return (
    <div className="edu-seq-connector" aria-hidden="true">
      <svg className="edu-seq-svg edu-seq-horizontal" viewBox="0 0 64 24" fill="none">
        <line x1="2" y1="12" x2="54" y2="12" className="edu-seq-track" />
        <line x1="2" y1="12" x2="54" y2="12" className="edu-seq-flow" />
        <path d="M49 7L57 12L49 17" className="edu-seq-arrow" />
      </svg>

      <svg className="edu-seq-svg edu-seq-vertical" viewBox="0 0 24 48" fill="none">
        <line x1="12" y1="2" x2="12" y2="38" className="edu-seq-track" />
        <line x1="12" y1="2" x2="12" y2="38" className="edu-seq-flow-v" />
        <path d="M7 33L12 41L17 33" className="edu-seq-arrow" />
      </svg>
    </div>
  );
}

export function EducationSection() {
  return (
    <section className="edu-section" aria-labelledby="education-heading">
      <div className="section-header-block">
        <h2 id="education-heading" className="section-heading">
          Education
        </h2>
        <p className="section-subtitle">
          My academic journey from science and mathematics to artificial intelligence.
        </p>
      </div>

      <div className="edu-nodes-row">
        {EDUCATION_ITEMS.map((item, index) => (
          <Fragment key={item.id}>
            <article className="edu-node-square">
              {index > 0 && <span className="edu-port edu-port-in" aria-hidden="true" />}
              {index < EDUCATION_ITEMS.length - 1 && (
                <span className="edu-port edu-port-out" aria-hidden="true" />
              )}

              <div className={`edu-graphic-pop edu-float-${item.id}`}>
                <img
                  src={assetUrl(item.imageSrc)}
                  alt={item.imageAlt}
                  className="edu-pop-img"
                  loading="lazy"
                />
              </div>

              <div className="edu-info">
                <h3 className="edu-title">{item.title}</h3>

                <div className="edu-inst-row">
                  <span className="edu-institution">{item.institution}</span>
                  <span className="edu-period">{item.period}</span>
                </div>

                <p className="edu-desc">{item.description}</p>

                <div className="edu-metrics-pair">
                  <span className="edu-metric-btn">{item.metrics[0]}</span>
                  <span className="edu-metric-btn">{item.metrics[1]}</span>
                </div>
              </div>
            </article>

            {index < EDUCATION_ITEMS.length - 1 && <SequenceConnector />}
          </Fragment>
        ))}
      </div>
    </section>
  );
}
