import React from 'react';
import { Resume } from '../../types/resume';

interface TemplateProps {
  resume: Resume;
}

export const ClassicTemplate: React.FC<TemplateProps> = ({ resume }) => {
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
      <header className="text-center mb-8 pb-6 border-b-2 border-gray-800">
        <h1 className="text-5xl font-serif font-bold text-gray-900 mb-4">{personalInfo.fullName || 'Your Name'}</h1>
        <div className="text-sm text-gray-700 space-y-1">
          {personalInfo.email && <p>{personalInfo.email}</p>}
          {personalInfo.phone && <p>{personalInfo.phone}</p>}
          {personalInfo.location && <p>{personalInfo.location}</p>}
          <div className="flex justify-center gap-4 mt-2">
            {personalInfo.linkedin && <p>{personalInfo.linkedin}</p>}
            {personalInfo.website && <p>{personalInfo.website}</p>}
          </div>
        </div>
      </header>

      {personalInfo.summary && (
        <section className="mb-8">
          <h2 className="text-lg font-serif font-bold text-gray-900 mb-3 pb-2 border-b border-gray-400">SUMMARY</h2>
          <p className="text-gray-800 leading-relaxed text-justify">{personalInfo.summary}</p>
        </section>
      )}

      {experience.length > 0 && (
        <section className="mb-8">
          <h2 className="text-lg font-serif font-bold text-gray-900 mb-4 pb-2 border-b border-gray-400">PROFESSIONAL EXPERIENCE</h2>
          {experience.map((exp) => (
            <div key={exp.id} className="mb-6">
              <div className="flex justify-between items-baseline mb-1">
                <h3 className="text-base font-bold text-gray-900">{exp.position}</h3>
                <span className="text-sm text-gray-700">
                  {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                </span>
              </div>
              <div className="flex justify-between items-baseline mb-2">
                <p className="text-base italic text-gray-800">{exp.company}</p>
                <span className="text-sm text-gray-700">{exp.location}</span>
              </div>
              {exp.description && (
                <p className="text-gray-800 leading-relaxed whitespace-pre-line text-justify">{exp.description}</p>
              )}
            </div>
          ))}
        </section>
      )}

      {education.length > 0 && (
        <section className="mb-8">
          <h2 className="text-lg font-serif font-bold text-gray-900 mb-4 pb-2 border-b border-gray-400">EDUCATION</h2>
          {education.map((edu) => (
            <div key={edu.id} className="mb-4">
              <div className="flex justify-between items-baseline">
                <div>
                  <h3 className="text-base font-bold text-gray-900">{edu.degree}, {edu.field}</h3>
                  <p className="text-base italic text-gray-800">{edu.institution}, {edu.location}</p>
                  {edu.gpa && <p className="text-sm text-gray-700">GPA: {edu.gpa}</p>}
                </div>
                <span className="text-sm text-gray-700">
                  {formatDate(edu.startDate)} - {edu.current ? 'Present' : formatDate(edu.endDate)}
                </span>
              </div>
            </div>
          ))}
        </section>
      )}

      {Object.keys(groupedSkills).length > 0 && (
        <section className="mb-8">
          <h2 className="text-lg font-serif font-bold text-gray-900 mb-4 pb-2 border-b border-gray-400">SKILLS</h2>
          {Object.entries(groupedSkills).map(([category, skillList]) => (
            <div key={category} className="mb-2">
              <span className="font-bold text-gray-900">{category}:</span>{' '}
              <span className="text-gray-800">{skillList.join(', ')}</span>
            </div>
          ))}
        </section>
      )}

      {projects.length > 0 && (
        <section className="mb-8">
          <h2 className="text-lg font-serif font-bold text-gray-900 mb-4 pb-2 border-b border-gray-400">PROJECTS</h2>
          {projects.map((project) => (
            <div key={project.id} className="mb-4">
              <div className="flex justify-between items-baseline mb-1">
                <h3 className="text-base font-bold text-gray-900">{project.name}</h3>
                {project.link && (
                  <span className="text-sm text-gray-700">{project.link}</span>
                )}
              </div>
              <p className="text-sm italic text-gray-700 mb-1">{project.technologies}</p>
              {project.description && (
                <p className="text-gray-800 leading-relaxed text-justify">{project.description}</p>
              )}
            </div>
          ))}
        </section>
      )}

      {certifications.length > 0 && (
        <section>
          <h2 className="text-lg font-serif font-bold text-gray-900 mb-4 pb-2 border-b border-gray-400">CERTIFICATIONS</h2>
          {certifications.map((cert) => (
            <div key={cert.id} className="mb-3">
              <div className="flex justify-between items-baseline">
                <div>
                  <h3 className="font-bold text-gray-900">{cert.name}</h3>
                  <p className="text-gray-800 italic">{cert.issuer}</p>
                </div>
                <span className="text-sm text-gray-700">{formatDate(cert.date)}</span>
              </div>
            </div>
          ))}
        </section>
      )}
    </div>
  );
};
