import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Button, Badge, ProgressBar } from 'react-bootstrap';
import { 
  FaUsers, 
  FaFolderOpen, 
  FaCheckCircle, 
  FaClock, 
  FaExclamationTriangle,
  FaArrowUp,
  FaArrowDown,
  FaFileAlt,
  FaUserPlus,
  FaChartLine,
  FaCalendarAlt,
  FaBell,
  FaEnvelope,
  FaPhone,
  FaVideo,
  FaStar,
  FaStarHalfAlt
} from 'react-icons/fa';
import StatCard from './StatCard';
import RecentActivity from './RecentActivity';
import QuickActions from './QuickActions';
import { useAuth } from '../../context/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();

  const statsCards = [
    { 
      title: 'Total Cases', 
      value: '247', 
      icon: FaFolderOpen, 
      color: '#3b82f6',
      trend: 12.5,
      trendUp: true
    },
    { 
      title: 'Open Cases', 
      value: '45', 
      icon: FaClock, 
      color: '#f59e0b',
      trend: 8.2,
      trendUp: false
    },
    { 
      title: 'Closed Cases', 
      value: '60', 
      icon: FaCheckCircle, 
      color: '#10b981',
      trend: 23.8,
      trendUp: true
    },
    { 
      title: 'Total Clients', 
      value: '89', 
      icon: FaUsers, 
      color: '#8b5cf6',
      trend: 5.3,
      trendUp: true
    },
  ];

  const recentActivities = [
    { id: 1, user: 'John Doe', action: 'created a new case', time: '2 min ago', type: 'case' },
    { id: 2, user: 'Jane Smith', action: 'updated case #1234', time: '15 min ago', type: 'update' },
    { id: 3, user: 'Mike Johnson', action: 'assigned case #5678', time: '1 hour ago', type: 'assign' },
    { id: 4, user: 'Sarah Wilson', action: 'closed case #9012', time: '2 hours ago', type: 'close' },
  ];

  return (
    <div className="dashboard-wrapper">
      {/* Welcome Section */}
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">
            Welcome back, {user?.fullName || 'User'}! 👋
          </h1>
          <p className="dashboard-subtitle">
            Here's what's happening with your cases today
          </p>
        </div>
        <div className="dashboard-actions">
          <Button variant="outline-primary" className="me-2">
            <FaCalendarAlt className="me-2" />
            This Week
          </Button>
         
        </div>
      </div>

      {/* Stats Cards */}
      <Row className="g-4 mb-4">
        {statsCards.map((stat, index) => (
          <Col key={index} lg={3} md={6}>
            <StatCard {...stat} />
          </Col>
        ))}
      </Row>

      {/* Quick Stats Row */}
      <Row className="g-4 mb-4">
        <Col lg={6}>
          <Card className="dashboard-card">
            <Card.Header className="dashboard-card-header">
              <div>
                <h5 className="mb-0">Quick Stats</h5>
                <small className="text-muted">Case summary</small>
              </div>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={6} className="mb-3">
                  <div className="quick-stat-item">
                    <div className="quick-stat-label">Open Cases</div>
                    <div className="quick-stat-value text-warning">45</div>
                    <ProgressBar now={45} variant="warning" className="mt-2" />
                  </div>
                </Col>
                <Col md={6} className="mb-3">
                  <div className="quick-stat-item">
                    <div className="quick-stat-label">In Progress</div>
                    <div className="quick-stat-value text-primary">30</div>
                    <ProgressBar now={30} variant="primary" className="mt-2" />
                  </div>
                </Col>
                <Col md={6} className="mb-3">
                  <div className="quick-stat-item">
                    <div className="quick-stat-label">Closed</div>
                    <div className="quick-stat-value text-success">60</div>
                    <ProgressBar now={60} variant="success" className="mt-2" />
                  </div>
                </Col>
                <Col md={6} className="mb-3">
                  <div className="quick-stat-item">
                    <div className="quick-stat-label">Pending</div>
                    <div className="quick-stat-value text-danger">25</div>
                    <ProgressBar now={25} variant="danger" className="mt-2" />
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={6}>
          <Card className="dashboard-card">
            <Card.Header className="dashboard-card-header">
              <div>
                <h5 className="mb-0">Today's Overview</h5>
                <small className="text-muted">Daily activity</small>
              </div>
            </Card.Header>
            <Card.Body>
              <div className="today-stats">
                <div className="today-stat">
                  <span className="today-stat-label">New Cases</span>
                  <span className="today-stat-value">12</span>
                </div>
                <div className="today-stat">
                  <span className="today-stat-label">Closed Cases</span>
                  <span className="today-stat-value">8</span>
                </div>
                <div className="today-stat">
                  <span className="today-stat-label">Appointments</span>
                  <span className="today-stat-value">5</span>
                </div>
                <div className="today-stat">
                  <span className="today-stat-label">Messages</span>
                  <span className="today-stat-value">23</span>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Bottom Row */}
      <Row className="g-4">
        <Col lg={6}>
          <RecentActivity activities={recentActivities} />
        </Col>
        <Col lg={6}>
          <QuickActions />
        </Col>
      </Row>

      {/* Performance Section */}
      <Row className="g-4 mt-2">
        <Col lg={12}>
          <Card className="dashboard-card">
            <Card.Header className="dashboard-card-header">
              <div>
                <h5 className="mb-0">Team Performance</h5>
                <small className="text-muted">Key metrics overview</small>
              </div>
              <Badge bg="success" className="p-2">
                <FaStar className="me-1" />
                Excellent
              </Badge>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={4} lg={2.4} className="mb-3">
                  <div className="performance-item">
                    <div className="performance-label">Response Time</div>
                    <div className="performance-value">85%</div>
                    <ProgressBar now={85} variant="success" className="performance-bar" />
                  </div>
                </Col>
                <Col md={4} lg={2.4} className="mb-3">
                  <div className="performance-item">
                    <div className="performance-label">Resolution Rate</div>
                    <div className="performance-value">78%</div>
                    <ProgressBar now={78} variant="success" className="performance-bar" />
                  </div>
                </Col>
                <Col md={4} lg={2.4} className="mb-3">
                  <div className="performance-item">
                    <div className="performance-label">Customer Sat.</div>
                    <div className="performance-value">92%</div>
                    <ProgressBar now={92} variant="success" className="performance-bar" />
                  </div>
                </Col>
                <Col md={4} lg={2.4} className="mb-3">
                  <div className="performance-item">
                    <div className="performance-label">Efficiency</div>
                    <div className="performance-value">70%</div>
                    <ProgressBar now={70} variant="warning" className="performance-bar" />
                  </div>
                </Col>
                <Col md={4} lg={2.4} className="mb-3">
                  <div className="performance-item">
                    <div className="performance-label">Quality</div>
                    <div className="performance-value">88%</div>
                    <ProgressBar now={88} variant="success" className="performance-bar" />
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;