import React from 'react';

export default function ClassicTemplate({ data, accentColor, textColor, fontFamily, previewZoom, isDarkMode }) {
    const { personal, summary, experience, education, skills, projects, certifications, languages, customSections } = data;
    const name = [personal.firstName, personal.lastName].filter(Boolean).join(' ') || 'Your Name';

    const webLinks = personal.websites.map(w => w.url).filter(Boolean);
    const contactItems = [personal.email, personal.phone, personal.location, personal.linkedin, personal.github, ...webLinks].filter(Boolean);
    const acc = accentColor;

    return (
        <div className="tpl-classic h-full bg-white relative" style={{ transform: `scale(${previewZoom})`, transformOrigin: 'top center', fontFamily, width: '100%', maxWidth: '595px', minHeight: '842px', boxShadow: '0 8px 40px rgba(0, 0, 0, 0.4)', fontSize: '10px', color: '#1a1a2e', transition: 'all 0.3s' }}>
            <div className="cv-header text-center py-6 px-10 text-white" style={{ background: acc }}>
                <div className="cv-name text-[22px] font-bold tracking-wide uppercase mb-1">{name}</div>
                {personal.title && <div className="cv-role text-[11px] font-medium tracking-widest opacity-90 uppercase mb-3">{personal.title}</div>}
                {contactItems.length > 0 && (
                    <div className="cv-contact-row flex flex-wrap justify-center gap-x-3 gap-y-1 text-[9px] opacity-80">
                        {contactItems.map((c, i) => <div key={i} className="cv-contact-item flex items-center gap-1">{c}</div>)}
                    </div>
                )}
            </div>
            <div className="cv-body flex h-[calc(100%-120px)]">
                <div className="cv-main flex-1 p-6 pl-8">
                    {summary && <div className="cv-summary text-[9.5px] leading-relaxed mb-5" style={{ color: textColor, opacity: 0.9 }}>{summary}</div>}
                    {experience.filter(e => e.role || e.company).length > 0 && (
                        <div className="cv-section mb-5">
                            <div className="cv-section-title font-bold uppercase tracking-widest text-[10px] border-b-2 pb-1 mb-2.5" style={{ borderBottomColor: acc, color: textColor }}>Work Experience</div>
                            {experience.filter(e => e.role || e.company).map((e, i) => (
                                <div key={i} className="cv-entry mb-3.5">
                                    <div className="cv-entry-title font-semibold text-[11px]" style={{ color: textColor }}>{e.role || 'Role'}</div>
                                    <div className="cv-entry-sub text-[9.5px] mt-0.5 mb-1.5" style={{ color: textColor, opacity: 0.8 }}>{[e.company, [e.start, e.current ? 'Present' : e.end].filter(Boolean).join(' – ')].filter(Boolean).join(' · ')}</div>
                                    {e.desc && <div className="cv-entry-desc text-[9px] leading-relaxed" style={{ color: textColor, opacity: 0.9 }} dangerouslySetInnerHTML={{ __html: e.desc.replace(/\n/g, '<br>') }} />}
                                </div>
                            ))}
                        </div>
                    )}
                    {projects.filter(p => p.name).length > 0 && (
                        <div className="cv-section mb-5">
                            <div className="cv-section-title font-bold uppercase tracking-widest text-[10px] border-b-2 pb-1 mb-2.5" style={{ borderBottomColor: acc, color: textColor }}>Projects</div>
                            {projects.filter(p => p.name).map((p, i) => (
                                <div key={i} className="cv-entry mb-3.5">
                                    <div className="cv-entry-title font-semibold text-[11px]" style={{ color: textColor }}>
                                        {p.name}
                                        {p.tech && <span className="font-normal" style={{ opacity: 0.8 }}> · {p.tech}</span>}
                                    </div>
                                    {p.url && <div className="cv-entry-sub text-[9.5px] mt-0.5 mb-1.5" style={{ color: textColor, opacity: 0.8 }}>{p.url}</div>}
                                    {p.desc && <div className="cv-entry-desc text-[9px] leading-relaxed" style={{ color: textColor, opacity: 0.9 }}>{p.desc}</div>}
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Render any Custom Sections to the Main Body */}
                    {(customSections || []).filter(cs => cs.items && cs.items.length > 0).map((cs) => (
                        <div key={cs.id} className="cv-section mb-5">
                            <div className="cv-section-title font-bold uppercase tracking-widest text-[10px] border-b-2 pb-1 mb-2.5" style={{ borderBottomColor: acc, color: textColor }}>{cs.title}</div>
                            {cs.items.map((item, i) => (
                                <div key={item.id} className="cv-entry mb-3.5">
                                    <div className="cv-entry-title font-semibold text-[11px]" style={{ color: textColor }}>{item.title}</div>
                                    <div className="cv-entry-sub text-[9.5px] mt-0.5 mb-1.5" style={{ color: textColor, opacity: 0.8 }}>{[item.subtitle, item.date].filter(Boolean).join(' · ')}</div>
                                    {item.location && <div className="cv-entry-sub text-[9.5px] mb-1.5" style={{ color: textColor, opacity: 0.8 }}>{item.location}</div>}
                                    {item.desc && <div className="cv-entry-desc text-[9px] leading-relaxed" style={{ color: textColor, opacity: 0.9 }} dangerouslySetInnerHTML={{ __html: item.desc.replace(/\n/g, '<br>') }} />}
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
                <div className="cv-sidebar w-[165px] p-6 pr-4 border-l" style={{ backgroundColor: isDarkMode ? 'var(--surface2)' : '#f1f5f9', borderColor: acc }}>
                    {education.filter(e => e.school).length > 0 && (
                        <div className="cv-section mb-5">
                            <div className="cv-section-title font-bold uppercase tracking-widest text-[10px] border-b-2 pb-1 mb-2.5" style={{ color: acc, borderBottomColor: acc }}>Education</div>
                            {education.filter(e => e.school).map((e, i) => (
                                <div key={i} className="cv-entry mb-3.5">
                                    <div className="cv-entry-title font-semibold text-[11px]" style={{ color: textColor }}>{e.school}</div>
                                    <div className="cv-entry-sub text-[9.5px]" style={{ color: textColor, opacity: 0.8 }}>{[e.degree, e.field].filter(Boolean).join(', ')}</div>
                                    {(e.start || e.end) && <div className="cv-entry-sub text-[9.5px]" style={{ color: textColor, opacity: 0.8 }}>{[e.start, e.end].filter(Boolean).join(' – ')}</div>}
                                    {e.gpa && <div className="cv-entry-sub text-[9.5px]" style={{ color: textColor, opacity: 0.8 }}>GPA: {e.gpa}</div>}
                                </div>
                            ))}
                        </div>
                    )}
                    {skills.length > 0 && (
                        <div className="cv-section mb-5">
                            <div className="cv-section-title font-bold uppercase tracking-widest text-[10px] border-b-2 pb-1 mb-2.5" style={{ color: acc, borderBottomColor: acc }}>Skills</div>
                            <div className="flex flex-wrap gap-1">
                                {skills.map((s, i) => <span key={i} className="cv-tag px-2 py-0.5 rounded-full text-[8.5px]" style={{ background: isDarkMode ? 'var(--surface2)' : '#e2e8f0', color: textColor }}>{s}</span>)}
                            </div>
                        </div>
                    )}
                    {certifications.filter(c => c.name).length > 0 && (
                        <div className="cv-section mb-5">
                            <div className="cv-section-title font-bold uppercase tracking-widest text-[10px] border-b-2 pb-1 mb-2.5" style={{ color: acc, borderBottomColor: acc }}>Certifications</div>
                            {certifications.filter(c => c.name).map((c, i) => (
                                <div key={i} className="cv-entry mb-3.5">
                                    <div className="cv-entry-title text-[9px] font-semibold" style={{ color: textColor }}>{c.name}</div>
                                    <div className="cv-entry-sub text-[9.5px]" style={{ color: textColor, opacity: 0.8 }}>{[c.issuer, c.date].filter(Boolean).join(' · ')}</div>
                                </div>
                            ))}
                        </div>
                    )}
                    {languages && languages.length > 0 && (
                        <div className="cv-section mb-5">
                            <div className="cv-section-title font-bold uppercase tracking-widest text-[10px] border-b-2 pb-1 mb-2.5" style={{ color: acc, borderBottomColor: acc }}>Languages</div>
                            <div className="flex flex-col gap-1">
                                {languages.map((l, i) => <div key={i} className="text-[9px]" style={{ color: textColor }}>{l}</div>)}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
