import React from 'react';
import { Resume } from '../../types/resume';
import { Mail, Phone, MapPin, Linkedin, Globe } from 'lucide-react';

interface TemplateProps {
  resume: Resume;
}

export const ModernTemplate: React.FC<TemplateProps> = ({ resume }) => {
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
      <header className="mb-8 border-b-4 border-blue-600 pb-6">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">{personalInfo.fullName || 'Your Name'}</h1>
        <div className="flex flex-wrap gap-4 text-sm text-gray-600 mt-3">
          {personalInfo.email && (
            <div className="flex items-center gap-1">
              <Mail size={16} />
              <span>{personalInfo.email}</span>
            </div>
          )}
          {personalInfo.phone && (
            <div className="flex items-center gap-1">
              <Phone size={16} />
              <span>{personalInfo.phone}</span>
            </div>
          )}
          {personalInfo.location && (
            <div className="flex items-center gap-1">
              <MapPin size={16} />
              <span>{personalInfo.location}</span>
            </div>
          )}
          {personalInfo.linkedin && (
            <div className="flex items-center gap-1">
              <Linkedin size={16} />
              <span>{personalInfo.linkedin}</span>
            </div>
          )}
          {personalInfo.website && (
            <div className="flex items-center gap-1">
              <Globe size={16} />
              <span>{personalInfo.website}</span>
            </div>
          )}
        </div>
      </header>

      {personalInfo.summary && (
        <section className="mb-8">
          <h2 className="text-xl font-bold text-blue-600 mb-3 uppercase tracking-wide">Professional Summary</h2>
          <p className="text-gray-700 leading-relaxed">{personalInfo.summary}</p>
        </section>
      )}

      {experience.length > 0 && (
        <section className="mb-8">
          <h2 className="text-xl font-bold text-blue-600 mb-4 uppercase tracking-wide">Experience</h2>
          {experience.map((exp) => (
            <div key={exp.id} className="mb-6">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{exp.position}</h3>
                  <p className="text-md text-gray-700 font-medium">{exp.company}</p>
                </div>
                <div className="text-right text-sm text-gray-600">
                  <p>{exp.location}</p>
                  <p>{formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}</p>
                </div>
              </div>
              {exp.description && (
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">{exp.description}</p>
              )}
            </div>
          ))}
        </section>
      )}

      {education.length > 0 && (
        <section className="mb-8">
          <h2 className="text-xl font-bold text-blue-600 mb-4 uppercase tracking-wide">Education</h2>
          {education.map((edu) => (
            <div key={edu.id} className="mb-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{edu.degree} in {edu.field}</h3>
                  <p className="text-md text-gray-700">{edu.institution}</p>
                  {edu.gpa && <p className="text-sm text-gray-600">GPA: {edu.gpa}</p>}
                </div>
                <div className="text-right text-sm text-gray-600">
                  <p>{edu.location}</p>
                  <p>{formatDate(edu.startDate)} - {edu.current ? 'Present' : formatDate(edu.endDate)}</p>
                </div>
              </div>
            </div>
          ))}
        </section>
      )}

      {Object.keys(groupedSkills).length > 0 && (
        <section className="mb-8">
          <h2 className="text-xl font-bold text-blue-600 mb-4 uppercase tracking-wide">Skills</h2>
          {Object.entries(groupedSkills).map(([category, skillList]) => (
            <div key={category} className="mb-3">
              <span className="font-semibold text-gray-800">{category}:</span>{' '}
              <span className="text-gray-700">{skillList.join(', ')}</span>
            </div>
          ))}
        </section>
      )}

      {projects.length > 0 && (
        <section className="mb-8">
          <h2 className="text-xl font-bold text-blue-600 mb-4 uppercase tracking-wide">Projects</h2>
          {projects.map((project) => (
            <div key={project.id} className="mb-4">
              <div className="flex justify-between items-start mb-1">
                <h3 className="text-lg font-bold text-gray-900">{project.name}</h3>
                {project.link && (
                  <a href={project.link} className="text-sm text-blue-600 hover:underline">View Project</a>
                )}
              </div>
              <p className="text-sm text-gray-600 mb-2">{project.technologies}</p>
              {project.description && (
                <p className="text-gray-700 leading-relaxed">{project.description}</p>
              )}
            </div>
          ))}
        </section>
      )}

      {certifications.length > 0 && (
        <section>
          <h2 className="text-xl font-bold text-blue-600 mb-4 uppercase tracking-wide">Certifications</h2>
          {certifications.map((cert) => (
            <div key={cert.id} className="mb-3">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-gray-900">{cert.name}</h3>
                  <p className="text-gray-700">{cert.issuer}</p>
                </div>
                <p className="text-sm text-gray-600">{formatDate(cert.date)}</p>
              </div>
            </div>
          ))}
        </section>
      )}
    </div>
  );
};
