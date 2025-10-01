import React from 'react';

interface Template {
  id: string;
  name: string;
  description: string;
}

interface TemplateSelectorProps {
  selectedTemplate: string;
  onSelect: (templateId: string) => void;
}

const templates: Template[] = [
  {
    id: 'modern',
    name: 'Modern',
    description: 'Clean and professional with blue accents'
  },
  {
    id: 'classic',
    name: 'Classic',
    description: 'Traditional serif font with centered header'
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Simple and elegant with subtle styling'
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'Two-column layout with emerald sidebar'
  }
];

export const TemplateSelector: React.FC<TemplateSelectorProps> = ({ selectedTemplate, onSelect }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {templates.map((template) => (
        <button
          key={template.id}
          onClick={() => onSelect(template.id)}
          className={`p-4 rounded-lg border-2 transition-all ${
            selectedTemplate === template.id
              ? 'border-blue-600 bg-blue-50 shadow-md'
              : 'border-gray-300 hover:border-blue-400 hover:shadow'
          }`}
        >
          <h3 className="font-bold text-gray-900 mb-1">{template.name}</h3>
          <p className="text-xs text-gray-600">{template.description}</p>
        </button>
      ))}
    </div>
  );
};
