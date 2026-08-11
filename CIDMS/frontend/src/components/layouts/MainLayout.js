import React, { useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import Footer from './Footer';
import { useSidebar } from '../../context/SidebarContext';
import '../style/layout.css';

const MainLayout = ({ children }) => {
  const { collapsed, isMobile } = useSidebar();

  useEffect(() => {
    // Add animation class on mount
    document.body.classList.add('layout-mounted');
    return () => {
      document.body.classList.remove('layout-mounted');
    };
  }, []);

  return (
    <div className="admin-wrapper">
      <Navbar />
      <div className="admin-content">
        <Sidebar />
        <Container 
          fluid 
          className={`main-content ${collapsed ? 'expanded' : ''} ${isMobile ? 'mobile' : ''}`}
        >
          <Row>
            <Col>
              <div className="page-content fade-in">
                {children}
              </div>
            </Col>
          </Row>
        </Container>
      </div>
      <Footer />
    </div>
  );
};

export default MainLayout;