import React from 'react';
import { Card, Button, Row, Col } from 'react-bootstrap';
import { 
  FaPlus, 
  FaSearch, 
  FaEnvelope, 
  FaPhone, 
  FaVideo, 
  FaCalendarPlus,
  FaFileUpload,
  FaUserPlus,
  FaChartBar
} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const QuickActions = () => {
  const navigate = useNavigate();

  const actions = [
    { icon: FaPlus, label: 'New Case', color: '#3b82f6', path: '/cases/new' },
    { icon: FaUserPlus, label: 'Add Client', color: '#8b5cf6', path: '/clients/new' },
    { icon: FaCalendarPlus, label: 'Schedule', color: '#f59e0b', path: '/calendar' },
    { icon: FaFileUpload, label: 'Upload', color: '#10b981', path: '/documents' },
    { icon: FaEnvelope, label: 'Email', color: '#ef4444', path: '/messages' },
    { icon: FaChartBar, label: 'Reports', color: '#06b6d4', path: '/reports' },
  ];

  return (
    <Card className="dashboard-card">
      <Card.Header className="dashboard-card-header">
        <div>
          <h5 className="mb-0">Quick Actions</h5>
          <small className="text-muted">Common tasks at your fingertips</small>
        </div>
      </Card.Header>
      <Card.Body>
        <Row className="g-3">
          {actions.map((action, index) => (
            <Col key={index} xs={6} md={4}>
              <Button 
                variant="outline-secondary" 
                className="quick-action-btn"
                onClick={() => navigate(action.path)}
              >
                <div className="quick-action-icon" style={{ color: action.color }}>
                  <action.icon size={24} />
                </div>
                <div className="quick-action-label">{action.label}</div>
              </Button>
            </Col>
          ))}
        </Row>
      </Card.Body>
    </Card>
  );
};

export default QuickActions;