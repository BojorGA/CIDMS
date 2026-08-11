import React from 'react';
import { Card, ListGroup, Badge } from 'react-bootstrap';
import { FaUserCircle, FaClock, FaFileAlt, FaEdit, FaUserCheck, FaCheckCircle } from 'react-icons/fa';

const RecentActivity = ({ activities }) => {
  const getIcon = (type) => {
    switch(type) {
      case 'case': return <FaFileAlt className="activity-icon" />;
      case 'update': return <FaEdit className="activity-icon" />;
      case 'assign': return <FaUserCheck className="activity-icon" />;
      case 'close': return <FaCheckCircle className="activity-icon" />;
      default: return <FaFileAlt className="activity-icon" />;
    }
  };

  return (
    <Card className="dashboard-card">
      <Card.Header className="dashboard-card-header">
        <div>
          <h5 className="mb-0">Recent Activity</h5>
          <small className="text-muted">Latest updates from your team</small>
        </div>
        <Badge bg="primary" className="p-2">Live</Badge>
      </Card.Header>
      <Card.Body className="p-0">
        <ListGroup variant="flush" className="activity-list">
          {activities.map((activity) => (
            <ListGroup.Item key={activity.id} className="activity-item">
              <div className="activity-avatar">
                <FaUserCircle size={32} className="text-secondary" />
              </div>
              <div className="activity-content">
                <div className="activity-text">
                  <strong>{activity.user}</strong> {activity.action}
                </div>
                <div className="activity-time">
                  <FaClock className="me-1" size={12} />
                  {activity.time}
                </div>
              </div>
              <div className="activity-type">
                {getIcon(activity.type)}
              </div>
            </ListGroup.Item>
          ))}
        </ListGroup>
        <div className="activity-footer">
          <a href="#" className="text-primary text-decoration-none">
            View all activity →
          </a>
        </div>
      </Card.Body>
    </Card>
  );
};

export default RecentActivity;