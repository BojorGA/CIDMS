import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Button, Badge, ProgressBar } from 'react-bootstrap';
import { 
  FaDollarSign, 
  FaChartLine, 
  FaCheckCircle, 
  FaTimesCircle,
  FaArrowUp,
  FaArrowDown,
  FaClock,
  FaUsers,
  FaHandshake,
  FaPercent,
  FaFileAlt,
  FaStar,
  FaRocket
} from 'react-icons/fa';
import { useDeals } from '../../context/DealContext';
import { useNavigate } from 'react-router-dom';

const DealDashboard = () => {
  const navigate = useNavigate();
  const { deals = [], getDealStats, loading } = useDeals();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const data = await getDealStats();
      setStats(data);
    } catch (error) {
      console.error('Failed to load stats:', error);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount || 0);
  };

  const stageColors = {
    'lead': 'secondary',
    'qualification': 'info',
    'proposal': 'warning',
    'negotiation': 'primary',
    'closed-won': 'success',
    'closed-lost': 'danger'
  };

  const statsCards = [
    { 
      title: 'Pipeline Value', 
      value: stats?.totalPipelineValue ? formatCurrency(stats.totalPipelineValue) : '$0', 
      icon: FaDollarSign, 
      color: '#0052CC',
      subtext: 'Total active deals'
    },
    { 
      title: 'Total Deals', 
      value: stats?.total || 0, 
      icon: FaChartLine, 
      color: '#10b981',
      subtext: 'All stages'
    },
    { 
      title: 'Won Deals', 
      value: stats?.byStage?.find(s => s._id === 'closed-won')?.count || 0, 
      icon: FaCheckCircle, 
      color: '#00C853',
      subtext: 'Successfully closed'
    },
    { 
      title: 'Won Value', 
      value: stats?.wonValue ? formatCurrency(stats.wonValue) : '$0', 
      icon: FaStar, 
      color: '#FFD700',
      subtext: 'Total won revenue'
    },
  ];

  return (
    <div className="deal-dashboard">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="mb-1">Deal Pipeline</h2>
          <p className="text-muted">Sales pipeline overview and performance</p>
        </div>
        <Button variant="success" onClick={() => navigate('/deals/new')}>
          <FaFileAlt className="me-2" />
          New Deal
        </Button>
      </div>

      <Row className="g-4 mb-4">
        {statsCards.map((stat, index) => (
          <Col key={index} lg={3} md={6}>
            <Card className="banking-stat-card">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-start">
                  <div>
                    <div className="stat-label">{stat.title}</div>
                    <div className="stat-value">{stat.value}</div>
                    <div className="stat-subtext">{stat.subtext}</div>
                  </div>
                  <div className="stat-icon-wrapper" style={{ background: stat.color }}>
                    <stat.icon />
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Row className="g-4">
        <Col lg={8}>
          <Card className="dashboard-card">
            <Card.Header className="dashboard-card-header">
              <div>
                <h5 className="mb-0">Deal Pipeline</h5>
                <small className="text-muted">Distribution by stage</small>
              </div>
            </Card.Header>
            <Card.Body>
              {stats?.byStage?.map((stage, index) => (
                <div key={index} className="pipeline-item mb-3">
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <span className="fw-bold">
                      {stage._id?.replace('-', ' ').toUpperCase()}
                    </span>
                    <div>
                      <Badge bg={stageColors[stage._id] || 'secondary'} className="me-2">
                        {stage.count} deals
                      </Badge>
                      <span className="text-success fw-bold">
                        {formatCurrency(stage.totalValue || 0)}
                      </span>
                    </div>
                  </div>
                  <ProgressBar 
                    now={(stage.count / (stats?.total || 1)) * 100} 
                    variant={stageColors[stage._id] || 'secondary'}
                    className="pipeline-progress"
                    style={{ height: '8px' }}
                  />
                </div>
              ))}
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          <Card className="dashboard-card">
            <Card.Header className="dashboard-card-header">
              <div>
                <h5 className="mb-0">Quick Actions</h5>
                <small className="text-muted">Pipeline management</small>
              </div>
            </Card.Header>
            <Card.Body>
              <Button 
                variant="outline-primary" 
                className="w-100 mb-2 text-start"
                onClick={() => navigate('/deals')}
              >
                <FaChartLine className="me-2" />
                View All Deals
              </Button>
              <Button 
                variant="outline-success" 
                className="w-100 mb-2 text-start"
                onClick={() => navigate('/deals/new')}
              >
                <FaFileAlt className="me-2" />
                Create New Deal
              </Button>
              <Button 
                variant="outline-warning" 
                className="w-100 mb-2 text-start"
                onClick={() => navigate('/deals')}
              >
                <FaUsers className="me-2" />
                View Pipeline
              </Button>
              <Button 
                variant="outline-info" 
                className="w-100 text-start"
                onClick={() => navigate('/reports')}
              >
                <FaRocket className="me-2" />
                Generate Report
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default DealDashboard;