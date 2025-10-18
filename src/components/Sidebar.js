import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    Home,
    Users,
    Calendar,
    DollarSign,
    FileText,
    BarChart3,
    Settings,
    ChevronDown,
    ChevronRight
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ collapsed }) => {
    const [expandedMenus, setExpandedMenus] = useState({});
    const location = useLocation();

    const toggleSubmenu = (menuKey) => {
        if (collapsed) return;
        setExpandedMenus(prev => ({
            ...prev,
            [menuKey]: !prev[menuKey]
        }));
    };

    const isActive = (path) => {
        return location.pathname === path || location.pathname.startsWith(path + '/');
    };

    const menuItems = [
        {
            key: 'dashboard',
            icon: Home,
            label: 'Dashboard',
            path: '/'
        },
        {
            key: 'users',
            icon: Users,
            label: 'Users',
            badge: '12',
            path: '/users',
            submenu: [
                { label: 'All Users', href: '/users' },
                { label: 'Customers', href: '/users/customers' },
                { label: 'Practitioners', href: '/users/practitioners' },
                { label: 'Wellness Centers', href: '/users/centers' }
            ]
        },
        {
            key: 'bookings',
            icon: Calendar,
            label: 'Bookings',
            badge: '5',
            path: '/bookings',
            submenu: [
                { label: 'All Bookings', href: '/bookings' },
                { label: 'Pending Approvals', href: '/bookings/pending' },
                { label: 'Cancellations & Disputes', href: '/bookings/disputes' }
            ]
        },
        {
            key: 'finances',
            icon: DollarSign,
            label: 'Finances',
            path: '/finances',
            submenu: [
                { label: 'Transactions', href: '/finances/transactions' },
                { label: 'Payouts', href: '/finances/payouts' },
                { label: 'Commission Settings', href: '/finances/commissions' },
                { label: 'Reports', href: '/finances/reports' }
            ]
        },
        {
            key: 'content',
            icon: FileText,
            label: 'Content',
            badge: '3',
            path: '/content',
            submenu: [
                { label: 'Therapies', href: '/content/therapies' },
                { label: 'Articles & Media', href: '/content/articles' },
                { label: 'Success Stories', href: '/content/stories' }
            ]
        },
        {
            key: 'analytics',
            icon: BarChart3,
            label: 'Analytics',
            path: '/analytics',
            submenu: [
                { label: 'Platform Metrics', href: '/analytics/metrics' },
                { label: 'User Behavior', href: '/analytics/behavior' },
                { label: 'Financial Reports', href: '/analytics/financial' }
            ]
        },
        {
            key: 'settings',
            icon: Settings,
            label: 'Settings',
            path: '/settings',
            submenu: [
                { label: 'Platform Configuration', href: '/settings/platform' },
                { label: 'Payment Integration', href: '/settings/payments' },
                { label: 'Email Templates', href: '/settings/emails' },
                { label: 'Admin Accounts', href: '/settings/admins' }
            ]
        }
    ];

    return (
        <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
            <nav className="sidebar-nav">
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    const hasSubmenu = item.submenu && item.submenu.length > 0;
                    const isExpanded = expandedMenus[item.key];
                    const itemActive = isActive(item.path);

                    return (
                        <div key={item.key} className="nav-item-container">
                            {hasSubmenu ? (
                                <div
                                    className={`nav-item ${itemActive ? 'active' : ''} has-submenu`}
                                    onClick={() => toggleSubmenu(item.key)}
                                >
                                    <div className="nav-item-content">
                                        <Icon size={20} className="nav-icon" />
                                        {!collapsed && (
                                            <>
                                                <span className="nav-label">{item.label}</span>
                                                {item.badge && (
                                                    <span className="nav-badge">{item.badge}</span>
                                                )}
                                                <span className="submenu-arrow">
                                                    {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                                                </span>
                                            </>
                                        )}
                                    </div>
                                </div>
                            ) : (
                                <Link
                                    to={item.path}
                                    className={`nav-item ${itemActive ? 'active' : ''}`}
                                >
                                    <div className="nav-item-content">
                                        <Icon size={20} className="nav-icon" />
                                        {!collapsed && (
                                            <>
                                                <span className="nav-label">{item.label}</span>
                                                {item.badge && (
                                                    <span className="nav-badge">{item.badge}</span>
                                                )}
                                            </>
                                        )}
                                    </div>
                                </Link>
                            )}

                            {hasSubmenu && !collapsed && isExpanded && (
                                <div className="submenu">
                                    {item.submenu.map((subItem, index) => (
                                        <Link key={index} to={subItem.href} className="submenu-item">
                                            {subItem.label}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    );
                })}
            </nav>
        </aside>
    );
};

export default Sidebar;