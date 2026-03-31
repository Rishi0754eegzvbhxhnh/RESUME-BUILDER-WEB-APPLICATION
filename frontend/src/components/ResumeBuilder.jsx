import React, { useState, useEffect } from 'react';
import { resumeAPI } from '../utils/api';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { localTemplates, fetchRemoteTemplates } from './templates';

const initialSections = {
    personal: {
        firstName: 'Alex', lastName: 'Morgan', title: 'Full Stack Engineer',
        email: 'alex.morgan@email.com', phone: '+1 (415) 555-0182',
        location: 'San Francisco, CA', linkedin: 'linkedin.com/in/alexmorgan',
        github: 'github.com/alexmorgan', portfolio: '',
        websites: [{ id: 1, name: 'Portfolio', url: 'alexmorgan.dev' }]
    },
    summary: 'Full Stack Engineer with 6+ years of experience building scalable web applications and APIs. Passionate about clean code, performance optimization, and delivering exceptional user experiences. Led teams of 5+ engineers and shipped products used by 500K+ users.',
    experience: [
        { id: 1, company: 'Google', role: 'Senior Software Engineer', start: '2020', end: 'Present', current: true, desc: 'Lead architecture of scalable cloud services.\nMentored junior developers and optimized microservices.' }
    ],
    education: [
        { id: 1, school: 'MIT', degree: 'BS', field: 'Computer Science', start: '2016', end: '2020', gpa: '3.9' }
    ],
    projects: [
        { id: 1, name: 'ResumeAI', tech: 'React, Node, OpenAI', url: 'resumeai.io', desc: 'An intelligent resume builder powering 10K+ users.' }
    ],
    certifications: [],
    languages: ['English'],
    skills: ['React', 'Node.js', 'TypeScript', 'Python', 'PostgreSQL', 'AWS', 'Docker', 'GraphQL', 'Redis', 'Git'],
    customSections: []
};

const ALL_FONTS = ['DM Sans', 'Playfair Display', 'Inter', 'Roboto', 'Outfit', 'Montserrat', 'Lato', 'Open Sans', 'Merriweather', 'Nunito', 'Poppins', 'Oswald', 'Raleway', 'Ubuntu'];

const ResumeBuilder = () => {
    const [state, setState] = useState(initialSections);
    const [template, setTemplate] = useState('modern');
    const [remoteTemplates, setRemoteTemplates] = useState([]);

    useEffect(() => {
        async function loadRemote() {
            const templates = await fetchRemoteTemplates("resume");
            setRemoteTemplates(templates || []);
        }
        loadRemote();
    }, []);

    const [accentColor, setAccentColor] = useState('#1e293b');
    const [accentColor2, setAccentColor2] = useState('#334155');
    const [fontFamily, setFontFamily] = useState('DM Sans');
    const [textColor, setTextColor] = useState('#1e293b');
    const [previewZoom, setPreviewZoom] = useState(1);
    const [previewVisible, setPreviewVisible] = useState(true);
    const [aiVisible, setAiVisible] = useState(false);
    const [activeNav, setActiveNav] = useState('personal');
    const [score, setScore] = useState(0);

    const [isDarkMode, setIsDarkMode] = useState(false);

    const [aiInput, setAiInput] = useState('');
    const [aiMessages, setAiMessages] = useState([]);
    const [aiLoading, setAiLoading] = useState(false);

    const [aiSummaryLoading, setAiSummaryLoading] = useState(false);

    // ATS States
    const [jobDesc, setJobDesc] = useState('');
    const [atsResults, setAtsResults] = useState(null);
    const [atsLoading, setAtsLoading] = useState(false);

    const handleAtsScan = async () => {
        if (!jobDesc.trim()) return;
        setAtsLoading(true);
        try {
            const res = await resumeAPI.atsOptimize({ resumeData: state, jobDescription: jobDesc });
            setAtsResults(res.data);
            localStorage.setItem('lastAtsScore', res.data.score);
            localStorage.setItem('lastAtsDetails', JSON.stringify(res.data));
            // If the user hasn't seen the dashboard, let's at least show them the score
            alert(`ATS Scan Complete! Your resume scores ${res.data.score}/100 for this role.`);
        } catch (error) {
            console.error("ATS Error:", error);
            alert("Error scanning resume against job description.");
        } finally {
            setAtsLoading(false);
        }
    };

    const fixKeywords = () => {
        if (!atsResults?.missingKeywords) return;
        const newSkills = [...state.skills];
        atsResults.missingKeywords.forEach(kw => {
            if (!newSkills.includes(kw)) newSkills.push(kw);
        });
        setState(prev => ({ ...prev, skills: newSkills }));
        alert("Top keywords successfully injected into your skills section!");
    };

    // Dynamic Font Loader
    useEffect(() => {
        const fontName = fontFamily.replace(/ /g, '+');
        const linkId = `dynamic-font-${fontName}`;
        if (!document.getElementById(linkId)) {
            const link = document.createElement('link');
            link.id = linkId;
            link.rel = 'stylesheet';
            link.href = `https://fonts.googleapis.com/css2?family=${fontName}:wght@300;400;500;600;700&display=swap`;
            document.head.appendChild(link);
        }
    }, [fontFamily]);

    // Theme logic
    useEffect(() => {
        if (isDarkMode) {
            document.body.classList.remove('theme-light');
            document.body.classList.add('theme-dark');
        } else {
            document.body.classList.remove('theme-dark');
            document.body.classList.add('theme-light');
        }
    }, [isDarkMode]);

    const [aiLinkLoading, setAiLinkLoading] = useState(false);
    const [aiLinkInput, setAiLinkInput] = useState('');
    const [aiLinkVisible, setAiLinkVisible] = useState(false);

    // Score Calculation
    useEffect(() => {
        let newScore = 0;
        const { personal, summary, experience, education, skills, projects } = state;
        if (personal.firstName && personal.lastName) newScore += 10;
        if (personal.title) newScore += 10;
        if (personal.email) newScore += 5;
        if (personal.phone) newScore += 5;
        if (summary && summary.length > 50) newScore += 15;
        if (experience.length > 0 && experience[0].role) newScore += 20;
        if (education.length > 0 && education[0].school) newScore += 10;
        if (skills.length >= 5) newScore += 10;
        else if (skills.length > 0) newScore += 5;
        if (projects.length > 0 && projects[0].name) newScore += 10;
        if (personal.linkedin || personal.github || personal.websites.length > 0) newScore += 5;
        setScore(newScore);
    }, [state]);

    const updateField = (section, field, value) => {
        setState(prev => ({
            ...prev,
            [section]: { ...prev[section], [field]: value }
        }));
    };

    const updateArrayItem = (section, index, field, value) => {
        setState(prev => {
            const newArray = [...prev[section]];
            newArray[index] = { ...newArray[index], [field]: value };
            return { ...prev, [section]: newArray };
        });
    };

    const addArrayItem = (section, defaultItem) => {
        setState(prev => ({
            ...prev,
            [section]: [...prev[section], { id: Date.now(), ...defaultItem }]
        }));
    };

    const removeArrayItem = (section, index) => {
        setState(prev => {
            const newArray = [...prev[section]];
            newArray.splice(index, 1);
            return { ...prev, [section]: newArray };
        });
    };

    const scrollTo = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setActiveNav(id);
    };

    const downloadResume = async () => {
        const previewElement = document.getElementById('resume-preview-container');
        if (!previewElement) return;

        try {
            // Temporarily reset zoom so we capture at 1:1 scale
            const resumeInner = previewElement.querySelector('[style*="transform"]') || previewElement.firstElementChild;
            const prevTransform = resumeInner?.style.transform || '';
            if (resumeInner) resumeInner.style.transform = 'scale(1)';

            const canvas = await html2canvas(previewElement, {
                scale: 2,
                useCORS: true,
                allowTaint: true,
                backgroundColor: '#ffffff',
                logging: false,
                width: previewElement.scrollWidth,
                height: previewElement.scrollHeight,
            });

            if (resumeInner) resumeInner.style.transform = prevTransform;

            // A4 dimensions in mm
            const A4_WIDTH = 210;
            const A4_HEIGHT = 297;

            const imgData = canvas.toDataURL('image/jpeg', 1.0);
            const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

            const imgWidth = A4_WIDTH;
            const imgHeight = (canvas.height * A4_WIDTH) / canvas.width;

            // If content is taller than one page, split across pages
            let yOffset = 0;
            while (yOffset < imgHeight) {
                if (yOffset > 0) pdf.addPage();
                pdf.addImage(imgData, 'JPEG', 0, -yOffset, imgWidth, imgHeight);
                yOffset += A4_HEIGHT;
            }

            pdf.save(`${state.personal.firstName || 'Resume'}_Download.pdf`);
        } catch (error) {
            console.error("Could not generate PDF", error);
            alert("Error downloading PDF");
        }
    };

    const handleGenerateSummary = async () => {
        setAiSummaryLoading(true);
        try {
            const res = await resumeAPI.generateAI({
                section: 'summary',
                prompt: `Role: ${state.personal.title}. Focus on: ${state.skills.slice(0, 5).join(', ')}. Keep it in paragraph format, roughly 3 short sentences.`
            });
            // the backend currently returns "bullets", so join them
            const newSummary = res.data.generatedBullets ? res.data.generatedBullets.join(' ') : "";
            setState(prev => ({ ...prev, summary: newSummary }));
        } catch (error) {
            console.error("AI Error:", error);
            alert("Error generating summary.");
        } finally {
            setAiSummaryLoading(false);
        }
    };

    const handleExtractLinks = async () => {
        if (!aiLinkInput.trim()) return;
        setAiLinkLoading(true);
        try {
            const { data } = await resumeAPI.extractURLsAI({ text: aiLinkInput });
            setState(prev => {
                const newPersonal = { ...prev.personal };
                if (data.github) newPersonal.github = data.github;
                if (data.linkedin) newPersonal.linkedin = data.linkedin;

                let newWebsites = [...newPersonal.websites];
                if (data.websites && Array.isArray(data.websites)) {
                    data.websites.forEach(url => {
                        if (url && !newWebsites.find(w => w.url === url)) {
                            newWebsites.push({ id: Date.now() + Math.random(), name: 'Website', url });
                        }
                    });
                }
                newPersonal.websites = newWebsites;
                return { ...prev, personal: newPersonal };
            });
            setAiLinkInput('');
            setAiLinkVisible(false);
            alert("Links successfully extracted and added!");
        } catch (err) {
            console.log(err);
            alert("Failed to extract links.");
        } finally {
            setAiLinkLoading(false);
        }
    };

    const handleAiChat = async () => {
        if (!aiInput.trim()) return;
        const msg = aiInput.trim();
        setAiInput('');
        setAiMessages(prev => [...prev, { role: 'user', text: msg }]);
        setAiLoading(true);

        try {
            const res = await resumeAPI.chatAI({
                message: msg,
                context: { title: state.personal.title, summary: state.summary }
            });
            setAiMessages(prev => [...prev, { role: 'assistant', text: res.data.reply }]);
        } catch (error) {
            console.error("Chat Error:", error);
            setAiMessages(prev => [...prev, { role: 'assistant', text: "Sorry, I'm having trouble connecting right now." }]);
        } finally {
            setAiLoading(false);
        }
    };

    const [sectionsExpanded, setSectionsExpanded] = useState({
        personal: true, summary: true, experience: true, education: true,
        skills: true, projects: true, certifications: true, languages: true
    });

    const toggleSection = (sec) => {
        setSectionsExpanded(prev => ({ ...prev, [sec]: !prev[sec] }));
    };


    // Render Helpers Let's extract the Preview into a separate function to keep the JSX clean
    const renderPreview = () => {
        let TemplateComponent;

        if (localTemplates[template]) {
            TemplateComponent = React.lazy(localTemplates[template].component);
        } else {
            const remote = remoteTemplates.find(t => t.id === template);
            if (remote) {
                // If it's a remote template, we could load it dynamically here or use an iframe
                TemplateComponent = () => <div className="p-8">Remote templates mapping not implemented yet for component {remote.name}</div>;
            } else {
                TemplateComponent = React.lazy(localTemplates.modern.component);
            }
        }

        return (
            <div id="resume-preview-container" className="w-full flex justify-center">
                <React.Suspense fallback={<div className="p-8 text-center text-gray-500">Loading template...</div>}>
                    <TemplateComponent
                        data={state}
                        accentColor={accentColor}
                        textColor={textColor}
                        fontFamily={fontFamily}
                        previewZoom={previewZoom}
                        isDarkMode={isDarkMode}
                    />
                </React.Suspense>
            </div>
        );
    };



    return (
        <>


            {/* MAIN APP */}
            <div className="app">

                {/* SIDEBAR */}
                <div className="sidebar">
                    <div className="sidebar-label">Sections</div>
                    {['personal', 'summary', 'experience', 'education', 'skills', 'projects', 'certifications', 'languages', 'custom'].map(nav => (
                        <div key={nav} className={`nav-item ${activeNav === nav ? 'active' : ''}`} onClick={() => scrollTo(nav)}>
                            <span className="nav-icon text-capitalize">{nav === 'custom' ? '⭐' : nav.substring(0, 2).toUpperCase()}</span> <span className="capitalize">{nav}</span>
                        </div>
                    ))}

                    <div className="sidebar-divider"></div>
                    <div className="sidebar-label">Template</div>
                    <div className="template-row flex-col items-start px-4 gap-2">
                        {Object.keys(localTemplates).map((key) => (
                            <button key={key} className={`template-chip w-full !justify-between !text-left ${template === key ? 'active' : ''}`} onClick={() => setTemplate(key)}>
                                <span className="capitalize">{localTemplates[key].name}</span>
                                {localTemplates[key].isAts && <span style={{ fontSize: '0.6rem', color: template === key ? 'white' : 'var(--accent3)', fontWeight: 700 }}>ATS ✓</span>}
                            </button>
                        ))}
                        {remoteTemplates.map((t) => (
                            <button key={t.id} className={`template-chip w-full !justify-start !text-left ${template === t.id ? 'active' : ''}`} onClick={() => setTemplate(t.id)}>
                                <span className="capitalize">{t.name} (Web)</span>
                            </button>
                        ))}
                    </div>

                    <div className="sidebar-divider"></div>
                    <div className="sidebar-label">Template Typography</div>
                    <div style={{ padding: '0 16px', marginBottom: '12px' }}>
                        <select
                            style={{ width: '100%', padding: '6px 10px', fontSize: '0.8rem', background: 'var(--surface2)', color: 'var(--text)', border: '1px solid var(--border)', borderRadius: '6px' }}
                            value={fontFamily}
                            onChange={(e) => setFontFamily(e.target.value)}
                        >
                            {ALL_FONTS.map(font => (
                                <option key={font} value={font}>{font}</option>
                            ))}
                        </select>
                    </div>

                    <div className="sidebar-label">Accent Color</div>
                    <div className="color-picker-row flex flex-wrap gap-2" style={{ padding: '0 16px', marginBottom: '10px' }}>
                        {[['#1e293b', '#334155'], ['#6c8ef7', '#818cf8'], ['#10b981', '#059669'], ['#f43f5e', '#e11d48'], ['#8b5cf6', '#7c3aed'], ['#f59e0b', '#d97706']].map(([c1, c2], i) => (
                            <div key={i} className={`color-dot cursor-pointer w-5 h-5 rounded-full ${accentColor === c1 ? 'ring-2 ring-white scale-110' : ''}`} style={{ background: c1 }} onClick={() => { setAccentColor(c1); setAccentColor2(c2); }}></div>
                        ))}
                    </div>

                    <div className="sidebar-label">Text Color</div>
                    <div className="sidebar-label">Controls</div>
                    <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: '8px', paddingBottom: '24px' }}>
                        <button className={`btn w-full !justify-start ${aiVisible ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setAiVisible(!aiVisible)}>
                            ✨ AI Chat
                        </button>
                        <button className={`btn w-full !justify-start ${previewVisible ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setPreviewVisible(!previewVisible)}>
                            👁 Preview
                        </button>
                        <button className="btn btn-success w-full !justify-start" onClick={downloadResume}>
                            ⬇ Download
                        </button>
                    </div>
                </div>

                {/* EDITOR */}
                <div className="editor" id="editor" style={{ color: 'var(--text)' }}>
                    
                    {/* ATS OPTIMIZER SECTION */}
                    <div className="section-card" style={{ border: '1px solid var(--accent)', background: 'rgba(108, 142, 247, 0.05)' }}>
                        <div className="section-header" onClick={() => toggleSection('ats')}>
                            <span className="section-icon">🎯</span>
                            <span className="section-title">ATS Scan & Match</span>
                            <span className={`section-toggle ${sectionsExpanded.ats ? 'open' : ''}`}>▼</span>
                        </div>
                        {sectionsExpanded.ats !== false && (
                            <div className="section-body">
                                <div style={{ fontSize: '0.8rem', color: 'var(--text2)', marginBottom: '12px' }}>Paste the job description below to see how well your resume matches.</div>
                                <textarea 
                                    rows="4" 
                                    placeholder="Paste job description here..." 
                                    value={jobDesc}
                                    onChange={(e) => setJobDesc(e.target.value)}
                                    style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
                                />
                                <button 
                                    className="btn btn-primary" 
                                    style={{ marginTop: '12px', width: '100%', justifyContent: 'center' }}
                                    onClick={handleAtsScan}
                                    disabled={atsLoading || !jobDesc.trim()}
                                >
                                    {atsLoading ? '🔬 Analyzing...' : '🔍 Scan & Match Keyword Engine'}
                                </button>

                                {atsResults && (
                                    <div style={{ marginTop: '20px', padding: '16px', background: 'var(--surface)', borderRadius: '12px', border: '1px solid var(--border)' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                                            <div style={{ fontSize: '0.9rem', fontWeight: 700 }}>ATS Match Score</div>
                                            <div style={{ fontSize: '1.2rem', fontWeight: 800, color: atsResults.score > 80 ? 'var(--accent3)' : 'var(--warn)' }}>{atsResults.score}%</div>
                                        </div>
                                        
                                        <div style={{ marginBottom: '16px' }}>
                                            <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text3)', textTransform: 'uppercase', marginBottom: '8px' }}>Missing Keywords</div>
                                            <div className="flex flex-wrap gap-2 mb-3">
                                                {atsResults.missingKeywords.map((kw, i) => (
                                                    <span key={i} style={{ padding: '4px 10px', background: 'rgba(248, 113, 113, 0.1)', color: 'var(--danger)', borderRadius: '20px', fontSize: '0.72rem', fontWeight: 600 }}>+ {kw}</span>
                                                ))}
                                            </div>
                                            <button 
                                                className="btn btn-ghost btn-sm w-full" 
                                                style={{ border: '1px dashed var(--accent)', color: 'var(--accent)' }}
                                                onClick={fixKeywords}
                                            >
                                                ✨ One-Click Inject Missing Keywords
                                            </button>
                                        </div>

                                        <div>
                                            <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text3)', textTransform: 'uppercase', marginBottom: '8px' }}>Impact Suggestions</div>
                                            <ul style={{ paddingLeft: '18px', margin: 0 }}>
                                                {atsResults.phrasingSuggestions.map((s, i) => (
                                                    <li key={i} style={{ fontSize: '0.8rem', color: 'var(--text2)', marginBottom: '6px', lineHeight: 1.4 }}>{s}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* PERSONAL INFO */}
                    <div className="section-card" id="personal">
                        <div className="section-header" onClick={() => toggleSection('personal')}>
                            <span className="section-icon">👤</span>
                            <span className="section-title">Personal Information</span>
                            <span className={`section-toggle ${sectionsExpanded.personal ? 'open' : ''}`}>▼</span>
                        </div>
                        {sectionsExpanded.personal && (
                            <div className="section-body">
                                <div className="field-row">
                                    <div className="field-group">
                                        <label>First Name *</label>
                                        <input type="text" value={state.personal.firstName} onChange={e => updateField('personal', 'firstName', e.target.value)} />
                                    </div>
                                    <div className="field-group">
                                        <label>Last Name *</label>
                                        <input type="text" value={state.personal.lastName} onChange={e => updateField('personal', 'lastName', e.target.value)} />
                                    </div>
                                </div>
                                <div className="field-group">
                                    <label>Professional Title *</label>
                                    <input type="text" value={state.personal.title} onChange={e => updateField('personal', 'title', e.target.value)} />
                                </div>
                                <div className="field-row">
                                    <div className="field-group">
                                        <label>Email Address</label>
                                        <input type="email" value={state.personal.email} onChange={e => updateField('personal', 'email', e.target.value)} />
                                    </div>
                                    <div className="field-group">
                                        <label>Phone Number</label>
                                        <input type="text" value={state.personal.phone} onChange={e => updateField('personal', 'phone', e.target.value)} />
                                    </div>
                                </div>
                                <div className="field-row">
                                    <div className="field-group">
                                        <label>Location</label>
                                        <input type="text" value={state.personal.location} onChange={e => updateField('personal', 'location', e.target.value)} />
                                    </div>
                                    <div className="field-group">
                                        <label>LinkedIn URL</label>
                                        <input type="text" value={state.personal.linkedin} onChange={e => updateField('personal', 'linkedin', e.target.value)} />
                                    </div>
                                </div>
                                <div className="field-row">
                                    <div className="field-group">
                                        <label>GitHub URL</label>
                                        <input type="text" value={state.personal.github || ''} onChange={e => updateField('personal', 'github', e.target.value)} />
                                    </div>
                                    <div className="field-group">
                                        <label className="flex justify-between items-center">
                                            <span>AI Link Extraction</span>
                                            <button
                                                className="text-[10px] text-[var(--accent)] font-semibold uppercase tracking-wider bg-transparent border-none cursor-pointer hover:underline"
                                                onClick={() => setAiLinkVisible(!aiLinkVisible)}
                                            >
                                                ✨ Use AI
                                            </button>
                                        </label>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text2)', padding: '8px 0' }}>Extract URLs from text automatically.</div>
                                    </div>
                                </div>

                                {/* AI Extraction Modal Inline */}
                                {aiLinkVisible && (
                                    <div style={{ background: 'var(--surface2)', padding: '16px', borderRadius: '8px', marginBottom: '16px', border: '1px solid var(--accent)' }}>
                                        <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--accent)', marginBottom: '8px' }}>✨ AI Magic Link Extractor</div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text2)', marginBottom: '12px' }}>Paste your bio, cover letter, or any block of text containing your links. Our AI will find your GitHub, LinkedIn, and website URLs and add them to your resume automatically.</div>
                                        <textarea
                                            rows="4"
                                            placeholder="Example: You can find my repositories at github.com/alex and connect with me on linkedin at linkedin.com/in/alex."
                                            value={aiLinkInput}
                                            onChange={(e) => setAiLinkInput(e.target.value)}
                                            style={{ marginBottom: '10px' }}
                                        />
                                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                                            <button className="btn btn-ghost btn-sm" onClick={() => setAiLinkVisible(false)}>Cancel</button>
                                            <button className="btn btn-primary btn-sm" onClick={handleExtractLinks} disabled={aiLinkLoading}>
                                                {aiLinkLoading ? 'Extracting...' : 'Extract Links'}
                                            </button>
                                        </div>
                                    </div>
                                )}

                                <div style={{ borderTop: '1px solid var(--border)', paddingTop: '16px', marginTop: '4px' }}>
                                    <label style={{ marginBottom: '12px', display: 'block' }}>Other Websites</label>

                                    {(state.personal.websites || []).map((website, i) => (
                                        <div key={website.id} style={{ display: 'flex', gap: '12px', marginBottom: '10px', alignItems: 'center' }}>
                                            <div style={{ flex: 1 }}>
                                                <input placeholder="Label (e.g. Portfolio)" type="text" value={website.name} onChange={e => {
                                                    const newWebsites = [...state.personal.websites];
                                                    newWebsites[i].name = e.target.value;
                                                    updateField('personal', 'websites', newWebsites);
                                                }} />
                                            </div>
                                            <div style={{ flex: 2 }}>
                                                <input placeholder="https://..." type="text" value={website.url} onChange={e => {
                                                    const newWebsites = [...state.personal.websites];
                                                    newWebsites[i].url = e.target.value;
                                                    updateField('personal', 'websites', newWebsites);
                                                }} />
                                            </div>
                                            <button className="icon-btn danger" style={{ flexShrink: 0 }} onClick={() => {
                                                const newWebsites = [...state.personal.websites];
                                                newWebsites.splice(i, 1);
                                                updateField('personal', 'websites', newWebsites);
                                            }}>✕</button>
                                        </div>
                                    ))}
                                    <button className="add-btn" style={{ marginTop: '8px', padding: '8px' }} onClick={() => {
                                        const newWebsites = [...(state.personal.websites || [])];
                                        newWebsites.push({ id: Date.now(), name: '', url: '' });
                                        updateField('personal', 'websites', newWebsites);
                                    }}>+ Add Another Website</button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* SUMMARY */}
                    <div className="section-card" id="summary">
                        <div className="section-header" onClick={() => toggleSection('summary')}>
                            <span className="section-icon">📝</span>
                            <span className="section-title">Professional Summary</span>
                            <span className={`section-toggle ${sectionsExpanded.summary ? 'open' : ''}`}>▼</span>
                        </div>
                        {sectionsExpanded.summary && (
                            <div className="section-body">
                                <div className="section-tip flex justify-between items-center">
                                    <span>💡 A compelling summary is 2-4 sentences highlighting your key value, years of experience, and top skills.</span>
                                    <button
                                        className="btn btn-primary btn-sm"
                                        onClick={handleGenerateSummary}
                                        disabled={aiSummaryLoading || state.skills.length === 0}
                                        title={state.skills.length === 0 ? "Add at least one skill first" : "Generate using AI"}
                                    >
                                        ✨ {aiSummaryLoading ? 'Writing...' : 'AI Writer'}
                                    </button>
                                </div>
                                <div className="field-group">
                                    <textarea rows="4" value={state.summary} onChange={e => setState(p => ({ ...p, summary: e.target.value }))} maxLength={600} />
                                    <div className="char-count">{state.summary.length} / 600</div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* EXPERIENCE */}
                    <div className="section-card" id="experience">
                        <div className="section-header" onClick={() => toggleSection('experience')}>
                            <span className="section-icon">💼</span>
                            <span className="section-title">Work Experience</span>
                            <span className={`section-toggle ${sectionsExpanded.experience ? 'open' : ''}`}>▼</span>
                        </div>
                        {sectionsExpanded.experience && (
                            <div className="section-body">
                                {state.experience.map((exp, i) => (
                                    <div key={exp.id} className="entry-card">
                                        <div className="entry-card-header">
                                            <span className="entry-title">Experience #{i + 1}</span>
                                            <button className="icon-btn danger" onClick={() => removeArrayItem('experience', i)}>✕</button>
                                        </div>
                                        <div className="field-row">
                                            <div className="field-group">
                                                <label>Job Title</label>
                                                <input type="text" value={exp.role} onChange={e => updateArrayItem('experience', i, 'role', e.target.value)} />
                                            </div>
                                            <div className="field-group">
                                                <label>Company</label>
                                                <input type="text" value={exp.company} onChange={e => updateArrayItem('experience', i, 'company', e.target.value)} />
                                            </div>
                                        </div>
                                        <div className="field-row three">
                                            <div className="field-group">
                                                <label>Start Date</label>
                                                <input type="text" value={exp.start} onChange={e => updateArrayItem('experience', i, 'start', e.target.value)} />
                                            </div>
                                            <div className="field-group">
                                                <label>End Date</label>
                                                <input type="text" disabled={exp.current} value={exp.current ? 'Present' : exp.end} onChange={e => updateArrayItem('experience', i, 'end', e.target.value)} />
                                            </div>
                                            <div className="field-group flex items-end">
                                                <label className="flex items-center gap-2 cursor-pointer pb-2">
                                                    <input type="checkbox" checked={exp.current} onChange={e => updateArrayItem('experience', i, 'current', e.target.checked)} className="w-auto h-auto" />
                                                    Current
                                                </label>
                                            </div>
                                        </div>
                                        <div className="field-group">
                                            <label>Responsibilities & Achievements</label>
                                            <textarea rows="4" value={exp.desc} onChange={e => updateArrayItem('experience', i, 'desc', e.target.value)} />
                                        </div>
                                    </div>
                                ))}
                                <button className="add-btn" onClick={() => addArrayItem('experience', { company: '', role: '', start: '', end: '', current: false, desc: '' })}>+ Add Work Experience</button>
                            </div>
                        )}
                    </div>

                    {/* EDUCATION */}
                    <div className="section-card" id="education">
                        <div className="section-header" onClick={() => toggleSection('education')}>
                            <span className="section-icon">🎓</span>
                            <span className="section-title">Education</span>
                            <span className={`section-toggle ${sectionsExpanded.education ? 'open' : ''}`}>▼</span>
                        </div>
                        {sectionsExpanded.education && (
                            <div className="section-body">
                                {state.education.map((edu, i) => (
                                    <div key={edu.id} className="entry-card">
                                        <div className="entry-card-header">
                                            <span className="entry-title">Education #{i + 1}</span>
                                            <button className="icon-btn danger" onClick={() => removeArrayItem('education', i)}>✕</button>
                                        </div>
                                        <div className="field-group">
                                            <label>School / University</label>
                                            <input type="text" value={edu.school} onChange={e => updateArrayItem('education', i, 'school', e.target.value)} />
                                        </div>
                                        <div className="field-row">
                                            <div className="field-group">
                                                <label>Degree</label>
                                                <input type="text" value={edu.degree} onChange={e => updateArrayItem('education', i, 'degree', e.target.value)} />
                                            </div>
                                            <div className="field-group">
                                                <label>Field of Study</label>
                                                <input type="text" value={edu.field} onChange={e => updateArrayItem('education', i, 'field', e.target.value)} />
                                            </div>
                                        </div>
                                        <div className="field-row three">
                                            <div className="field-group">
                                                <label>Start Date</label>
                                                <input type="text" value={edu.start} onChange={e => updateArrayItem('education', i, 'start', e.target.value)} />
                                            </div>
                                            <div className="field-group">
                                                <label>End Date</label>
                                                <input type="text" value={edu.end} onChange={e => updateArrayItem('education', i, 'end', e.target.value)} />
                                            </div>
                                            <div className="field-group">
                                                <label>GPA / Grade</label>
                                                <input type="text" value={edu.gpa} onChange={e => updateArrayItem('education', i, 'gpa', e.target.value)} />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                <button className="add-btn" onClick={() => addArrayItem('education', { school: '', degree: '', field: '', start: '', end: '', gpa: '' })}>+ Add Education Area</button>
                            </div>
                        )}
                    </div>

                    {/* CERTIFICATIONS */}
                    <div className="section-card" id="certifications">
                        <div className="section-header" onClick={() => toggleSection('certifications')}>
                            <span className="section-icon">📜</span>
                            <span className="section-title">Certifications</span>
                            <span className={`section-toggle ${sectionsExpanded.certifications ? 'open' : ''}`}>▼</span>
                        </div>
                        {sectionsExpanded.certifications && (
                            <div className="section-body">
                                {state.certifications.map((cert, i) => (
                                    <div key={cert.id} className="entry-card">
                                        <div className="entry-card-header">
                                            <span className="entry-title">Certification #{i + 1}</span>
                                            <button className="icon-btn danger" onClick={() => removeArrayItem('certifications', i)}>✕</button>
                                        </div>
                                        <div className="field-row">
                                            <div className="field-group">
                                                <label>Certification Name</label>
                                                <input type="text" value={cert.name} onChange={e => updateArrayItem('certifications', i, 'name', e.target.value)} />
                                            </div>
                                            <div className="field-group">
                                                <label>Issuing Organization</label>
                                                <input type="text" value={cert.issuer} onChange={e => updateArrayItem('certifications', i, 'issuer', e.target.value)} />
                                            </div>
                                        </div>
                                        <div className="field-group w-1/2">
                                            <label>Date Issued</label>
                                            <input type="text" value={cert.date || ''} onChange={e => updateArrayItem('certifications', i, 'date', e.target.value)} />
                                        </div>
                                    </div>
                                ))}
                                <button className="add-btn" onClick={() => addArrayItem('certifications', { name: '', issuer: '', date: '' })}>+ Add Certification</button>
                            </div>
                        )}
                    </div>

                    {/* LANGUAGES */}
                    <div className="section-card" id="languages">
                        <div className="section-header" onClick={() => toggleSection('languages')}>
                            <span className="section-icon">🌐</span>
                            <span className="section-title">Languages</span>
                            <span className={`section-toggle ${sectionsExpanded.languages ? 'open' : ''}`}>▼</span>
                        </div>
                        {sectionsExpanded.languages && (
                            <div className="section-body">
                                <div className="skill-tags">
                                    {state.languages.map((lang, index) => (
                                        <div key={index} className="skill-tag">
                                            {lang}
                                            <button onClick={() => {
                                                const newLangs = [...state.languages];
                                                newLangs.splice(index, 1);
                                                updateField('general', 'languages', newLangs); // Note: special case, update array directly on state
                                                setState(p => ({ ...p, languages: newLangs }));
                                            }}>✕</button>
                                        </div>
                                    ))}
                                </div>
                                <div className="skill-input-row" style={{ marginTop: '10px' }}>
                                    <input
                                        type="text"
                                        placeholder="e.g. English (Fluent) and press Enter"
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' && e.target.value.trim()) {
                                                e.preventDefault();
                                                const newLangs = [...state.languages, e.target.value.trim()];
                                                setState(p => ({ ...p, languages: newLangs }));
                                                e.target.value = '';
                                            }
                                        }}
                                    />
                                </div>
                            </div>
                        )}
                    </div>

                    {/* SKILLS */}
                    <div className="section-card" id="skills">
                        <div className="section-header" onClick={() => toggleSection('skills')}>
                            <span className="section-icon">⚡</span>
                            <span className="section-title">Skills</span>
                            <span className={`section-toggle ${sectionsExpanded.skills ? 'open' : ''}`}>▼</span>
                        </div>
                        {sectionsExpanded.skills && (
                            <div className="section-body">
                                <div className="skill-tags">
                                    {state.skills.map((skill, index) => (
                                        <div key={index} className="skill-tag">
                                            {skill}
                                            <button onClick={() => {
                                                const newSkills = [...state.skills];
                                                newSkills.splice(index, 1);
                                                setState(p => ({ ...p, skills: newSkills }));
                                            }}>✕</button>
                                        </div>
                                    ))}
                                </div>
                                <div className="skill-input-row" style={{ marginTop: '10px' }}>
                                    <input
                                        type="text"
                                        placeholder="e.g. JavaScript, React, Project Management and press Enter"
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' && e.target.value.trim()) {
                                                e.preventDefault();
                                                const newSkills = [...state.skills, e.target.value.trim()];
                                                setState(p => ({ ...p, skills: newSkills }));
                                                e.target.value = '';
                                            }
                                        }}
                                    />
                                </div>
                            </div>
                        )}
                    </div>

                    {/* PROJECTS */}
                    <div className="section-card" id="projects">
                        <div className="section-header" onClick={() => toggleSection('projects')}>
                            <span className="section-icon">🚀</span>
                            <span className="section-title">Projects</span>
                            <span className={`section-toggle ${sectionsExpanded.projects ? 'open' : ''}`}>▼</span>
                        </div>
                        {sectionsExpanded.projects && (
                            <div className="section-body">
                                {state.projects.map((proj, i) => (
                                    <div key={proj.id} className="entry-card">
                                        <div className="entry-card-header">
                                            <span className="entry-title">Project #{i + 1}</span>
                                            <button className="icon-btn danger" onClick={() => removeArrayItem('projects', i)}>✕</button>
                                        </div>
                                        <div className="field-row">
                                            <div className="field-group">
                                                <label>Project Name</label>
                                                <input type="text" value={proj.name} onChange={e => updateArrayItem('projects', i, 'name', e.target.value)} />
                                            </div>
                                            <div className="field-group">
                                                <label>Technologies Used</label>
                                                <input type="text" value={proj.tech} onChange={e => updateArrayItem('projects', i, 'tech', e.target.value)} />
                                            </div>
                                        </div>
                                        <div className="field-group">
                                            <label>Project URL</label>
                                            <input type="text" value={proj.url} onChange={e => updateArrayItem('projects', i, 'url', e.target.value)} />
                                        </div>
                                        <div className="field-group">
                                            <label>Description</label>
                                            <textarea rows="3" value={proj.desc} onChange={e => updateArrayItem('projects', i, 'desc', e.target.value)} />
                                        </div>
                                    </div>
                                ))}
                                <button className="add-btn" onClick={() => addArrayItem('projects', { name: '', tech: '', url: '', desc: '' })}>+ Add Project</button>
                            </div>
                        )}
                    </div>

                    {/* CUSTOM SECTIONS */}
                    {(state.customSections || []).map((section, sectionIndex) => (
                        <div className="section-card" id={`custom-${section.id}`} key={section.id}>
                            <div className="section-header" onClick={() => toggleSection(`custom-${section.id}`)}>
                                <span className="section-icon">⭐</span>
                                <input
                                    type="text"
                                    style={{ flex: 1, background: 'transparent', border: 'none', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text)', outline: 'none', padding: 0 }}
                                    value={section.title}
                                    onClick={(e) => e.stopPropagation()}
                                    onChange={e => {
                                        const newSections = [...state.customSections];
                                        newSections[sectionIndex].title = e.target.value;
                                        setState(p => ({ ...p, customSections: newSections }));
                                    }}
                                />
                                <button className="icon-btn danger" style={{ marginLeft: '10px' }} onClick={(e) => {
                                    e.stopPropagation();
                                    const newSections = [...state.customSections];
                                    newSections.splice(sectionIndex, 1);
                                    setState(p => ({ ...p, customSections: newSections }));
                                }}>✕</button>
                                <span className={`section-toggle ${sectionsExpanded[`custom-${section.id}`] ? 'open' : ''}`}>▼</span>
                            </div>
                            {sectionsExpanded[`custom-${section.id}`] !== false && (
                                <div className="section-body">
                                    {section.items.map((item, i) => (
                                        <div key={item.id} className="entry-card">
                                            <div className="entry-card-header">
                                                <span className="entry-title">Item #{i + 1}</span>
                                                <button className="icon-btn danger" onClick={() => {
                                                    const newSections = [...state.customSections];
                                                    newSections[sectionIndex].items.splice(i, 1);
                                                    setState(p => ({ ...p, customSections: newSections }));
                                                }}>✕</button>
                                            </div>
                                            <div className="field-row">
                                                <div className="field-group">
                                                    <label>Title / Header</label>
                                                    <input type="text" value={item.title} onChange={e => {
                                                        const newSections = [...state.customSections];
                                                        newSections[sectionIndex].items[i].title = e.target.value;
                                                        setState(p => ({ ...p, customSections: newSections }));
                                                    }} />
                                                </div>
                                                <div className="field-group">
                                                    <label>Subtitle / Organization</label>
                                                    <input type="text" value={item.subtitle} onChange={e => {
                                                        const newSections = [...state.customSections];
                                                        newSections[sectionIndex].items[i].subtitle = e.target.value;
                                                        setState(p => ({ ...p, customSections: newSections }));
                                                    }} />
                                                </div>
                                            </div>
                                            <div className="field-row">
                                                <div className="field-group">
                                                    <label>Date / Duration</label>
                                                    <input type="text" value={item.date} onChange={e => {
                                                        const newSections = [...state.customSections];
                                                        newSections[sectionIndex].items[i].date = e.target.value;
                                                        setState(p => ({ ...p, customSections: newSections }));
                                                    }} />
                                                </div>
                                                <div className="field-group">
                                                    <label>Location / Details</label>
                                                    <input type="text" value={item.location} onChange={e => {
                                                        const newSections = [...state.customSections];
                                                        newSections[sectionIndex].items[i].location = e.target.value;
                                                        setState(p => ({ ...p, customSections: newSections }));
                                                    }} />
                                                </div>
                                            </div>
                                            <div className="field-group">
                                                <label>Description</label>
                                                <textarea rows="3" value={item.desc} onChange={e => {
                                                    const newSections = [...state.customSections];
                                                    newSections[sectionIndex].items[i].desc = e.target.value;
                                                    setState(p => ({ ...p, customSections: newSections }));
                                                }} />
                                            </div>
                                        </div>
                                    ))}
                                    <button className="add-btn" onClick={() => {
                                        const newSections = [...state.customSections];
                                        newSections[sectionIndex].items.push({ id: Date.now(), title: '', subtitle: '', date: '', location: '', desc: '' });
                                        setState(p => ({ ...p, customSections: newSections }));
                                    }}>+ Add Item</button>
                                </div>
                            )}
                        </div>
                    ))}

                    <button className="btn btn-primary" style={{ width: '100%', padding: '12px', justifyContent: 'center', marginTop: '16px' }} onClick={() => {
                        const newId = Date.now();
                        setState(p => ({
                            ...p,
                            customSections: [...(p.customSections || []), { id: newId, title: 'Custom Section', items: [] }]
                        }));
                        setSectionsExpanded(prev => ({ ...prev, [`custom-${newId}`]: true }));
                    }}>
                        ⭐ Add Custom Section
                    </button>
                </div>

                {/* PREVIEW PANEL */}
                {previewVisible && (
                    <div className="preview-panel">
                        <div className="preview-header">
                            <span>📄</span>
                            <span className="preview-title">Live Preview</span>
                            <div className="preview-controls">
                                <button className="btn btn-ghost btn-sm" onClick={() => setPreviewZoom(z => Math.max(0.5, z - 0.1))}>−</button>
                                <span style={{ fontSize: '0.72rem', color: 'var(--text3)', padding: '0 4px' }}>{Math.round(previewZoom * 100)}%</span>
                                <button className="btn btn-ghost btn-sm" onClick={() => setPreviewZoom(z => Math.min(1.5, z + 0.1))}>+</button>
                            </div>
                        </div>
                        <div className="preview-wrap">
                            {renderPreview()}
                        </div>
                    </div>
                )}
                {/* AI CHAT PANEL */}
                {aiVisible && (
                    <div className="ai-panel">
                        <div className="ai-header">
                            <div className="ai-dot"></div>
                            <span className="ai-title">AI Assistant</span>
                            <button 
                                style={{ background: 'transparent', border: 'none', color: 'var(--text2)', cursor: 'pointer', marginLeft: 'auto', fontSize: '1rem' }}
                                onClick={() => setAiVisible(false)}
                            >✕</button>
                        </div>
                        <div className="ai-body">
                            {aiMessages.length === 0 ? (
                                <div style={{ padding: '20px', textAlign: 'center', opacity: 0.6 }}>
                                    <div style={{ fontSize: '2rem', marginBottom: '12px' }}>✨</div>
                                    <div style={{ fontSize: '0.85rem' }}>Ask me to review your resume, or suggest better phrasing for an experience!</div>
                                </div>
                            ) : (
                                aiMessages.map((m, i) => (
                                    <div key={i} style={{ 
                                        padding: '10px 14px', 
                                        background: m.role === 'assistant' ? 'var(--surface2)' : 'var(--accent)', 
                                        color: m.role === 'assistant' ? 'var(--text)' : 'white',
                                        borderRadius: '12px',
                                        fontSize: '0.8rem',
                                        alignSelf: m.role === 'assistant' ? 'flex-start' : 'flex-end',
                                        maxWidth: '90%',
                                        lineHeight: 1.5,
                                        border: m.role === 'assistant' ? '1px solid var(--border)' : 'none',
                                        marginBottom: '10px'
                                    }}>
                                        {m.text}
                                    </div>
                                ))
                            )}
                            {aiLoading && <div style={{ fontSize: '0.7rem', color: 'var(--text3)', animation: 'pulse 1.5s infinite', padding: '10px' }}>AI is typing...</div>}
                        </div>
                        <div className="ai-input-area">
                            <div className="ai-input-row">
                                <input 
                                    type="text" 
                                    value={aiInput} 
                                    onChange={(e) => setAiInput(e.target.value)} 
                                    placeholder="Ask for feedback..." 
                                    onKeyDown={(e) => e.key === 'Enter' && handleAiChat()}
                                />
                                <button className="ai-send-btn" onClick={handleAiChat} disabled={aiLoading || !aiInput.trim()}>
                                    ➤
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
};

export default ResumeBuilder;
