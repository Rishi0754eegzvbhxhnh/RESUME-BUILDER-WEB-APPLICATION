import React from 'react';

export default function ModernTemplate({ data, accentColor, textColor, fontFamily, previewZoom }) {
    const { personal, summary, experience, education, skills, projects, certifications, languages, customSections } = data;
    const name = [personal.firstName, personal.lastName].filter(Boolean).join(' ') || 'Your Name';

    const webLinks = personal.websites.map(w => w.url).filter(Boolean);
    const contactItems = [personal.email, personal.phone, personal.location, personal.linkedin, personal.github, ...webLinks].filter(Boolean);

    // Modern template features a side panel header to the left instead of top
    return (
        <div className="tpl-modern h-full bg-white relative flex" style={{ transform: `scale(${previewZoom})`, transformOrigin: 'top center', fontFamily, width: '100%', maxWidth: '595px', minHeight: '842px', boxShadow: '0 8px 40px rgba(0, 0, 0, 0.4)', fontSize: '10px', color: '#1a1a2e', transition: 'all 0.3s' }}>
            {/* Sidebar */}
            <div className="cv-sidebar w-[200px] text-white p-6" style={{ backgroundColor: accentColor }}>
                <div className="cv-name text-[20px] font-bold tracking-wide uppercase mb-1 leading-tight">{name}</div>
                {personal.title && <div className="cv-role text-[10px] font-medium tracking-widest opacity-90 uppercase mb-8">{personal.title}</div>}

                <div className="cv-section mb-6">
                    <div className="cv-section-title text-[10px] font-bold uppercase tracking-widest border-b border-white/30 pb-1 mb-3">Contact</div>
                    <div className="flex flex-col gap-2 text-[9px] opacity-90">
                        {contactItems.map((c, i) => <div key={i} className="break-all">{c}</div>)}
                    </div>
                </div>

                {skills.length > 0 && (
                    <div className="cv-section mb-6">
                        <div className="cv-section-title text-[10px] font-bold uppercase tracking-widest border-b border-white/30 pb-1 mb-3">Skills</div>
                        <div className="flex flex-col gap-1 text-[9px] opacity-90">
                            {skills.map((s, i) => <div key={i}>• {s}</div>)}
                        </div>
                    </div>
                )}

                {education.filter(e => e.school).length > 0 && (
                    <div className="cv-section mb-6">
                        <div className="cv-section-title text-[10px] font-bold uppercase tracking-widest border-b border-white/30 pb-1 mb-3">Education</div>
                        {education.filter(e => e.school).map((e, i) => (
                            <div key={i} className="mb-3 text-[9px]">
                                <div className="font-bold opacity-100">{e.school}</div>
                                <div className="opacity-90">{[e.degree, e.field].filter(Boolean).join(', ')}</div>
                                {(e.start || e.end) && <div className="opacity-80 mt-1">{[e.start, e.end].filter(Boolean).join(' – ')}</div>}
                            </div>
                        ))}
                    </div>
                )}

                {languages && languages.length > 0 && (
                    <div className="cv-section mb-6">
                        <div className="cv-section-title text-[10px] font-bold uppercase tracking-widest border-b border-white/30 pb-1 mb-3">Languages</div>
                        <div className="flex flex-col gap-1 text-[9px] opacity-90">
                            {languages.map((l, i) => <div key={i}>{l}</div>)}
                        </div>
                    </div>
                )}
            </div>

            {/* Main Content */}
            <div className="cv-main flex-1 p-8 bg-[#fdfdfd]">
                {summary && (
                    <div className="cv-section mb-6">
                        <div className="cv-section-title text-[11px] font-bold uppercase tracking-widest mb-2" style={{ color: accentColor }}>Profile</div>
                        <div className="text-[9.5px] leading-relaxed" style={{ color: textColor }}>{summary}</div>
                    </div>
                )}

                {experience.filter(e => e.role || e.company).length > 0 && (
                    <div className="cv-section mb-6">
                        <div className="cv-section-title text-[11px] font-bold uppercase tracking-widest mb-4 border-b pb-1" style={{ color: accentColor, borderBottomColor: accentColor }}>Experience</div>
                        {experience.filter(e => e.role || e.company).map((e, i) => (
                            <div key={i} className="cv-entry mb-5 relative pl-4 border-l-2" style={{ borderColor: accentColor }}>
                                <div className="absolute w-2 h-2 rounded-full -left-[5px] top-1" style={{ backgroundColor: accentColor }}></div>
                                <div className="font-bold text-[11px]" style={{ color: textColor }}>{e.role || 'Role'}</div>
                                <div className="text-[9.5px] mb-2 font-medium" style={{ color: accentColor }}>{[e.company, [e.start, e.current ? 'Present' : e.end].filter(Boolean).join(' – ')].filter(Boolean).join(' | ')}</div>
                                {e.desc && <div className="text-[9.5px] leading-relaxed" style={{ color: textColor }} dangerouslySetInnerHTML={{ __html: e.desc.replace(/\n/g, '<br>') }} />}
                            </div>
                        ))}
                    </div>
                )}

                {projects.filter(p => p.name).length > 0 && (
                    <div className="cv-section mb-6">
                        <div className="cv-section-title text-[11px] font-bold uppercase tracking-widest mb-4 border-b pb-1" style={{ color: accentColor, borderBottomColor: accentColor }}>Projects</div>
                        {projects.filter(p => p.name).map((p, i) => (
                            <div key={i} className="cv-entry mb-4">
                                <div className="font-bold text-[11px] mb-1" style={{ color: textColor }}>
                                    {p.name}
                                    {p.tech && <span className="font-normal text-[9px]" style={{ color: accentColor }}> • {p.tech}</span>}
                                </div>
                                {p.url && <div className="text-[9px] mb-1 opacity-80" style={{ color: textColor }}>{p.url}</div>}
                                {p.desc && <div className="text-[9.5px] leading-relaxed" style={{ color: textColor }}>{p.desc}</div>}
                            </div>
                        ))}
                    </div>
                )}

                {(customSections || []).filter(cs => cs.items && cs.items.length > 0).map((cs) => (
                    <div key={cs.id} className="cv-section mb-6">
                        <div className="cv-section-title text-[11px] font-bold uppercase tracking-widest mb-4 border-b pb-1" style={{ color: accentColor, borderBottomColor: accentColor }}>{cs.title}</div>
                        {cs.items.map((item, i) => (
                            <div key={item.id} className="cv-entry mb-4">
                                <div className="font-bold text-[11px]" style={{ color: textColor }}>{item.title}</div>
                                <div className="text-[9.5px] mb-1 font-medium" style={{ color: accentColor }}>{[item.subtitle, item.date].filter(Boolean).join(' | ')}</div>
                                {item.location && <div className="text-[9.5px] mb-1 opacity-80" style={{ color: textColor }}>{item.location}</div>}
                                {item.desc && <div className="text-[9.5px] leading-relaxed" style={{ color: textColor }} dangerouslySetInnerHTML={{ __html: item.desc.replace(/\n/g, '<br>') }} />}
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
}
