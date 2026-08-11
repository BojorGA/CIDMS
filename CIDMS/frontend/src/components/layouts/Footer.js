import React from 'react';
import { Container, Row, Col, Badge } from 'react-bootstrap'; // Added Badge import
import { FaHeart, FaGithub, FaTwitter, FaLinkedin } from 'react-icons/fa';
import { useSidebar } from '../../context/SidebarContext';

const Footer = () => {
  const { collapsed } = useSidebar();

  return (
    <footer className={`admin-footer ${collapsed ? 'expanded' : ''}`}>
      <Container fluid>
        <Row className="align-items-center">
          <Col md={6} className="text-center text-md-start">
            <p className="mb-0">
              &copy; {new Date().getFullYear()} CRM System. 
              Made with <FaHeart className="footer-heart" /> by Your Company
            </p>
          </Col>
          <Col md={6} className="text-center text-md-end">
            <div className="footer-social">
              <a href="#" className="footer-social-link" aria-label="GitHub">
                <FaGithub />
              </a>
              <a href="#" className="footer-social-link" aria-label="Twitter">
                <FaTwitter />
              </a>
              <a href="#" className="footer-social-link" aria-label="LinkedIn">
                <FaLinkedin />
              </a>
              <span className="footer-version ms-3">
                <Badge bg="secondary">v2.0.0</Badge>
              </span>
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;