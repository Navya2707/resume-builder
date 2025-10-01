import React, { useState, useEffect } from 'react';
import { Resume } from './types/resume';
import { resumeService } from './services/resumeService';
import { ResumeList } from './components/ResumeList';
import { ResumeForm } from './components/ResumeForm';
import { ResumePreview } from './components/ResumePreview';
import { TemplateSelector } from './components/TemplateSelector';
import { exportToPDF } from './utils/pdfExport';
import { FileText, Download, Save, LayoutGrid as Layout, CreditCard as Edit3 } from 'lucide-react';

function App() {
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [currentResume, setCurrentResume] = useState<Resume | null>(null);
  const [view, setView] = useState<'list' | 'edit'>('list');
  const [activeTab, setActiveTab] = useState<'form' | 'template'>('form');

  useEffect(() => {
    loadResumes();
  }, []);

  const loadResumes = () => {
    const loadedResumes = resumeService.getAllResumes();
    setResumes(loadedResumes);
  };

  const handleCreateResume = () => {
    const newResume = resumeService.createEmptyResume();
    setCurrentResume(newResume);
    setView('edit');
    setActiveTab('form');
  };

  const handleSelectResume = (resume: Resume) => {
    setCurrentResume(resume);
    setView('edit');
  };

  const handleDeleteResume = (id: string) => {
    if (window.confirm('Are you sure you want to delete this resume?')) {
      resumeService.deleteResume(id);
      loadResumes();
      if (currentResume?.id === id) {
        setCurrentResume(null);
        setView('list');
      }
    }
  };

  const handleSaveResume = () => {
    if (currentResume) {
      resumeService.saveResume(currentResume);
      loadResumes();
      alert('Resume saved successfully!');
    }
  };

  const handleResumeChange = (updatedResume: Resume) => {
    setCurrentResume(updatedResume);
  };

  const handleTemplateChange = (templateId: string) => {
    if (currentResume) {
      setCurrentResume({ ...currentResume, templateId });
    }
  };

  const handleTitleChange = (title: string) => {
    if (currentResume) {
      setCurrentResume({ ...currentResume, title });
    }
  };

  const handleExportPDF = () => {
    if (currentResume) {
      exportToPDF('resume-preview', currentResume.title || 'resume');
    }
  };

  const handleBackToList = () => {
    setView('list');
    setCurrentResume(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100">
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <FileText size={32} className="text-blue-600" />
              <h1 className="text-3xl font-bold text-gray-900">Resume Builder</h1>
            </div>
            {view === 'edit' && currentResume && (
              <div className="flex gap-3">
                <button
                  onClick={handleBackToList}
                  className="px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Back to List
                </button>
                <button
                  onClick={handleSaveResume}
                  className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  <Save size={20} />
                  Save
                </button>
                <button
                  onClick={handleExportPDF}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Download size={20} />
                  Export PDF
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {view === 'list' ? (
          <ResumeList
            resumes={resumes}
            onSelect={handleSelectResume}
            onDelete={handleDeleteResume}
            onCreate={handleCreateResume}
            selectedId={currentResume?.id || null}
          />
        ) : currentResume ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <input
                  type="text"
                  value={currentResume.title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  className="text-2xl font-bold text-gray-900 w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-4"
                  placeholder="Resume Title"
                />

                <div className="flex gap-2 mb-6 border-b border-gray-200">
                  <button
                    onClick={() => setActiveTab('form')}
                    className={`flex items-center gap-2 px-4 py-2 font-medium transition-colors ${
                      activeTab === 'form'
                        ? 'text-blue-600 border-b-2 border-blue-600'
                        : 'text-gray-600 hover:text-blue-600'
                    }`}
                  >
                    <Edit3 size={18} />
                    Content
                  </button>
                  <button
                    onClick={() => setActiveTab('template')}
                    className={`flex items-center gap-2 px-4 py-2 font-medium transition-colors ${
                      activeTab === 'template'
                        ? 'text-blue-600 border-b-2 border-blue-600'
                        : 'text-gray-600 hover:text-blue-600'
                    }`}
                  >
                    <Layout size={18} />
                    Template
                  </button>
                </div>

                {activeTab === 'form' ? (
                  <div className="max-h-[calc(100vh-350px)] overflow-y-auto pr-4">
                    <ResumeForm resume={currentResume} onChange={handleResumeChange} />
                  </div>
                ) : (
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Choose a Template</h2>
                    <TemplateSelector
                      selectedTemplate={currentResume.templateId}
                      onSelect={handleTemplateChange}
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="lg:sticky lg:top-8 lg:self-start">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Preview</h2>
                <div className="max-h-[calc(100vh-200px)] overflow-y-auto">
                  <ResumePreview resume={currentResume} />
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </main>
    </div>
  );
}

export default App;
