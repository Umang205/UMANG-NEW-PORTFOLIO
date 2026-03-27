import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

const experiences = [
  {
    company: "TATA",
    role: "Job Simulation – GenAI Powered Data Analytics",
    date: "Feb’ 26",
    points: [
      "Conducted comprehensive EDA to identify key factors influencing credit card delinquency.",
      "Constructed predictive models (Logistic Regression, Decision Trees, Neural Networks) using GenAI-assisted tooling.",
      "Produced a business-focused insight report translating AI outputs into strategic recommendations.",
      "Outlined a blueprint for an AI-powered collections system ensuring transparency and compliance."
    ],
    tech: ["GenAI", "Python", "Data Analytics", "EDA", "Machine Learning"]
  },
  {
    company: "Summer Training",
    role: "C++ Programming & Data Analysis",
    date: "Jun’ 25",
    points: [
      "Analyzed client telemetry data and built an insight-rich Tableau dashboard to support business performance analysis.",
      "Assisted a forensic investigation by classifying and organizing Excel-based pay data for compliance review.",
      "Synthesized analytical findings into data-driven recommendations for key stakeholders.",
      "Completed professional modules on interview preparation, resume presentation, and consulting communication."
    ],
    tech: ["C++", "Tableau", "Data Analysis", "Excel", "Data Validation"]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="section-container" style={{ minHeight: '60vh', paddingTop: '8rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <div className="section-title-wrapper">
        <h2 className="section-title">Professional <span className="text-neon">Experience</span></h2>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem', marginTop: '2rem' }}>
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="glass-pane"
            style={{ padding: '3rem', position: 'relative', overflow: 'hidden', maxWidth: '900px', margin: '0 auto', borderLeft: '4px solid var(--neon-green)', width: '100%' }}
          >
            <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '200px', height: '200px', background: 'var(--neon-green)', filter: 'blur(100px)', opacity: 0.15 }}></div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <div style={{ padding: '1rem', background: 'rgba(57, 255, 20, 0.05)', borderRadius: '12px', border: '1px solid rgba(57, 255, 20, 0.2)' }}>
                  <Briefcase size={36} className="text-neon" />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.3rem' }}>{exp.company}</h3>
                  <h4 style={{ fontSize: '1.2rem', color: 'var(--neon-green)', fontWeight: 500 }}>{exp.role}</h4>
                </div>
              </div>
              <span style={{ padding: '0.5rem 1.2rem', backgroundColor: 'rgba(57, 255, 20, 0.1)', color: 'var(--neon-green)', borderRadius: '20px', fontSize: '0.9rem', fontWeight: 600 }}>
                {exp.date}
              </span>
            </div>

            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              {exp.points.map((item, i) => (
                <li key={i} style={{ position: 'relative', paddingLeft: '2rem', color: 'var(--text-primary)', fontSize: '1.1rem', lineHeight: 1.6 }}>
                  <span style={{ position: 'absolute', left: 0, top: '4px', color: 'var(--neon-green)', fontSize: '1.2rem' }}>▹</span>
                  {item}
                </li>
              ))}
            </ul>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '2.5rem', flexWrap: 'wrap' }}>
              {exp.tech.map((t, i) => (
                <span key={i} style={{ fontSize: '0.9rem', padding: '0.4rem 1rem', background: '#111', borderRadius: '4px', border: '1px solid #333' }}>
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
