import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';

const MainLayout = () => {
    return (
        <div className="layout-root" style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
            <nav style={{ height: '56px', background: 'var(--surface)', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', padding: '0 24px', justifyContent: 'space-between', zIndex: 101 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
                    <div className="logo" style={{ fontSize: '1.4rem' }}>Resume<span>AI</span></div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                        <NavLink 
                            to="/" 
                            style={({ isActive }) => ({ 
                                padding: '8px 16px', 
                                borderRadius: '8px', 
                                color: isActive ? 'var(--accent)' : 'var(--text2)',
                                textDecoration: 'none',
                                fontWeight: isActive ? 600 : 500,
                                fontSize: '0.875rem',
                                background: isActive ? 'rgba(108, 142, 247, 0.1)' : 'transparent',
                                transition: 'all 0.2s'
                            })}
                        >
                           🏗 Editor
                        </NavLink>
                        <NavLink 
                            to="/dashboard" 
                            style={({ isActive }) => ({ 
                                padding: '8px 16px', 
                                borderRadius: '8px', 
                                color: isActive ? 'var(--accent2)' : 'var(--text2)',
                                textDecoration: 'none',
                                fontWeight: isActive ? 600 : 500,
                                fontSize: '0.875rem',
                                background: isActive ? 'rgba(167, 139, 250, 0.1)' : 'transparent',
                                transition: 'all 0.2s'
                            })}
                        >
                           📊 Dashboard
                        </NavLink>
                    </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{ height: '32px', width: '32px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent), var(--accent2))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', fontSize: '0.75rem' }}>AM</div>
                </div>
            </nav>
            <main style={{ flex: 1, overflow: 'auto' }}>
                <Outlet />
            </main>
        </div>
    );
};

export default MainLayout;
