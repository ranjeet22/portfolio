import { useRef, useState } from 'react';
import { ArrowUpRight, FileText, Mail, MapPin, Code2, GraduationCap } from 'lucide-react';
import { assetUrl } from '../utils/assetUrl';

interface HeroSectionProps {
  onOpenResume: () => void;
  onOpenContact: () => void;
}

export function HeroSection({ onOpenResume, onOpenContact }: HeroSectionProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = frameRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    setTilt({
      rotateX: Number((-y * 10).toFixed(2)),
      rotateY: Number((x * 10).toFixed(2)),
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <div className="hero-stage">
      <section className="hero-node" aria-labelledby="hero-heading">
        <div className="hero-grid">
          <div>
            <h1 id="hero-heading" className="hero-name">
              Ranjeet Singh
            </h1>

            <p className="hero-subtitle">
              I build AI-powered systems, combining intelligent agents, machine learning and
              software engineering to solve real-world problems. I enjoy exploring emerging
              technologies, experimenting with new ideas and turning them into functional products.
            </p>

            <div className="hero-meta">
              <span className="hero-meta-item">
                <MapPin size={14} aria-hidden="true" />
                New Delhi, India
              </span>
              <span className="hero-meta-item">
                <GraduationCap size={14} aria-hidden="true" />
                B.Tech AI &apos;28 · 9.4 CGPA
              </span>
              <span className="hero-meta-item">
                <Code2 size={14} aria-hidden="true" />
                480+ Problems Solved · Knight
              </span>
            </div>

            <div className="hero-actions">
              <button type="button" className="btn btn-primary" onClick={onOpenResume}>
                <FileText size={17} aria-hidden="true" />
                <span>Resume</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>

              <button type="button" className="btn btn-secondary" onClick={onOpenContact}>
                <Mail size={17} aria-hidden="true" />
                <span>Contact</span>
              </button>
            </div>
          </div>

          <div className="portrait-column">
            <div className="portrait-perspective">
              <div
                ref={frameRef}
                className="portrait-frame"
                onPointerMove={handlePointerMove}
                onPointerLeave={handlePointerLeave}
                style={{
                  transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                }}
              >
                <div className="portrait-img-wrap">
                  <img
                    src={assetUrl('/images/ranjeet.jpg')}
                    alt="Portrait of Ranjeet Singh"
                    className="portrait-img"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
