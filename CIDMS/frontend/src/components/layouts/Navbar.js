import React, { useState, useEffect } from 'react';
import { 
  Navbar as BootstrapNavbar, 
  Nav, 
  Container, 
  Button, 
  Dropdown,
  Badge
} from 'react-bootstrap';
import { 
  FaBars, 
  FaBell, 
  FaEnvelope, 
  FaUserCircle,
  FaCog,
  FaSignOutAlt,
  FaMoon,
  FaSun,
  FaUser
} from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useSidebar } from '../../context/SidebarContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { toggleSidebar } = useSidebar();
  const [darkMode, setDarkMode] = useState(false);
  const [notificationCount, setNotificationCount] = useState(3);

  useEffect(() => {
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
      document.body.classList.add('dark-mode');
    }
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('theme', newMode ? 'dark' : 'light');
  };

  return (
    <BootstrapNavbar bg="white" expand="lg" fixed="top" className="admin-navbar shadow-sm">
      <Container fluid>
        <div className="d-flex align-items-center">
          <Button 
            variant="link" 
            className="sidebar-toggle p-0 me-3 text-secondary"
            onClick={toggleSidebar}
            aria-label="Toggle sidebar"
          >
            <FaBars size={22} />
          </Button>
          <BootstrapNavbar.Brand href="/dashboard" className="fw-bold text-primary">
            <span className="brand-icon">⚡</span>
            CID System
          </BootstrapNavbar.Brand>
        </div>
        
        <BootstrapNavbar.Toggle aria-controls="navbar-nav" />
        <BootstrapNavbar.Collapse id="navbar-nav">
          <Nav className="ms-auto align-items-center gap-2">
            {/* Search Bar */}
            <div className="search-wrapper d-none d-md-block">
              <input 
                type="text" 
                className="search-input" 
                placeholder="Search cases, clients..." 
              />
            </div>

            {/* Dark Mode Toggle */}
            <Button 
              variant="link" 
              className="nav-icon-btn"
              onClick={toggleDarkMode}
              title="Toggle dark mode"
            >
              {darkMode ? <FaSun size={18} /> : <FaMoon size={18} />}
            </Button>

            {/* Notifications */}
            <Dropdown align="end" className="notification-dropdown">
              <Dropdown.Toggle variant="link" className="nav-icon-btn position-relative">
                <FaBell size={20} />
                {notificationCount > 0 && (
                  <Badge bg="danger" className="notification-badge">
                    {notificationCount}
                  </Badge>
                )}
              </Dropdown.Toggle>
              <Dropdown.Menu className="dropdown-menu-lg">
                <div className="dropdown-header">
                  <h6 className="mb-0">Notifications</h6>
                  <Button 
                    variant="link" 
                    size="sm" 
                    className="p-0"
                    onClick={() => setNotificationCount(0)}
                  >
                    Mark all read
                  </Button>
                </div>
                <Dropdown.Item>
                  <div className="notification-item">
                    <div className="notification-icon bg-primary">
                      <FaEnvelope />
                    </div>
                    <div>
                      <div className="notification-title">New case assigned to you</div>
                      <small className="text-muted">5 min ago</small>
                    </div>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item>
                  <div className="notification-item">
                    <div className="notification-icon bg-success">
                      <FaBell />
                    </div>
                    <div>
                      <div className="notification-title">Case #1234 updated</div>
                      <small className="text-muted">1 hour ago</small>
                    </div>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item>
                  <div className="notification-item">
                    <div className="notification-icon bg-warning">
                      <FaUser />
                    </div>
                    <div>
                      <div className="notification-title">New client registered</div>
                      <small className="text-muted">2 hours ago</small>
                    </div>
                  </div>
                </Dropdown.Item>
                <Dropdown.Divider />
                <Dropdown.Item className="text-center text-primary">
                  View all notifications
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>

            {/* User Dropdown */}
            {user && (
              <Dropdown align="end">
                <Dropdown.Toggle variant="link" className="nav-user-toggle">
                  <div className="user-avatar-sm">
                    {user.fullName?.charAt(0) || user.username?.charAt(0) || 'U'}
                  </div>
                  <span className="d-none d-lg-inline ms-2">
                    {user.fullName || user.username}
                  </span>
                </Dropdown.Toggle>
                <Dropdown.Menu className="dropdown-menu-lg">
                  <div className="dropdown-user-header">
                    <div className="user-avatar-md">
                      {user.fullName?.charAt(0) || user.username?.charAt(0) || 'U'}
                    </div>
                    <div>
                      <div className="fw-bold">{user.fullName || user.username}</div>
                      <small className="text-muted">{user.email}</small>
                      <div>
                        <Badge bg="info" className="mt-1">{user.role || 'User'}</Badge>
                      </div>
                    </div>
                  </div>
                  <Dropdown.Divider />
                  <Dropdown.Item onClick={() => navigate('/profile')}>
                    <FaUserCircle className="me-2" /> Profile
                  </Dropdown.Item>
                  <Dropdown.Item onClick={() => navigate('/settings')}>
                    <FaCog className="me-2" /> Settings
                  </Dropdown.Item>
                  <Dropdown.Divider />
                  <Dropdown.Item onClick={handleLogout} className="text-danger">
                    <FaSignOutAlt className="me-2" /> Logout
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            )}
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
};

export default Navbar;