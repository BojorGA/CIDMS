import React from 'react';
import { Card } from 'react-bootstrap';
import { FaArrowUp, FaArrowDown } from 'react-icons/fa';

const StatCard = ({ title, value, icon: Icon, color, trend, trendUp }) => {
  return (
    <Card className="stat-card">
      <Card.Body>
        <div className="stat-card-content">
          <div className="stat-card-left">
            <div className="stat-card-title">{title}</div>
            <div className="stat-card-value">{value}</div>
            <div className="stat-card-trend">
              <span className={`trend-badge ${trendUp ? 'trend-up' : 'trend-down'}`}>
                {trendUp ? <FaArrowUp size={10} /> : <FaArrowDown size={10} />}
                {trend}%
              </span>
              <span className="trend-label">vs last month</span>
            </div>
          </div>
          <div className="stat-card-icon" style={{ background: color }}>
            <Icon />
          </div>
        </div>
      </Card.Body>
    </Card>
  );
};

export default StatCard;