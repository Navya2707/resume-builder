import React from 'react';
import { Resume } from '../types/resume';
import { FileText, Trash2, Plus } from 'lucide-react';

interface ResumeListProps {
  resumes: Resume[];
  onSelect: (resume: Resume) => void;
  onDelete: (id: string) => void;
  onCreate: () => void;
  selectedId: string | null;
}

export const ResumeList: React.FC<ResumeListProps> = ({
  resumes,
  onSelect,
  onDelete,
  onCreate,
  selectedId
}) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">My Resumes</h2>
        <button
          onClick={onCreate}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus size={20} />
          New Resume
        </button>
      </div>

      {resumes.length === 0 ? (
        <div className="text-center py-12">
          <FileText size={48} className="mx-auto text-gray-400 mb-4" />
          <p className="text-gray-600 mb-4">No resumes yet</p>
          <button
            onClick={onCreate}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Create Your First Resume
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {resumes.map((resume) => (
            <div
              key={resume.id}
              className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                selectedId === resume.id
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-200 hover:border-blue-400'
              }`}
              onClick={() => onSelect(resume)}
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 text-lg mb-1">{resume.title}</h3>
                  <p className="text-sm text-gray-600">
                    {resume.personalInfo.fullName || 'No name'}
                  </p>
                  <p className="text-xs text-gray-500 mt-2">
                    Updated: {formatDate(resume.updatedAt)}
                  </p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(resume.id);
                  }}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
