import React, { useState } from 'react';
import { 
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, PieChart, Pie
} from 'recharts'; // Wait, I need to check if recharts is installed. If not, I'll use simple CSS bars first.

const Dashboard = () => {
    // Load from localStorage if present
    const savedScore = localStorage.getItem('lastAtsScore');
    const savedDetails = localStorage.getItem('lastAtsDetails') ? JSON.parse(localStorage.getItem('lastAtsDetails')) : null;

    // Mock analytics data
    const stats = {
        views: 245,
        atsScore: savedScore || 88,
        recruiterFeedback: savedScore > 80 ? "Highly Positive" : "Positive",
        profileCompletion: 92
    };

    const performanceData = [
        { day: 'Mon', views: 24 },
        { day: 'Tue', views: 42 },
        { day: 'Wed', views: 18 },
        { day: 'Thu', views: 56 },
        { day: 'Fri', views: 38 },
        { day: 'Sat', views: 12 },
        { day: 'Sun', views: 55 },
    ];

    const atsBreakdown = savedDetails ? [
        { name: 'ATS Match', score: savedDetails.score, color: '#6c8ef7' },
        { name: 'Formatting', score: 95, color: '#a78bfa' },
        { name: 'Keywords', score: 85, color: '#34d399' },
        { name: 'Contact Info', score: 100, color: '#fbbf24' },
    ] : [
        { name: 'Formatting', score: 95, color: '#6c8ef7' },
        { name: 'Keywords', score: 78, color: '#a78bfa' },
        { name: 'Conciseness', score: 85, color: '#34d399' },
        { name: 'Contact Info', score: 100, color: '#fbbf24' },
    ];

    return (
        <div className="dashboard-container" style={{ padding: '40px', background: 'var(--bg)', minHeight: '100vh', color: 'var(--text)' }}>
            <div className="dashboard-header" style={{ marginBottom: '32px' }}>
                <h1 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '8px' }}>Resume Analytics</h1>
                <p style={{ color: 'var(--text2)', fontSize: '0.95rem' }}>Track how your resume is performing across job platforms.</p>
            </div>

            {/* Quick Stats Grid */}
            <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '32px' }}>
                <div className="stat-card" style={{ background: 'var(--surface)', padding: '24px', borderRadius: '16px', border: '1px solid var(--border)' }}>
                    <div style={{ color: 'var(--text3)', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', marginBottom: '12px', letterSpacing: '0.05em' }}>Total Views</div>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                        <span style={{ fontSize: '2rem', fontWeight: 700 }}>{stats.views}</span>
                        <span style={{ color: 'var(--accent3)', fontSize: '0.85rem', fontWeight: 600 }}>+12% ↑</span>
                    </div>
                </div>
                <div className="stat-card" style={{ background: 'var(--surface)', padding: '24px', borderRadius: '16px', border: '1px solid var(--border)' }}>
                    <div style={{ color: 'var(--text3)', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', marginBottom: '12px', letterSpacing: '0.05em' }}>Avg. ATS Score</div>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                        <span style={{ fontSize: '2rem', fontWeight: 700 }}>{stats.atsScore}</span>
                        <span style={{ color: 'var(--accent)', fontSize: '0.85rem', fontWeight: 600 }}>Top 5%</span>
                    </div>
                </div>
                <div className="stat-card" style={{ background: 'var(--surface)', padding: '24px', borderRadius: '16px', border: '1px solid var(--border)' }}>
                    <div style={{ color: 'var(--text3)', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', marginBottom: '12px', letterSpacing: '0.05em' }}>Recruiter Feedback</div>
                    <div style={{ color: 'var(--accent2)', fontSize: '1.2rem', fontWeight: 600, marginTop: '12px' }}>{stats.recruiterFeedback}</div>
                </div>
                <div className="stat-card" style={{ background: 'var(--surface)', padding: '24px', borderRadius: '16px', border: '1px solid var(--border)' }}>
                    <div style={{ color: 'var(--text3)', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', marginBottom: '12px', letterSpacing: '0.05em' }}>Profile Strength</div>
                    <div className="strength-bar" style={{ height: '8px', background: 'var(--surface3)', borderRadius: '4px', marginTop: '16px', overflow: 'hidden' }}>
                        <div style={{ width: `${stats.profileCompletion}%`, height: '100%', background: 'linear-gradient(90deg, var(--accent), var(--accent2))' }}></div>
                    </div>
                    <div style={{ textAlign: 'right', fontSize: '0.75rem', marginTop: '8px', fontWeight: 600 }}>{stats.profileCompletion}%</div>
                </div>
            </div>

            <div className="charts-grid" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
                {/* Views Chart */}
                <div className="chart-card" style={{ background: 'var(--surface)', padding: '24px', borderRadius: '16px', border: '1px solid var(--border)' }}>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '24px' }}>Weekly Visibility</h3>
                    <div style={{ height: '300px', width: '100%', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', padding: '0 20px' }}>
                        {performanceData.map((d, i) => (
                            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', flex: 1 }}>
                                <div style={{ 
                                    width: '32px', 
                                    height: `${(d.views / 60) * 200}px`, 
                                    background: 'var(--accent)', 
                                    borderRadius: '6px 6px 0 0',
                                    transition: 'height 0.5s ease'
                                }}></div>
                                <span style={{ fontSize: '0.75rem', color: 'var(--text3)' }}>{d.day}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ATS Breakdown */}
                <div className="chart-card" style={{ background: 'var(--surface)', padding: '24px', borderRadius: '16px', border: '1px solid var(--border)' }}>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '24px' }}>ATS Breakdown</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        {atsBreakdown.map((item, i) => (
                            <div key={i}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '8px' }}>
                                    <span>{item.name}</span>
                                    <span style={{ fontWeight: 600 }}>{item.score}%</span>
                                </div>
                                <div style={{ height: '6px', background: 'var(--surface3)', borderRadius: '3px', overflow: 'hidden' }}>
                                    <div style={{ width: `${item.score}%`, height: '100%', background: item.color }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div style={{ marginTop: '32px', padding: '16px', background: 'var(--surface2)', borderRadius: '12px', border: '1px dashed var(--border2)' }}>
                        <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--accent3)', marginBottom: '4px' }}>✨ Tip</div>
                        <p style={{ fontSize: '0.78rem', color: 'var(--text2)', lineHeight: 1.5 }}>Add more technical keywords from the job description to boost your score above 90%.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
