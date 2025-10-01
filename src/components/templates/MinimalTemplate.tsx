import React from 'react';
import { Resume } from '../../types/resume';

interface TemplateProps {
  resume: Resume;
}

export const MinimalTemplate: React.FC<TemplateProps> = ({ resume }) => {
  const { personalInfo, experience, education, skills, projects, certifications } = resume;

  const formatDate = (date: string) => {
    if (!date) return '';
    const [year, month] = date.split('-');
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${monthNames[parseInt(month) - 1]} ${year}`;
  };

  const groupedSkills = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill.name);
    return acc;
  }, {} as Record<string, string[]>);

  return (
    <div className="bg-white p-12 shadow-lg max-w-[850px] mx-auto" style={{ minHeight: '1100px' }}>
      <header className="mb-10">
        <h1 className="text-3xl font-light text-gray-900 mb-3 tracking-wide">{personalInfo.fullName || 'Your Name'}</h1>
        <div className="text-sm text-gray-600 flex flex-wrap gap-3">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>•</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>•</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
          {personalInfo.linkedin && <span>•</span>}
          {personalInfo.linkedin && <span>{personalInfo.linkedin}</span>}
          {personalInfo.website && <span>•</span>}
          {personalInfo.website && <span>{personalInfo.website}</span>}
        </div>
      </header>

      {personalInfo.summary && (
        <section className="mb-10">
          <p className="text-gray-700 leading-relaxed">{personalInfo.summary}</p>
        </section>
      )}

      {experience.length > 0 && (
        <section className="mb-10">
          <h2 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-widest">Experience</h2>
          {experience.map((exp) => (
            <div key={exp.id} className="mb-6">
              <div className="flex justify-between items-baseline mb-1">
                <h3 className="text-base font-medium text-gray-900">{exp.position}</h3>
                <span className="text-xs text-gray-600">
                  {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                </span>
              </div>
              <p className="text-sm text-gray-700 mb-2">{exp.company} • {exp.location}</p>
              {exp.description && (
                <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">{exp.description}</p>
              )}
            </div>
          ))}
        </section>
      )}

      {education.length > 0 && (
        <section className="mb-10">
          <h2 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-widest">Education</h2>
          {education.map((edu) => (
            <div key={edu.id} className="mb-4">
              <div className="flex justify-between items-baseline">
                <div>
                  <h3 className="text-base font-medium text-gray-900">{edu.degree}, {edu.field}</h3>
                  <p className="text-sm text-gray-700">{edu.institution}</p>
                  {edu.gpa && <p className="text-xs text-gray-600 mt-1">GPA: {edu.gpa}</p>}
                </div>
                <span className="text-xs text-gray-600">
                  {formatDate(edu.startDate)} - {edu.current ? 'Present' : formatDate(edu.endDate)}
                </span>
              </div>
            </div>
          ))}
        </section>
      )}

      {Object.keys(groupedSkills).length > 0 && (
        <section className="mb-10">
          <h2 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-widest">Skills</h2>
          {Object.entries(groupedSkills).map(([category, skillList]) => (
            <div key={category} className="mb-2">
              <span className="text-sm font-medium text-gray-800">{category}:</span>{' '}
              <span className="text-sm text-gray-700">{skillList.join(', ')}</span>
            </div>
          ))}
        </section>
      )}

      {projects.length > 0 && (
        <section className="mb-10">
          <h2 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-widest">Projects</h2>
          {projects.map((project) => (
            <div key={project.id} className="mb-4">
              <div className="flex justify-between items-baseline mb-1">
                <h3 className="text-base font-medium text-gray-900">{project.name}</h3>
              </div>
              <p className="text-xs text-gray-600 mb-1">{project.technologies}</p>
              {project.description && (
                <p className="text-sm text-gray-700 leading-relaxed">{project.description}</p>
              )}
            </div>
          ))}
        </section>
      )}

      {certifications.length > 0 && (
        <section>
          <h2 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-widest">Certifications</h2>
          {certifications.map((cert) => (
            <div key={cert.id} className="mb-3">
              <div className="flex justify-between items-baseline">
                <div>
                  <h3 className="text-base font-medium text-gray-900">{cert.name}</h3>
                  <p className="text-sm text-gray-700">{cert.issuer}</p>
                </div>
                <span className="text-xs text-gray-600">{formatDate(cert.date)}</span>
              </div>
            </div>
          ))}
        </section>
      )}
    </div>
  );
};
