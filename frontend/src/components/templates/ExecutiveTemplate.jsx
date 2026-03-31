import React from 'react';

export default function ExecutiveTemplate({ data, accentColor, textColor, fontFamily, previewZoom }) {
    const { personal, summary, experience, education, skills, projects, certifications, languages, customSections } = data;
    const name = [personal.firstName, personal.lastName].filter(Boolean).join(' ') || 'Your Name';
    const webLinks = personal.websites.map(w => w.url).filter(Boolean);
    const contactItems = [personal.email, personal.phone, personal.location, personal.linkedin, personal.github, ...webLinks].filter(Boolean);

    const SectionTitle = ({ children }) => (
        <div className="flex items-center gap-3 mb-3">
            <div style={{ width: '4px', height: '16px', background: accentColor, borderRadius: '2px', flexShrink: 0 }} />
            <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: textColor }}>{children}</div>
        </div>
    );

    return (
        <div style={{ transform: `scale(${previewZoom})`, transformOrigin: 'top center', fontFamily, width: '100%', maxWidth: '595px', minHeight: '842px', background: '#fff', boxShadow: '0 8px 40px rgba(0,0,0,0.4)', fontSize: '10px', color: textColor }}>
            {/* Bold top header band */}
            <div style={{ background: textColor, padding: '32px 40px 24px', color: '#fff' }}>
                <div style={{ fontSize: '28px', fontWeight: 800, letterSpacing: '-0.5px', lineHeight: 1.1 }}>{name}</div>
                {personal.title && (
                    <div style={{ fontSize: '11px', fontWeight: 500, marginTop: '6px', color: accentColor, letterSpacing: '0.1em', textTransform: 'uppercase' }}>{personal.title}</div>
                )}
                {contactItems.length > 0 && (
                    <div className="flex flex-wrap gap-x-4 gap-y-1 mt-4" style={{ fontSize: '8.5px', opacity: 0.75 }}>
                        {contactItems.map((c, i) => (
                            <span key={i} className="flex items-center gap-1">{c}</span>
                        ))}
                    </div>
                )}
            </div>

            {/* Accent stripe */}
            <div style={{ height: '4px', background: accentColor }} />

            <div className="flex" style={{ padding: '28px 40px', gap: '32px' }}>
                {/* Main column */}
                <div style={{ flex: 1 }}>
                    {summary && (
                        <div className="mb-6">
                            <SectionTitle>Executive Summary</SectionTitle>
                            <div style={{ fontSize: '9.5px', lineHeight: 1.75, opacity: 0.85 }}>{summary}</div>
                        </div>
                    )}

                    {experience.filter(e => e.role || e.company).length > 0 && (
                        <div className="mb-6">
                            <SectionTitle>Experience</SectionTitle>
                            {experience.filter(e => e.role || e.company).map((e, i) => (
                                <div key={i} className="mb-4">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <div style={{ fontWeight: 700, fontSize: '11px' }}>{e.role}</div>
                                            <div style={{ fontSize: '9.5px', color: accentColor, fontWeight: 600, marginTop: '1px' }}>{e.company}</div>
                                        </div>
                                        <div style={{ fontSize: '8.5px', opacity: 0.6, whiteSpace: 'nowrap', marginLeft: '8px', marginTop: '2px' }}>
                                            {[e.start, e.current ? 'Present' : e.end].filter(Boolean).join(' – ')}
                                        </div>
                                    </div>
                                    {e.desc && <div style={{ fontSize: '9px', lineHeight: 1.65, marginTop: '5px', opacity: 0.85 }} dangerouslySetInnerHTML={{ __html: e.desc.replace(/\n/g, '<br>') }} />}
                                </div>
                            ))}
                        </div>
                    )}

                    {projects.filter(p => p.name).length > 0 && (
                        <div className="mb-6">
                            <SectionTitle>Projects</SectionTitle>
                            {projects.filter(p => p.name).map((p, i) => (
                                <div key={i} className="mb-3">
                                    <div style={{ fontWeight: 700, fontSize: '10.5px' }}>{p.name}{p.tech && <span style={{ fontWeight: 400, fontSize: '9px', opacity: 0.7 }}> · {p.tech}</span>}</div>
                                    {p.url && <div style={{ fontSize: '8.5px', opacity: 0.6 }}>{p.url}</div>}
                                    {p.desc && <div style={{ fontSize: '9px', lineHeight: 1.6, marginTop: '3px', opacity: 0.85 }}>{p.desc}</div>}
                                </div>
                            ))}
                        </div>
                    )}

                    {(customSections || []).filter(cs => cs.items?.length > 0).map(cs => (
                        <div key={cs.id} className="mb-6">
                            <SectionTitle>{cs.title}</SectionTitle>
                            {cs.items.map((item, i) => (
                                <div key={item.id} className="mb-3">
                                    <div className="flex justify-between">
                                        <span style={{ fontWeight: 700, fontSize: '10.5px' }}>{item.title}</span>
                                        <span style={{ fontSize: '8.5px', opacity: 0.6 }}>{item.date}</span>
                                    </div>
                                    {item.subtitle && <div style={{ fontSize: '9px', opacity: 0.7 }}>{item.subtitle}</div>}
                                    {item.desc && <div style={{ fontSize: '9px', lineHeight: 1.6, marginTop: '3px', opacity: 0.85 }} dangerouslySetInnerHTML={{ __html: item.desc.replace(/\n/g, '<br>') }} />}
                                </div>
                            ))}
                        </div>
                    ))}
                </div>

                {/* Right sidebar */}
                <div style={{ width: '155px', flexShrink: 0 }}>
                    {education.filter(e => e.school).length > 0 && (
                        <div className="mb-5">
                            <SectionTitle>Education</SectionTitle>
                            {education.filter(e => e.school).map((e, i) => (
                                <div key={i} className="mb-3">
                                    <div style={{ fontWeight: 700, fontSize: '10px' }}>{e.school}</div>
                                    <div style={{ fontSize: '9px', opacity: 0.75 }}>{[e.degree, e.field].filter(Boolean).join(', ')}</div>
                                    <div style={{ fontSize: '8.5px', opacity: 0.6 }}>{[e.start, e.end].filter(Boolean).join(' – ')}</div>
                                    {e.gpa && <div style={{ fontSize: '8.5px', opacity: 0.6 }}>GPA: {e.gpa}</div>}
                                </div>
                            ))}
                        </div>
                    )}

                    {skills.length > 0 && (
                        <div className="mb-5">
                            <SectionTitle>Skills</SectionTitle>
                            <div className="flex flex-col gap-1">
                                {skills.map((s, i) => (
                                    <div key={i} className="flex items-center gap-2">
                                        <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: accentColor, flexShrink: 0 }} />
                                        <span style={{ fontSize: '9px', opacity: 0.85 }}>{s}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {certifications?.filter(c => c.name).length > 0 && (
                        <div className="mb-5">
                            <SectionTitle>Certifications</SectionTitle>
                            {certifications.filter(c => c.name).map((c, i) => (
                                <div key={i} className="mb-2">
                                    <div style={{ fontWeight: 600, fontSize: '9.5px' }}>{c.name}</div>
                                    <div style={{ fontSize: '8.5px', opacity: 0.65 }}>{[c.issuer, c.date].filter(Boolean).join(' · ')}</div>
                                </div>
                            ))}
                        </div>
                    )}

                    {languages?.length > 0 && (
                        <div className="mb-5">
                            <SectionTitle>Languages</SectionTitle>
                            {languages.map((l, i) => (
                                <div key={i} style={{ fontSize: '9px', opacity: 0.85, marginBottom: '3px' }}>{l}</div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
