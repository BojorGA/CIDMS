import React, { useState } from 'react';
import { Nav, Badge } from 'react-bootstrap';
import { 
  FaHome, 
  FaWallet, 
  FaHandHoldingUsd, 
  FaMoneyBillWave,
  FaUsers,
  FaChartBar,
  FaCog,
  FaQuestionCircle,
  FaCreditCard,
  FaCoins,
  FaExchangeAlt,
  FaFileInvoice,
  FaShieldAlt,
  FaBell,
  FaChevronDown,
  FaChevronRight,
  FaUserTie,
  FaBuilding,
  FaChartPie,
  FaPercent,
  FaPlus,
  FaCheckCircle,
  FaClock,
  FaArrowRight,
  FaFolderOpen,
  FaClipboardList,
  FaExclamationTriangle,
  FaServer,
  FaBug,
  FaTools,
  FaLifeRing,
  FaFileAlt,
  FaEdit,
  FaTrash,
  FaEye,
  FaUserCog,
  FaTicketAlt,
  FaCalendarAlt,
  FaChartLine,
  FaStar,
  FaFlag,
  FaRocket
} from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { useSidebar } from '../../context/SidebarContext';

const Sidebar = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { collapsed } = useSidebar();
  const [expandedMenus, setExpandedMenus] = useState(['banking', 'cases', 'deals', 'incidents']);

  const toggleMenu = (menu) => {
    setExpandedMenus(prev => 
      prev.includes(menu) 
        ? prev.filter(m => m !== menu)
        : [...prev, menu]
    );
  };

  const menuItems = [
    // Dashboard
    { 
      id: 'dashboard',
      path: '/dashboard', 
      icon: FaHome, 
      label: 'Dashboard',
      exact: true
    },

    // Banking Module
    {
      id: 'banking',
      icon: FaWallet,
      label: 'Banking',
      children: [
        { path: '/accounts', label: 'Accounts', icon: FaBuilding, badge: '12' },
        { path: '/accounts/new', label: 'New Account', icon: FaPlus },
        { path: '/transactions', label: 'Transactions', icon: FaExchangeAlt, badge: '3' },
        { path: '/transfers', label: 'Transfer', icon: FaMoneyBillWave },
      ]
    },

    // Loans Module
    {
      id: 'loans',
      icon: FaHandHoldingUsd,
      label: 'Loans',
      children: [
        { path: '/loans', label: 'All Loans', icon: FaCreditCard },
        { path: '/loans/new', label: 'New Loan', icon: FaPlus },
        { path: '/loans/approved', label: 'Approved', icon: FaCheckCircle, badge: '5' },
        { path: '/loans/pending', label: 'Pending Review', icon: FaClock, badge: '8' },
      ]
    },

    // Case Module
    {
      id: 'cases',
      icon: FaFolderOpen,
      label: 'Case Management',
      children: [
        { path: '/cases', label: 'All Cases', icon: FaClipboardList, badge: '24' },
        { path: '/cases/new', label: 'New Case', icon: FaPlus },
        { path: '/cases/open', label: 'Open Cases', icon: FaClock, badge: '12' },
        { path: '/cases/assigned', label: 'Assigned to Me', icon: FaUserCog, badge: '5' },
        { path: '/cases/resolved', label: 'Resolved', icon: FaCheckCircle, badge: '7' },
      ]
    },

    // Deal Module
    {
      id: 'deals',
      icon: FaRocket,
      label: 'Deal Management',
      children: [
        { path: '/deals', label: 'All Deals', icon: FaChartLine, badge: '15' },
        { path: '/deals/new', label: 'New Deal', icon: FaPlus },
        { path: '/deals/active', label: 'Active Deals', icon: FaFlag, badge: '8' },
        { path: '/deals/won', label: 'Won Deals', icon: FaStar, badge: '4' },
        { path: '/deals/lost', label: 'Lost Deals', icon: FaExclamationTriangle, badge: '3' },
      ]
    },

    // Incident Module
    {
      id: 'incidents',
      icon: FaExclamationTriangle,
      label: 'Incident Management',
      children: [
        { path: '/incidents', label: 'All Incidents', icon: FaServer, badge: '18' },
        { path: '/incidents/new', label: 'Report Incident', icon: FaBug },
        { path: '/incidents/critical', label: 'Critical', icon: FaBell, badge: '3' },
        { path: '/incidents/investigating', label: 'Investigating', icon: FaTools, badge: '6' },
        { path: '/incidents/resolved', label: 'Resolved', icon: FaCheckCircle, badge: '9' },
      ]
    },

    // Clients Module
    {
      id: 'clients',
      icon: FaUsers,
      label: 'Clients',
      children: [
        { path: '/clients', label: 'All Clients', icon: FaUserTie },
        { path: '/clients/new', label: 'Add Client', icon: FaPlus },
        { path: '/clients/leads', label: 'Leads', icon: FaTicketAlt, badge: '6' },
      ]
    },

    // Quick Links
    { 
      id: 'investments',
      path: '/investments', 
      icon: FaChartPie, 
      label: 'Investments',
      badge: 'New'
    },
    { 
      id: 'reports',
      path: '/reports', 
      icon: FaChartBar, 
      label: 'Reports',
    },
    { 
      id: 'statements',
      path: '/statements', 
      icon: FaFileInvoice, 
      label: 'Statements' 
    },
    { 
      id: 'rates',
      path: '/rates', 
      icon: FaPercent, 
      label: 'Interest Rates' 
    },
  ];

  const bottomMenuItems = [
    { path: '/settings', icon: FaCog, label: 'Settings' },
    { path: '/security', icon: FaShieldAlt, label: 'Security' },
    { path: '/support', icon: FaLifeRing, label: 'Support' },
    { path: '/help', icon: FaQuestionCircle, label: 'Help & Support' },
  ];

  const isActive = (path, exact = false) => {
    if (exact) return location.pathname === path;
    return location.pathname.startsWith(path);
  };

  const isChildActive = (children) => {
    return children?.some(child => location.pathname === child.path);
  };

  const renderMenuItem = (item) => {
    if (item.children) {
      const isExpanded = expandedMenus.includes(item.id);
      const isActiveParent = isChildActive(item.children) || isActive(item.path);

      return (
        <div key={item.id} className="sidebar-menu-group">
          <div 
            className={`sidebar-link parent ${isActiveParent ? 'active' : ''}`}
            onClick={() => !collapsed && toggleMenu(item.id)}
            style={{ cursor: collapsed ? 'default' : 'pointer' }}
          >
            <item.icon className="sidebar-icon" />
            <span className="sidebar-label">{item.label}</span>
            {!collapsed && (
              <span className="ms-auto">
                {isExpanded ? <FaChevronDown size={12} /> : <FaChevronRight size={12} />}
              </span>
            )}
            {item.badge && !collapsed && (
              <Badge bg="warning" className="sidebar-badge ms-2">{item.badge}</Badge>
            )}
          </div>
          {!collapsed && isExpanded && (
            <div className="sidebar-children">
              {item.children.map(child => (
                <Nav.Link
                  key={child.path}
                  className={`sidebar-link child ${isActive(child.path) ? 'active' : ''}`}
                  onClick={() => navigate(child.path)}
                >
                  <child.icon className="sidebar-icon child-icon" />
                  <span className="sidebar-label">{child.label}</span>
                  {child.badge && (
                    <Badge bg={child.path.includes('critical') ? 'danger' : 
                              child.path.includes('pending') ? 'warning' :
                              child.path.includes('open') ? 'info' : 'danger'} 
                           className="ms-auto sidebar-badge">
                      {child.badge}
                    </Badge>
                  )}
                </Nav.Link>
              ))}
            </div>
          )}
        </div>
      );
    }

    return (
      <Nav.Link
        key={item.path}
        className={`sidebar-link ${isActive(item.path, item.exact) ? 'active' : ''}`}
        onClick={() => navigate(item.path)}
      >
        <item.icon className="sidebar-icon" />
        <span className="sidebar-label">{item.label}</span>
        {item.badge && !collapsed && (
          <Badge bg="danger" className="ms-auto sidebar-badge">
            {item.badge}
          </Badge>
        )}
      </Nav.Link>
    );
  };

  return (
    <div className={`admin-sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-content">
        {/* User Profile */}
        <div className="sidebar-user">
          <div className="user-avatar">
            {user?.fullName?.charAt(0) || user?.username?.charAt(0) || 'U'}
          </div>
          <div className="user-info">
            <div className="user-name">{user?.fullName || user?.username || 'User'}</div>
            <div className="user-role">
              <Badge bg="warning" className="text-dark">Banker</Badge>
            </div>
          </div>
        </div>

        {/* Main Navigation */}
        <Nav className="flex-column sidebar-nav">
          {menuItems.map(renderMenuItem)}
        </Nav>

        {/* Divider */}
        <div className="sidebar-divider"></div>

        {/* Bottom Navigation */}
        <Nav className="flex-column sidebar-nav bottom-nav">
          {bottomMenuItems.map((item) => (
            <Nav.Link
              key={item.path}
              className={`sidebar-link ${isActive(item.path) ? 'active' : ''}`}
              onClick={() => navigate(item.path)}
            >
              <item.icon className="sidebar-icon" />
              <span className="sidebar-label">{item.label}</span>
            </Nav.Link>
          ))}
        </Nav>

        {/* Version Info */}
        {!collapsed && (
          <div className="sidebar-version">
            <small>Banking System v3.0.0</small>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;