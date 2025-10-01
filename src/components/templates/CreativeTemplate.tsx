import React from 'react';
import { Resume } from '../../types/resume';

interface TemplateProps {
  resume: Resume;
}

export const CreativeTemplate: React.FC<TemplateProps> = ({ resume }) => {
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
    <div className="bg-white shadow-lg max-w-[850px] mx-auto flex" style={{ minHeight: '1100px' }}>
      <div className="w-1/3 bg-gradient-to-b from-emerald-700 to-emerald-900 p-8 text-white">
        <div className="mb-8">
          <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center mb-4 mx-auto">
            <span className="text-5xl font-bold text-emerald-700">
              {personalInfo.fullName ? personalInfo.fullName.split(' ').map(n => n[0]).join('') : 'UN'}
            </span>
          </div>
          <h1 className="text-2xl font-bold text-center mb-2">{personalInfo.fullName || 'Your Name'}</h1>
        </div>

        <div className="space-y-6">
          <div>
            <h2 className="text-sm font-bold mb-3 uppercase tracking-wider border-b border-emerald-500 pb-2">Contact</h2>
            <div className="space-y-2 text-sm">
              {personalInfo.email && <p className="break-words">{personalInfo.email}</p>}
              {personalInfo.phone && <p>{personalInfo.phone}</p>}
              {personalInfo.location && <p>{personalInfo.location}</p>}
              {personalInfo.linkedin && <p className="break-words">{personalInfo.linkedin}</p>}
              {personalInfo.website && <p className="break-words">{personalInfo.website}</p>}
            </div>
          </div>

          {Object.keys(groupedSkills).length > 0 && (
            <div>
              <h2 className="text-sm font-bold mb-3 uppercase tracking-wider border-b border-emerald-500 pb-2">Skills</h2>
              {Object.entries(groupedSkills).map(([category, skillList]) => (
                <div key={category} className="mb-4">
                  <h3 className="text-xs font-semibold mb-2 text-emerald-200">{category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {skillList.map((skill, idx) => (
                      <span key={idx} className="text-xs bg-emerald-800 px-2 py-1 rounded">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {certifications.length > 0 && (
            <div>
              <h2 className="text-sm font-bold mb-3 uppercase tracking-wider border-b border-emerald-500 pb-2">Certifications</h2>
              {certifications.map((cert) => (
                <div key={cert.id} className="mb-3 text-sm">
                  <h3 className="font-semibold">{cert.name}</h3>
                  <p className="text-xs text-emerald-200">{cert.issuer}</p>
                  <p className="text-xs text-emerald-300">{formatDate(cert.date)}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="w-2/3 p-10">
        {personalInfo.summary && (
          <section className="mb-8">
            <h2 className="text-xl font-bold text-emerald-700 mb-3 uppercase tracking-wide">About Me</h2>
            <p className="text-gray-700 leading-relaxed">{personalInfo.summary}</p>
          </section>
        )}

        {experience.length > 0 && (
          <section className="mb-8">
            <h2 className="text-xl font-bold text-emerald-700 mb-4 uppercase tracking-wide">Experience</h2>
            {experience.map((exp) => (
              <div key={exp.id} className="mb-6 relative pl-6 border-l-2 border-emerald-300">
                <div className="absolute -left-2 top-1 w-3 h-3 bg-emerald-600 rounded-full"></div>
                <div className="mb-1">
                  <h3 className="text-lg font-bold text-gray-900">{exp.position}</h3>
                  <p className="text-emerald-700 font-medium">{exp.company}</p>
                  <p className="text-sm text-gray-600">{exp.location} • {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}</p>
                </div>
                {exp.description && (
                  <p className="text-gray-700 leading-relaxed whitespace-pre-line text-sm mt-2">{exp.description}</p>
                )}
              </div>
            ))}
          </section>
        )}

        {education.length > 0 && (
          <section className="mb-8">
            <h2 className="text-xl font-bold text-emerald-700 mb-4 uppercase tracking-wide">Education</h2>
            {education.map((edu) => (
              <div key={edu.id} className="mb-4">
                <h3 className="text-lg font-bold text-gray-900">{edu.degree} in {edu.field}</h3>
                <p className="text-emerald-700">{edu.institution}</p>
                <p className="text-sm text-gray-600">
                  {edu.location} • {formatDate(edu.startDate)} - {edu.current ? 'Present' : formatDate(edu.endDate)}
                </p>
                {edu.gpa && <p className="text-sm text-gray-600">GPA: {edu.gpa}</p>}
              </div>
            ))}
          </section>
        )}

        {projects.length > 0 && (
          <section>
            <h2 className="text-xl font-bold text-emerald-700 mb-4 uppercase tracking-wide">Projects</h2>
            {projects.map((project) => (
              <div key={project.id} className="mb-4">
                <h3 className="text-lg font-bold text-gray-900">{project.name}</h3>
                <p className="text-sm text-emerald-700 mb-1">{project.technologies}</p>
                {project.description && (
                  <p className="text-gray-700 leading-relaxed text-sm">{project.description}</p>
                )}
              </div>
            ))}
          </section>
        )}
      </div>
    </div>
  );
};
