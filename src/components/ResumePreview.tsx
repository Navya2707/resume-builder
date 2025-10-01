import React from 'react';
import { Resume } from '../types/resume';
import { ModernTemplate, ClassicTemplate, MinimalTemplate, CreativeTemplate } from './templates';

interface ResumePreviewProps {
  resume: Resume;
}

export const ResumePreview: React.FC<ResumePreviewProps> = ({ resume }) => {
  const renderTemplate = () => {
    switch (resume.templateId) {
      case 'modern':
        return <ModernTemplate resume={resume} />;
      case 'classic':
        return <ClassicTemplate resume={resume} />;
      case 'minimal':
        return <MinimalTemplate resume={resume} />;
      case 'creative':
        return <CreativeTemplate resume={resume} />;
      default:
        return <ModernTemplate resume={resume} />;
    }
  };

  return (
    <div className="bg-gray-100 p-4 rounded-lg">
      <div id="resume-preview" className="transform scale-75 origin-top">
        {renderTemplate()}
      </div>
    </div>
  );
};
