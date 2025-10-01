import { Resume } from '../types/resume';

const STORAGE_KEY = 'resumes';

export const resumeService = {
  getAllResumes(): Resume[] {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },

  getResume(id: string): Resume | null {
    const resumes = this.getAllResumes();
    return resumes.find(r => r.id === id) || null;
  },

  saveResume(resume: Resume): void {
    const resumes = this.getAllResumes();
    const index = resumes.findIndex(r => r.id === resume.id);

    if (index >= 0) {
      resumes[index] = { ...resume, updatedAt: new Date().toISOString() };
    } else {
      resumes.push(resume);
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(resumes));
  },

  deleteResume(id: string): void {
    const resumes = this.getAllResumes().filter(r => r.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(resumes));
  },

  createEmptyResume(): Resume {
    return {
      id: crypto.randomUUID(),
      title: 'Untitled Resume',
      templateId: 'modern',
      personalInfo: {
        fullName: '',
        email: '',
        phone: '',
        location: '',
        summary: ''
      },
      experience: [],
      education: [],
      skills: [],
      projects: [],
      certifications: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  }
};
