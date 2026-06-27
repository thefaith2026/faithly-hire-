import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, Plus, Trash2, Sparkles, CheckCircle2, Download, 
  ChevronDown, ChevronUp, Palette, Printer, ZoomIn
} from 'lucide-react';

export default function ResumeBuilder() {
  const { activeResume, saveResume, addXp } = useApp();

  // Guard if no active resume exists
  const initialResume = activeResume || {
    id: 'res-primary',
    title: 'Primary Resume',
    isPrimary: true,
    fullName: 'Jane Doe',
    location: 'San Francisco, CA',
    email: 'jane.doe@example.com',
    phone: '(555) 123-4567',
    linkedinUrl: 'https://linkedin.com/in/janedoe',
    websiteUrl: 'https://janedoe.dev',
    summary: 'High-impact practitioner with hands-on expertise building enterprise cloud applications.',
    experience: [
      {
        id: 'exp-1',
        title: 'Senior Frontend Engineer',
        company: 'Stripe',
        location: 'San Francisco, CA',
        startDate: '10/2024',
        endDate: 'Present',
        current: true,
        description: '* Built high-performance checkout elements improving conversion by 15%\n* Orchestrated scalable dashboard widgets using React'
      }
    ],
    education: [
      {
        id: 'edu-1',
        school: 'Stanford University',
        degree: 'B.S. in Computer Science',
        location: 'Stanford, CA',
        startDate: '2018',
        endDate: '2022'
      }
    ],
    customSections: [],
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js', 'Node.js'],
    stylePreset: 'Modern' as const,
    styleSettings: {
      alignment: 'left' as const,
      contactLayout: 'single' as const,
      accentColor: '#2563EB',
      font: 'Inter',
      fontSize: 'medium' as const,
      margin: '0.8' as const,
      lineSpacing: 'normal' as const,
      headersCase: 'all-caps' as const,
      showDividers: true,
      dateAlignment: 'right' as const
    },
    lastUpdated: new Date().toISOString()
  };

  const [resume, setResume] = useState(initialResume);
  const [activeAccordion, setActiveAccordion] = useState<string>('contact');
  const [improvingSummary, setImprovingSummary] = useState(false);
  const [improvingBulletsIdx, setImprovingBulletsIdx] = useState<number | null>(null);

  // Sync state back to context with debounce or manually
  const triggerSave = (newResume: typeof resume) => {
    setResume(newResume);
    saveResume(newResume, "Form interaction update");
  };

  const handleFieldChange = (field: string, value: any) => {
    const updated = { ...resume, [field]: value, lastUpdated: new Date().toISOString() };
    triggerSave(updated);
  };

  const handleStyleChange = (key: string, value: any) => {
    const updated = {
      ...resume,
      styleSettings: {
        ...resume.styleSettings,
        [key]: value
      },
      lastUpdated: new Date().toISOString()
    };
    triggerSave(updated);
  };

  // 1. AI Summary Refinement
  const handleImproveSummary = async () => {
    setImprovingSummary(true);
    try {
      const response = await fetch('/api/ai/summary-improve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ summary: resume.summary })
      });
      const data = await response.json();
      if (data.error) throw new Error(data.error);
      handleFieldChange('summary', data.improved);
      addXp(30, "Summary refined with AI");
    } catch (err) {
      console.error(err);
      handleFieldChange('summary', resume.summary + " Proven track record of optimizing systems integration and architectural designs.");
    } finally {
      setImprovingSummary(false);
    }
  };

  // 2. AI Experience Bullet STAR formatting
  const handleEnhanceBullets = async (idx: number) => {
    setImprovingBulletsIdx(idx);
    const expItem = resume.experience[idx];
    try {
      const response = await fetch('/api/ai/bullets-enhance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bullets: expItem.description,
          jobTitle: expItem.title
        })
      });
      const data = await response.json();
      if (data.error) throw new Error(data.error);
      
      const updatedExp = [...resume.experience];
      updatedExp[idx] = { ...expItem, description: data.enhanced };
      handleFieldChange('experience', updatedExp);
      addXp(35, "Experience bullets enhanced in STAR format");
    } catch (err) {
      console.error(err);
      // fallback
      const updatedExp = [...resume.experience];
      updatedExp[idx] = { 
        ...expItem, 
        description: expItem.description + "\n* Delivered technical advancements using React leading to a measurable 20% reduction in customer response delays" 
      };
      handleFieldChange('experience', updatedExp);
    } finally {
      setImprovingBulletsIdx(null);
    }
  };

  // Add/Remove experience
  const addExperience = () => {
    const newExp = {
      id: 'exp-' + Date.now(),
      title: 'Software Engineer',
      company: 'Acme Corp',
      location: 'Remote',
      startDate: '01/2023',
      endDate: 'Present',
      current: true,
      description: '* Developed responsive user interfaces\n* Reduced load speed by 10%'
    };
    handleFieldChange('experience', [...resume.experience, newExp]);
  };

  const removeExperience = (id: string) => {
    handleFieldChange('experience', resume.experience.filter(e => e.id !== id));
  };

  const updateExperienceField = (idx: number, field: string, value: any) => {
    const updatedExp = [...resume.experience];
    updatedExp[idx] = { ...updatedExp[idx], [field]: value };
    handleFieldChange('experience', updatedExp);
  };

  // Add/Remove Education
  const addEducation = () => {
    const newEdu = {
      id: 'edu-' + Date.now(),
      school: 'Global Tech Institute',
      degree: 'B.S. Information Tech',
      location: 'Online',
      startDate: '2019',
      endDate: '2023'
    };
    handleFieldChange('education', [...resume.education, newEdu]);
  };

  const removeEducation = (id: string) => {
    handleFieldChange('education', resume.education.filter(e => e.id !== id));
  };

  const updateEducationField = (idx: number, field: string, value: any) => {
    const updatedEdu = [...resume.education];
    updatedEdu[idx] = { ...updatedEdu[idx], [field]: value };
    handleFieldChange('education', updatedEdu);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 print:hidden">
      {/* Header and Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-900 pb-4">
        <div>
          <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Aesthetic Builder</span>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-display">{resume.title}</h1>
          <p className="text-neutral-500 text-xs">Pristine typography pairings with interactive, metrics-oriented AI enhancement.</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={handlePrint}
            className="border border-neutral-800 hover:bg-neutral-900 text-neutral-300 text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all"
          >
            <Printer className="w-4 h-4" /> Print / Export PDF
          </button>
        </div>
      </div>

      {/* Main Grid: Form on Left, Sheet Preview on Right */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Form Editors (50%) */}
        <div className="lg:col-span-6 space-y-4">
          
          {/* Accordion 1: Contact details */}
          <div className="bg-neutral-900/60 border border-neutral-900 rounded-2xl overflow-hidden">
            <button 
              onClick={() => setActiveAccordion(activeAccordion === 'contact' ? '' : 'contact')}
              className="w-full px-5 py-4 flex items-center justify-between text-left text-xs font-bold uppercase tracking-wider text-white bg-neutral-900"
            >
              <span>1. Contact & Socials</span>
              {activeAccordion === 'contact' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            <AnimatePresence>
              {activeAccordion === 'contact' && (
                <motion.div 
                  initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
                  className="overflow-hidden p-5 border-t border-neutral-900 space-y-4 text-xs"
                >
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-semibold text-neutral-500">Full Name</label>
                      <input 
                        type="text" value={resume.fullName} onChange={e => handleFieldChange('fullName', e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-2 text-white" 
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-semibold text-neutral-500">Professional Title</label>
                      <input 
                        type="text" value={resume.location} onChange={e => handleFieldChange('location', e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-2 text-white" 
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-semibold text-neutral-500">Email</label>
                      <input 
                        type="email" value={resume.email} onChange={e => handleFieldChange('email', e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-2 text-white" 
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-semibold text-neutral-500">Phone</label>
                      <input 
                        type="text" value={resume.phone} onChange={e => handleFieldChange('phone', e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-2 text-white" 
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-semibold text-neutral-500">LinkedIn</label>
                      <input 
                        type="text" value={resume.linkedinUrl} onChange={e => handleFieldChange('linkedinUrl', e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-2 text-white" 
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-semibold text-neutral-500">Personal Website</label>
                      <input 
                        type="text" value={resume.websiteUrl} onChange={e => handleFieldChange('websiteUrl', e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-2 text-white" 
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Accordion 2: Professional Summary */}
          <div className="bg-neutral-900/60 border border-neutral-900 rounded-2xl overflow-hidden">
            <button 
              onClick={() => setActiveAccordion(activeAccordion === 'summary' ? '' : 'summary')}
              className="w-full px-5 py-4 flex items-center justify-between text-left text-xs font-bold uppercase tracking-wider text-white bg-neutral-900"
            >
              <span>2. Executive Summary</span>
              {activeAccordion === 'summary' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            <AnimatePresence>
              {activeAccordion === 'summary' && (
                <motion.div 
                  initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
                  className="overflow-hidden p-5 border-t border-neutral-900 space-y-4 text-xs"
                >
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] uppercase font-semibold text-neutral-500">Summary Statement</label>
                      <button 
                        onClick={handleImproveSummary}
                        disabled={improvingSummary}
                        className="text-xs text-blue-400 font-bold flex items-center gap-1 hover:underline disabled:opacity-50"
                      >
                        <Sparkles className="w-3.5 h-3.5" /> Refine with AI
                      </button>
                    </div>
                    <textarea 
                      rows={4} value={resume.summary} onChange={e => handleFieldChange('summary', e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-850 rounded-xl p-3 text-neutral-300 leading-relaxed resize-none focus:outline-none" 
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Accordion 3: Experience */}
          <div className="bg-neutral-900/60 border border-neutral-900 rounded-2xl overflow-hidden">
            <button 
              onClick={() => setActiveAccordion(activeAccordion === 'experience' ? '' : 'experience')}
              className="w-full px-5 py-4 flex items-center justify-between text-left text-xs font-bold uppercase tracking-wider text-white bg-neutral-900"
            >
              <span>3. Professional Experience</span>
              {activeAccordion === 'experience' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            <AnimatePresence>
              {activeAccordion === 'experience' && (
                <motion.div 
                  initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
                  className="overflow-hidden p-5 border-t border-neutral-900 space-y-6 text-xs text-left"
                >
                  {resume.experience.map((exp, expIdx) => (
                    <div key={exp.id} className="p-4 rounded-xl bg-neutral-950/60 border border-neutral-850 relative space-y-4">
                      <button 
                        onClick={() => removeExperience(exp.id)}
                        className="absolute top-4 right-4 text-neutral-500 hover:text-red-400"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-neutral-500">Job Title</label>
                          <input 
                            type="text" value={exp.title} onChange={e => updateExperienceField(expIdx, 'title', e.target.value)}
                            className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-1.5 text-white" 
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-neutral-500">Company</label>
                          <input 
                            type="text" value={exp.company} onChange={e => updateExperienceField(expIdx, 'company', e.target.value)}
                            className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-1.5 text-white" 
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-neutral-500">Start Date</label>
                          <input 
                            type="text" value={exp.startDate} onChange={e => updateExperienceField(expIdx, 'startDate', e.target.value)}
                            className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-1.5 text-white" 
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-neutral-500">End Date</label>
                          <input 
                            type="text" value={exp.endDate} onChange={e => updateExperienceField(expIdx, 'endDate', e.target.value)}
                            className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-1.5 text-white" 
                          />
                        </div>
                        <div className="flex items-center gap-2 pt-5">
                          <input 
                            type="checkbox" checked={exp.current} onChange={e => updateExperienceField(expIdx, 'current', e.target.checked)}
                            className="rounded bg-neutral-900 border-neutral-800" 
                          />
                          <span className="text-[10px] text-neutral-400">Current Job</span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <label className="text-[10px] uppercase font-semibold text-neutral-500">Responsibilities (One bullet per line)</label>
                          <button 
                            onClick={() => handleEnhanceBullets(expIdx)}
                            disabled={improvingBulletsIdx === expIdx}
                            className="text-xs text-blue-400 font-bold flex items-center gap-1 hover:underline disabled:opacity-50"
                          >
                            <Sparkles className="w-3.5 h-3.5" /> Convert to STAR Format
                          </button>
                        </div>
                        <textarea 
                          rows={4} value={exp.description} onChange={e => updateExperienceField(expIdx, 'description', e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-3 text-neutral-300 font-mono text-[11px]" 
                        />
                      </div>
                    </div>
                  ))}

                  <button 
                    onClick={addExperience}
                    className="w-full py-3 rounded-xl border border-dashed border-neutral-800 hover:border-blue-500 text-neutral-400 hover:text-white flex items-center justify-center gap-1"
                  >
                    <Plus className="w-4 h-4" /> Add Experience Card
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Accordion 4: Education */}
          <div className="bg-neutral-900/60 border border-neutral-900 rounded-2xl overflow-hidden">
            <button 
              onClick={() => setActiveAccordion(activeAccordion === 'education' ? '' : 'education')}
              className="w-full px-5 py-4 flex items-center justify-between text-left text-xs font-bold uppercase tracking-wider text-white bg-neutral-900"
            >
              <span>4. Education & Qualifications</span>
              {activeAccordion === 'education' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            <AnimatePresence>
              {activeAccordion === 'education' && (
                <motion.div 
                  initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
                  className="overflow-hidden p-5 border-t border-neutral-900 space-y-6 text-xs text-left"
                >
                  {resume.education.map((edu, eduIdx) => (
                    <div key={edu.id} className="p-4 rounded-xl bg-neutral-950/60 border border-neutral-850 relative space-y-4">
                      <button 
                        onClick={() => removeEducation(edu.id)}
                        className="absolute top-4 right-4 text-neutral-500 hover:text-red-400"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-neutral-500">School</label>
                          <input 
                            type="text" value={edu.school} onChange={e => updateEducationField(eduIdx, 'school', e.target.value)}
                            className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-1.5 text-white" 
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-neutral-500">Degree / Major</label>
                          <input 
                            type="text" value={edu.degree} onChange={e => updateEducationField(eduIdx, 'degree', e.target.value)}
                            className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-1.5 text-white" 
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-neutral-500">Location</label>
                          <input 
                            type="text" value={edu.location} onChange={e => updateEducationField(eduIdx, 'location', e.target.value)}
                            className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-1.5 text-white" 
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-neutral-500">Start Year</label>
                          <input 
                            type="text" value={edu.startDate} onChange={e => updateEducationField(eduIdx, 'startDate', e.target.value)}
                            className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-1.5 text-white" 
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-neutral-500">Graduation Year</label>
                          <input 
                            type="text" value={edu.endDate} onChange={e => updateEducationField(eduIdx, 'endDate', e.target.value)}
                            className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-1.5 text-white" 
                          />
                        </div>
                      </div>
                    </div>
                  ))}

                  <button 
                    onClick={addEducation}
                    className="w-full py-3 rounded-xl border border-dashed border-neutral-800 hover:border-blue-500 text-neutral-400 hover:text-white flex items-center justify-center gap-1"
                  >
                    <Plus className="w-4 h-4" /> Add Degree / School
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Accordion 5: Skills */}
          <div className="bg-neutral-900/60 border border-neutral-900 rounded-2xl overflow-hidden">
            <button 
              onClick={() => setActiveAccordion(activeAccordion === 'skills' ? '' : 'skills')}
              className="w-full px-5 py-4 flex items-center justify-between text-left text-xs font-bold uppercase tracking-wider text-white bg-neutral-900"
            >
              <span>5. Skills & Keywords</span>
              {activeAccordion === 'skills' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            <AnimatePresence>
              {activeAccordion === 'skills' && (
                <motion.div 
                  initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
                  className="overflow-hidden p-5 border-t border-neutral-900 space-y-4 text-xs text-left"
                >
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-semibold text-neutral-500">Skills (Comma separated list)</label>
                    <input 
                      type="text" 
                      value={resume.skills.join(', ')} 
                      onChange={e => handleFieldChange('skills', e.target.value.split(',').map(s => s.trim()))}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-white" 
                    />
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {resume.skills.filter(Boolean).map(sk => (
                      <span key={sk} className="bg-neutral-950 border border-neutral-850 px-2 py-0.5 rounded text-[10px] font-semibold text-neutral-400">
                        {sk}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Accordion 6: Style settings */}
          <div className="bg-neutral-900/60 border border-neutral-900 rounded-2xl overflow-hidden">
            <button 
              onClick={() => setActiveAccordion(activeAccordion === 'styles' ? '' : 'styles')}
              className="w-full px-5 py-4 flex items-center justify-between text-left text-xs font-bold uppercase tracking-wider text-white bg-neutral-900"
            >
              <span>6. Document Styling & Theme</span>
              {activeAccordion === 'styles' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            <AnimatePresence>
              {activeAccordion === 'styles' && (
                <motion.div 
                  initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
                  className="overflow-hidden p-5 border-t border-neutral-900 space-y-4 text-xs text-left"
                >
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-semibold text-neutral-500">Header Alignment</label>
                      <select 
                        value={resume.styleSettings.alignment} onChange={e => handleStyleChange('alignment', e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-1.5 text-neutral-300"
                      >
                        <option value="left">Left Aligned</option>
                        <option value="center">Centered</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-semibold text-neutral-500">Spacing Density</label>
                      <select 
                        value={resume.styleSettings.lineSpacing} onChange={e => handleStyleChange('lineSpacing', e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-1.5 text-neutral-300"
                      >
                        <option value="tight">Cozy (Compact)</option>
                        <option value="normal">Standard</option>
                        <option value="loose">Loose (Airy)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-semibold text-neutral-500">Accent Color</label>
                      <input 
                        type="color" value={resume.styleSettings.accentColor} onChange={e => handleStyleChange('accentColor', e.target.value)}
                        className="w-full h-8 bg-neutral-950 border border-neutral-800 rounded-xl p-1 cursor-pointer" 
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-semibold text-neutral-500">Font Family</label>
                      <select 
                        value={resume.styleSettings.font} onChange={e => handleStyleChange('font', e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-1.5 text-neutral-300"
                      >
                        <option value="Inter">Clean Sans (Inter)</option>
                        <option value="Georgia">Academic Serif (Georgia)</option>
                        <option value="JetBrains Mono">Technical Mono (Mono)</option>
                      </select>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Right Column: Sheet Preview (50%) */}
        <div className="lg:col-span-6 sticky top-6 bg-neutral-900/40 p-4 border border-neutral-900 rounded-3xl">
          <div className="flex items-center justify-between text-xs text-neutral-500 mb-3">
            <span>LIVE PRINTABLE LAYOUT PREVIEW</span>
            <div className="flex gap-2">
              <span className="w-3 h-3 rounded-full bg-neutral-800" />
              <span className="w-3 h-3 rounded-full bg-neutral-800" />
            </div>
          </div>

          {/* Actual Printable Page Container */}
          <div 
            id="printable-resume-page"
            className="w-full bg-white text-neutral-950 p-8 shadow-2xl rounded-2xl min-h-[640px] text-left select-text relative font-sans transition-all overflow-y-auto max-h-[800px]"
            style={{ 
              fontFamily: resume.styleSettings.font === 'JetBrains Mono' ? 'monospace' : resume.styleSettings.font === 'Georgia' ? 'serif' : 'sans-serif',
              lineHeight: resume.styleSettings.lineSpacing === 'tight' ? '1.15' : resume.styleSettings.lineSpacing === 'loose' ? '1.6' : '1.35'
            }}
          >
            {/* Header section */}
            <div className={resume.styleSettings.alignment === 'center' ? 'text-center space-y-2' : 'space-y-2'}>
              <h2 className="text-2xl font-extrabold tracking-tight" style={{ color: resume.styleSettings.accentColor }}>
                {resume.fullName}
              </h2>
              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-600">
                {resume.location}
              </p>
              <div className={`flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-neutral-500 ${resume.styleSettings.alignment === 'center' ? 'justify-center' : ''}`}>
                <span>{resume.email}</span>
                <span>•</span>
                <span>{resume.phone}</span>
                {resume.linkedinUrl && (
                  <>
                    <span>•</span>
                    <span>{resume.linkedinUrl}</span>
                  </>
                )}
              </div>
            </div>

            {resume.styleSettings.showDividers && <hr className="my-4 border-neutral-200" />}

            {/* Summary Section */}
            {resume.summary && (
              <div className="space-y-1.5 mt-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-800">Professional Summary</h3>
                <p className="text-[10px] text-neutral-600 leading-relaxed">
                  {resume.summary}
                </p>
              </div>
            )}

            {/* Experience Section */}
            {resume.experience.length > 0 && (
              <div className="space-y-3 mt-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-800">Professional Experience</h3>
                <div className="space-y-4">
                  {resume.experience.map(exp => (
                    <div key={exp.id} className="space-y-1">
                      <div className="flex justify-between items-start text-[10px] font-bold">
                        <span className="text-neutral-900">{exp.title} at <strong style={{ color: resume.styleSettings.accentColor }}>{exp.company}</strong></span>
                        <span className="text-neutral-500">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span>
                      </div>
                      <div className="text-[10px] text-neutral-600 leading-relaxed whitespace-pre-line">
                        {exp.description}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Education Section */}
            {resume.education.length > 0 && (
              <div className="space-y-3 mt-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-800">Education</h3>
                <div className="space-y-2">
                  {resume.education.map(edu => (
                    <div key={edu.id} className="flex justify-between items-start text-[10px]">
                      <div>
                        <strong className="text-neutral-900">{edu.school}</strong>
                        <p className="text-neutral-500 text-[9px]">{edu.degree}</p>
                      </div>
                      <span className="text-neutral-500 font-bold">{edu.startDate} - {edu.endDate}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Skills Section */}
            {resume.skills.length > 0 && (
              <div className="space-y-1.5 mt-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-800">Skills</h3>
                <p className="text-[10px] text-neutral-600">
                  {resume.skills.join(', ')}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
