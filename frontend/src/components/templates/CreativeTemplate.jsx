import React from 'react';

export default function CreativeTemplate({ data, accentColor, accentColor2, textColor, fontFamily, previewZoom }) {
    const { personal, summary, experience, education, skills, projects, certifications, languages, customSections } = data;
    const name = [personal.firstName, personal.lastName].filter(Boolean).join(' ') || 'Your Name';
    const webLinks = personal.websites.map(w => w.url).filter(Boolean);
    const contactItems = [personal.email, personal.phone, personal.location, personal.linkedin, personal.github, ...webLinks].filter(Boolean);

    const SideSection = ({ title, children }) => (
        <div className="mb-5">
            <div style={{ fontSize: '8.5px', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#fff', opacity: 0.6, marginBottom: '8px' }}>{title}</div>
            {children}
        </div>
    );

    const MainSection = ({ title, children }) => (
        <div className="mb-5">
            <div className="flex items-center gap-2 mb-2.5">
                <div style={{ fontSize: '9.5px', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: accentColor }}>{title}</div>
                <div style={{ flex: 1, height: '1px', background: accentColor, opacity: 0.25 }} />
            </div>
            {children}
        </div>
    );

    return (
        <div style={{ transform: `scale(${previewZoom})`, transformOrigin: 'top center', fontFamily, width: '100%', maxWidth: '595px', minHeight: '842px', background: '#fff', boxShadow: '0 8px 40px rgba(0,0,0,0.4)', fontSize: '10px', color: textColor, display: 'flex' }}>
            {/* Right sidebar with gradient */}
            <div style={{ width: '185px', flexShrink: 0, background: `linear-gradient(160deg, ${accentColor} 0%, ${accentColor2 || accentColor} 100%)`, padding: '36px 20px', color: '#fff', display: 'flex', flexDirection: 'column' }}>
                {/* Avatar placeholder circle */}
                <div style={{ width: '72px', height: '72px', borderRadius: '50%', background: 'rgba(255,255,255,0.15)', border: '3px solid rgba(255,255,255,0.4)', marginBottom: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', fontWeight: 700, color: '#fff' }}>
                    {(personal.firstName?.[0] || '') + (personal.lastName?.[0] || '')}
                </div>

                <div style={{ fontSize: '18px', fontWeight: 800, lineHeight: 1.15, marginBottom: '4px' }}>{name}</div>
                {personal.title && <div style={{ fontSize: '9px', opacity: 0.8, marginBottom: '20px', fontWeight: 500 }}>{personal.title}</div>}

                <SideSection title="Contact">
                    <div className="flex flex-col gap-1.5">
                        {contactItems.map((c, i) => <div key={i} style={{ fontSize: '8.5px', opacity: 0.85, wordBreak: 'break-all' }}>{c}</div>)}
                    </div>
                </SideSection>

                {skills.length > 0 && (
                    <SideSection title="Skills">
                        <div className="flex flex-col gap-1">
                            {skills.map((s, i) => (
                                <div key={i} style={{ fontSize: '8.5px' }}>
                                    <div className="flex justify-between mb-0.5" style={{ opacity: 0.9 }}>
                                        <span>{s}</span>
                                    </div>
                                    <div style={{ height: '3px', background: 'rgba(255,255,255,0.2)', borderRadius: '2px' }}>
                                        <div style={{ height: '100%', width: `${70 + (i % 3) * 10}%`, background: 'rgba(255,255,255,0.7)', borderRadius: '2px' }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </SideSection>
                )}

                {languages?.length > 0 && (
                    <SideSection title="Languages">
                        {languages.map((l, i) => <div key={i} style={{ fontSize: '8.5px', opacity: 0.85, marginBottom: '3px' }}>{l}</div>)}
                    </SideSection>
                )}

                {certifications?.filter(c => c.name).length > 0 && (
                    <SideSection title="Certifications">
                        {certifications.filter(c => c.name).map((c, i) => (
                            <div key={i} style={{ marginBottom: '6px' }}>
                                <div style={{ fontSize: '8.5px', fontWeight: 600 }}>{c.name}</div>
                                <div style={{ fontSize: '8px', opacity: 0.7 }}>{[c.issuer, c.date].filter(Boolean).join(' · ')}</div>
                            </div>
                        ))}
                    </SideSection>
                )}
            </div>

            {/* Main content */}
            <div style={{ flex: 1, padding: '36px 28px 28px' }}>
                {summary && (
                    <MainSection title="About Me">
                        <div style={{ fontSize: '9.5px', lineHeight: 1.75, opacity: 0.85 }}>{summary}</div>
                    </MainSection>
                )}

                {experience.filter(e => e.role || e.company).length > 0 && (
                    <MainSection title="Experience">
                        {experience.filter(e => e.role || e.company).map((e, i) => (
                            <div key={i} className="mb-4 relative pl-3" style={{ borderLeft: `2px solid ${accentColor}`, opacity: 1 }}>
                                <div style={{ fontWeight: 700, fontSize: '10.5px' }}>{e.role}</div>
                                <div style={{ fontSize: '9px', color: accentColor, fontWeight: 600, marginBottom: '2px' }}>
                                    {e.company}{(e.start || e.end) && <span style={{ fontWeight: 400, opacity: 0.7 }}> · {[e.start, e.current ? 'Present' : e.end].filter(Boolean).join(' – ')}</span>}
                                </div>
                                {e.desc && <div style={{ fontSize: '9px', lineHeight: 1.65, opacity: 0.85 }} dangerouslySetInnerHTML={{ __html: e.desc.replace(/\n/g, '<br>') }} />}
                            </div>
                        ))}
                    </MainSection>
                )}

                {education.filter(e => e.school).length > 0 && (
                    <MainSection title="Education">
                        {education.filter(e => e.school).map((e, i) => (
                            <div key={i} className="mb-3">
                                <div className="flex justify-between">
                                    <span style={{ fontWeight: 700, fontSize: '10.5px' }}>{e.school}</span>
                                    <span style={{ fontSize: '8.5px', opacity: 0.6 }}>{[e.start, e.end].filter(Boolean).join(' – ')}</span>
                                </div>
                                <div style={{ fontSize: '9px', opacity: 0.75 }}>{[e.degree, e.field].filter(Boolean).join(', ')}{e.gpa ? ` · GPA ${e.gpa}` : ''}</div>
                            </div>
                        ))}
                    </MainSection>
                )}

                {projects.filter(p => p.name).length > 0 && (
                    <MainSection title="Projects">
                        {projects.filter(p => p.name).map((p, i) => (
                            <div key={i} className="mb-3">
                                <div style={{ fontWeight: 700, fontSize: '10.5px' }}>{p.name}{p.tech && <span style={{ fontWeight: 400, fontSize: '9px', color: accentColor }}> · {p.tech}</span>}</div>
                                {p.url && <div style={{ fontSize: '8.5px', opacity: 0.6 }}>{p.url}</div>}
                                {p.desc && <div style={{ fontSize: '9px', lineHeight: 1.6, marginTop: '2px', opacity: 0.85 }}>{p.desc}</div>}
                            </div>
                        ))}
                    </MainSection>
                )}

                {(customSections || []).filter(cs => cs.items?.length > 0).map(cs => (
                    <MainSection key={cs.id} title={cs.title}>
                        {cs.items.map((item, i) => (
                            <div key={item.id} className="mb-3">
                                <div className="flex justify-between">
                                    <span style={{ fontWeight: 700, fontSize: '10.5px' }}>{item.title}</span>
                                    <span style={{ fontSize: '8.5px', opacity: 0.6 }}>{item.date}</span>
                                </div>
                                {item.subtitle && <div style={{ fontSize: '9px', opacity: 0.7 }}>{item.subtitle}</div>}
                                {item.desc && <div style={{ fontSize: '9px', lineHeight: 1.6, marginTop: '2px', opacity: 0.85 }} dangerouslySetInnerHTML={{ __html: item.desc.replace(/\n/g, '<br>') }} />}
                            </div>
                        ))}
                    </MainSection>
                ))}
            </div>
        </div>
    );
}
