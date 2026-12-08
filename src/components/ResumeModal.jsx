import { Download, Printer } from 'lucide-react';
import { certifications, education, experiences, personalInfo, projects, publications, skillCategories } from '../data/portfolioData';

function BulletList({ items }) {
  return <ul className="detail-list">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

export default function Resume() {
  return (
    <article className="resume">
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '18px' }}>
        <a
          className="btn acc resume-print"
          href="/Niv-Sapra-Resume.pdf"
          download="Niv-Sapra-Resume.pdf"
          style={{ paddingRight: '18px', marginBottom: 0 }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <Download size={16} /> Download PDF
          </span>
        </a>
        <button className="btn white resume-print" type="button" style={{ paddingRight: '18px', marginBottom: 0 }} onClick={() => window.print()}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <Printer size={16} /> Print
          </span>
        </button>
      </div>
      <div className="resume-header">
        <h3>{personalInfo.name}</h3>
        <p>{personalInfo.title}</p>
        <p>{personalInfo.location} · <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a> · <a href={`tel:${personalInfo.phone.replaceAll(' ', '')}`}>{personalInfo.phone}</a></p>
        <p><a href={personalInfo.github}>GitHub</a> · <a href={personalInfo.linkedin}>LinkedIn</a></p>
      </div>
      <section className="resume-section">
        <h3>Experience</h3>
        {experiences.map((job) => (
          <div className="resume-entry" key={job.company}>
            <h4>{job.role} · {job.company}</h4>
            <p>{job.period} · {job.location}</p>
            <p>{job.description}</p>
            <BulletList items={job.achievements} />
            <p>{job.tech.join(' · ')}</p>
          </div>
        ))}
      </section>
      <section className="resume-section">
        <h3>Development Skills</h3>
        <BulletList items={[
          'Strong programming foundation in JavaScript, Python, and C.',
          'Skilled in building interactive web applications using React.js and Node.js.',
          'Experienced in designing, testing, and deploying full-stack web projects.',
          'Capable of connecting hardware or sensors with web applications using APIs or microcontroller interfaces.',
          'Generative AI: Prompt Engineering, LLM Interaction',
          'AI Systems: Model Context Protocol (MCP), Context Management',
          'Workflow Automation: n8n, API Orchestration, Event-based Triggers',
        ]} />
      </section>
      <section className="resume-section">
        <h3>Projects</h3>
        {projects.map((project) => (
          <div className="resume-entry" key={project.id}>
            <h4>{project.title}</h4>
            <p>{project.caseStudy.solution}</p>
            <p>{project.tech.join(' · ')}</p>
          </div>
        ))}
        <div className="resume-entry">
          <h4>Lumien India - Company Website (2026)</h4>
          <p>Designed and developed the official responsive company website for Lumien India with optimized UI, service showcases, and business-focused sections.</p>
          <p><a href="https://www.lumien-india.com" target="_blank" rel="noreferrer">www.lumien-india.com</a></p>
        </div>
      </section>
      <section className="resume-section">
        <h3>Education</h3>
        {education.map((school) => (
          <div className="resume-entry" key={school.institution}>
            <h4>{school.institution}</h4>
            <p>{school.degree} · {school.period} · {school.score}</p>
            <BulletList items={school.highlights} />
          </div>
        ))}
      </section>
      <section className="resume-section">
        <h3>Patent applications</h3>
        {publications.map((patent) => (
          <div className="resume-entry" key={patent.applicationNo}>
            <h4>{patent.title}</h4>
            <p>{patent.date} · Application {patent.applicationNo}</p>
            <p>Inventors: {patent.inventors.join(', ')}</p>
            <p>{patent.description}</p>
            <BulletList items={patent.highlights} />
          </div>
        ))}
      </section>
      <section className="resume-section">
        <h3>Skills</h3>
        {skillCategories.map(({ category, skills }) => (
          <p className="resume-entry" key={category}><strong>{category}</strong> · {skills.map(({ name }) => name).join(', ')}</p>
        ))}
      </section>
      <section className="resume-section">
        <h3>Certifications</h3>
        {certifications.map(({ title, issuer, date }) => <p className="resume-entry" key={title}>{title} · {issuer} · {date}</p>)}
      </section>
    </article>
  );
}
