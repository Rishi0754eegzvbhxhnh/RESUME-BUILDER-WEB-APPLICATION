import React from 'react';

export default function MinimalTemplate({ data, accentColor, textColor, fontFamily, previewZoom }) {
    const { personal, summary, experience, education, skills, projects, certifications, languages, customSections } = data;
    const name = [personal.firstName, personal.lastName].filter(Boolean).join(' ') || 'Your Name';
    const webLinks = personal.websites.map(w => w.url).filter(Boolean);
    const contactItems = [personal.email, personal.phone, personal.location, personal.linkedin, personal.github, ...webLinks].filter(Boolean);

    const Section = ({ title }) => (
        <div className="text-[9px] font-bold uppercase tracking-[0.2em] mb-2 mt-5" style={{ color: accentColor }}>
            {title}
            <div className="mt-1 h-px" style={{ background: accentColor, opacity: 0.3 }} />
        </div>
    );

    return (
        <div style={{ transform: `scale(${previewZoom})`, transformOrigin: 'top center', fontFamily, width: '100%', maxWidth: '595px', minHeight: '842px', background: '#fff', boxShadow: '0 8px 40px rgba(0,0,0,0.4)', fontSize: '10px', color: textColor, padding: '48px 52px' }}>
            {/* Header */}
            <div className="mb-1">
                <div style={{ fontSize: '26px', fontWeight: 700, letterSpacing: '-0.5px', color: textColor }}>{name}</div>
                {personal.title && <div style={{ fontSize: '11px', color: accentColor, marginTop: '2px', fontWeight: 500 }}>{personal.title}</div>}
            </div>
            {contactItems.length > 0 && (
                <div className="flex flex-wrap gap-x-3 gap-y-0.5 mt-2" style={{ fontSize: '8.5px', color: textColor, opacity: 0.65 }}>
                    {contactItems.map((c, i) => <span key={i}>{c}</span>)}
                </div>
            )}

            {summary && (
                <>
                    <Section title="Profile" />
                    <div style={{ fontSize: '9.5px', lineHeight: 1.7, color: textColor, opacity: 0.85 }}>{summary}</div>
                </>
            )}

            {experience.filter(e => e.role || e.company).length > 0 && (
                <>
                    <Section title="Experience" />
                    {experience.filter(e => e.role || e.company).map((e, i) => (
                        <div key={i} className="mb-3.5">
                            <div className="flex justify-between items-baseline">
                                <span style={{ fontWeight: 600, fontSize: '10.5px' }}>{e.role}</span>
                                <span style={{ fontSize: '8.5px', opacity: 0.6 }}>{[e.start, e.current ? 'Present' : e.end].filter(Boolean).join(' – ')}</span>
                            </div>
                            <div style={{ fontSize: '9px', opacity: 0.7, marginBottom: '4px' }}>{e.company}</div>
                            {e.desc && <div style={{ fontSize: '9px', lineHeight: 1.6, opacity: 0.85 }} dangerouslySetInnerHTML={{ __html: e.desc.replace(/\n/g, '<br>') }} />}
                        </div>
                    ))}
                </>
            )}

            {education.filter(e => e.school).length > 0 && (
                <>
                    <Section title="Education" />
                    {education.filter(e => e.school).map((e, i) => (
                        <div key={i} className="mb-2.5">
                            <div className="flex justify-between items-baseline">
                                <span style={{ fontWeight: 600, fontSize: '10.5px' }}>{e.school}</span>
                                <span style={{ fontSize: '8.5px', opacity: 0.6 }}>{[e.start, e.end].filter(Boolean).join(' – ')}</span>
                            </div>
                            <div style={{ fontSize: '9px', opacity: 0.7 }}>{[e.degree, e.field].filter(Boolean).join(', ')}{e.gpa ? ` · GPA ${e.gpa}` : ''}</div>
                        </div>
                    ))}
                </>
            )}

            {projects.filter(p => p.name).length > 0 && (
                <>
                    <Section title="Projects" />
                    {projects.filter(p => p.name).map((p, i) => (
                        <div key={i} className="mb-2.5">
                            <div style={{ fontWeight: 600, fontSize: '10.5px' }}>{p.name}{p.tech && <span style={{ fontWeight: 400, fontSize: '9px', opacity: 0.7 }}> · {p.tech}</span>}</div>
                            {p.url && <div style={{ fontSize: '8.5px', opacity: 0.6 }}>{p.url}</div>}
                            {p.desc && <div style={{ fontSize: '9px', lineHeight: 1.6, opacity: 0.85 }}>{p.desc}</div>}
                        </div>
                    ))}
                </>
            )}

            {skills.length > 0 && (
                <>
                    <Section title="Skills" />
                    <div style={{ fontSize: '9.5px', lineHeight: 1.8, opacity: 0.85 }}>{skills.join(' · ')}</div>
                </>
            )}

            {certifications?.filter(c => c.name).length > 0 && (
                <>
                    <Section title="Certifications" />
                    {certifications.filter(c => c.name).map((c, i) => (
                        <div key={i} style={{ fontSize: '9.5px', marginBottom: '4px' }}>
                            <span style={{ fontWeight: 600 }}>{c.name}</span>
                            {(c.issuer || c.date) && <span style={{ opacity: 0.7 }}> · {[c.issuer, c.date].filter(Boolean).join(', ')}</span>}
                        </div>
                    ))}
                </>
            )}

            {languages?.length > 0 && (
                <>
                    <Section title="Languages" />
                    <div style={{ fontSize: '9.5px', opacity: 0.85 }}>{languages.join(' · ')}</div>
                </>
            )}

            {(customSections || []).filter(cs => cs.items?.length > 0).map(cs => (
                <React.Fragment key={cs.id}>
                    <Section title={cs.title} />
                    {cs.items.map((item, i) => (
                        <div key={item.id} className="mb-2.5">
                            <div className="flex justify-between items-baseline">
                                <span style={{ fontWeight: 600, fontSize: '10.5px' }}>{item.title}</span>
                                <span style={{ fontSize: '8.5px', opacity: 0.6 }}>{item.date}</span>
                            </div>
                            {item.subtitle && <div style={{ fontSize: '9px', opacity: 0.7 }}>{item.subtitle}</div>}
                            {item.desc && <div style={{ fontSize: '9px', lineHeight: 1.6, opacity: 0.85 }} dangerouslySetInnerHTML={{ __html: item.desc.replace(/\n/g, '<br>') }} />}
                        </div>
                    ))}
                </React.Fragment>
            ))}
        </div>
    );
}
