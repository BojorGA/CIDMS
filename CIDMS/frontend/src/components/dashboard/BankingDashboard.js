import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Button, Badge, ProgressBar, Alert } from 'react-bootstrap';
import {
  FaWallet,
  FaMoneyBillWave,
  FaCreditCard,
  FaCoins,
  FaArrowUp,
  FaArrowDown,
  FaChartLine,
  FaUserTie,
  FaBuilding,
  FaHandHoldingUsd,
  FaShieldAlt,
  FaStar,
  FaBell,
  FaClock,
  FaCheckCircle,
  FaExclamationTriangle,
  FaChartPie,
  FaFileInvoice,
  FaExchangeAlt,
  FaPercent,
  FaTrophy,
  FaRocket,
  FaArrowRight
} from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';

const BankingDashboard = () => {
  const { user } = useAuth();
  const [timeframe, setTimeframe] = useState('weekly');

  // Banking-specific stats
  const statsCards = [
    {
      title: 'Total Balance',
      value: '$2,847,562.00',
      icon: FaWallet,
      color: 'gradient-royal',
      trend: 12.5,
      trendUp: true,
      subtext: 'Across all accounts'
    },
    {
      title: 'Active Accounts',
      value: '1,284',
      icon: FaBuilding,
      color: 'gradient-primary',
      trend: 8.2,
      trendUp: true,
      subtext: '+47 this month'
    },
    {
      title: 'Total Loans',
      value: '$9.2M',
      icon: FaHandHoldingUsd,
      color: 'gradient-success',
      trend: 5.3,
      trendUp: false,
      subtext: 'Active loans'
    },
    {
      title: 'Risk Score',
      value: 'Low Risk',
      icon: FaShieldAlt,
      color: 'gradient-gold',
      trend: 2.1,
      trendUp: true,
      subtext: 'Portfolio rating'
    },
  ];

  // Recent transactions
  const recentTransactions = [
    { id: 1, client: 'John Anderson', type: 'Deposit', amount: '+$5,000', status: 'completed', time: '2 min ago', account: 'Savings' },
    { id: 2, client: 'Sarah Williams', type: 'Withdrawal', amount: '-$2,500', status: 'pending', time: '15 min ago', account: 'Checking' },
    { id: 3, client: 'Michael Chen', type: 'Transfer', amount: '+$12,000', status: 'completed', time: '1 hour ago', account: 'Investment' },
    { id: 4, client: 'Emily Davis', type: 'Loan Payment', amount: '-$850', status: 'completed', time: '2 hours ago', account: 'Loan' },
  ];

  // Portfolio allocation data
  const portfolioData = [
    { name: 'Loans', value: 45, color: '#0052CC' },
    { name: 'Investments', value: 30, color: '#00B8D4' },
    { name: 'Savings', value: 20, color: '#00C853' },
    { name: 'Others', value: 5, color: '#FFD600' },
  ];

  // Quick actions for banking
  const quickActions = [
    { icon: FaMoneyBillWave, label: 'New Account', color: '#0052CC', path: '/accounts/new' },
    { icon: FaHandHoldingUsd, label: 'Loan Request', color: '#00C853', path: '/loans/new' },
    { icon: FaExchangeAlt, label: 'Transfer', color: '#FFD600', path: '/transfers' },
    { icon: FaFileInvoice, label: 'Statements', color: '#FF6B6B', path: '/statements' },
    { icon: FaPercent, label: 'Interest Rates', color: '#9C27B0', path: '/rates' },
    { icon: FaChartPie, label: 'Portfolio', color: '#00B8D4', path: '/portfolio' },
  ];

  return (
    <div className="banking-dashboard">
      {/* Welcome Banner */}
      <Row className="mb-4">
        <Col>
          <Card className="welcome-banner bg-primary text-white">
            <Card.Body>
              <Row className="align-items-center">
                <Col>
                  <h3 className="mb-2">
                    Welcome back, {user?.fullName || 'Banker'}! 🏦
                  </h3>
                  <p className="mb-0 opacity-75">
                    Here's your banking portfolio overview and key metrics
                  </p>
                </Col>
                <Col md="auto">
                  <div className="text-end">
                    <div className="small opacity-75">Today's Date</div>
                    <div className="fw-bold">
                      {new Date().toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </div>
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Timeframe Selector */}
      <div className="d-flex justify-content-end mb-4">
        <Button 
          variant={timeframe === 'daily' ? 'primary' : 'outline-primary'} 
          size="sm" 
          className="me-2"
          onClick={() => setTimeframe('daily')}
        >
          Daily
        </Button>
        <Button 
          variant={timeframe === 'weekly' ? 'primary' : 'outline-primary'} 
          size="sm" 
          className="me-2"
          onClick={() => setTimeframe('weekly')}
        >
          Weekly
        </Button>
        <Button 
          variant={timeframe === 'monthly' ? 'primary' : 'outline-primary'} 
          size="sm" 
          className="me-2"
          onClick={() => setTimeframe('monthly')}
        >
          Monthly
        </Button>
        <Button 
          variant={timeframe === 'yearly' ? 'primary' : 'outline-primary'} 
          size="sm"
          onClick={() => setTimeframe('yearly')}
        >
          Yearly
        </Button>
      </div>

      {/* Stats Cards */}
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
                    <div className="stat-trend mt-2">
                      <span className={`trend-badge ${stat.trendUp ? 'trend-up' : 'trend-down'}`}>
                        {stat.trendUp ? <FaArrowUp size={10} /> : <FaArrowDown size={10} />}
                        {stat.trend}%
                      </span>
                      <span className="trend-label">vs last month</span>
                    </div>
                  </div>
                  <div className={`stat-icon-wrapper ${stat.color}`}>
                    <stat.icon className="stat-icon" />
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Charts Row */}
      <Row className="g-4 mb-4">
        <Col lg={8}>
          <Card className="banking-card">
            <Card.Header className="banking-card-header">
              <div>
                <h5 className="mb-0 text-primary">Portfolio Performance</h5>
                <small className="text-muted">Asset allocation and growth</small>
              </div>
              <div>
                <Badge bg="success" className="p-2 me-2">
                  <FaRocket className="me-1" /> +12.5% Growth
                </Badge>
                <Badge bg="info" className="p-2">
                  <FaTrophy className="me-1" /> Top Performer
                </Badge>
              </div>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={6}>
                  {/* Portfolio Allocation - Visual */}
                  {portfolioData.map((item, index) => (
                    <div key={index} className="portfolio-item mb-3">
                      <div className="d-flex justify-content-between">
                        <span className="fw-bold">{item.name}</span>
                        <span>{item.value}%</span>
                      </div>
                      <ProgressBar 
                        now={item.value} 
                        variant={item.name === 'Loans' ? 'primary' : 
                                item.name === 'Investments' ? 'info' : 
                                item.name === 'Savings' ? 'success' : 'warning'}
                        className="portfolio-progress"
                        style={{ height: '8px' }}
                      />
                    </div>
                  ))}
                </Col>
                <Col md={6}>
                  <div className="banking-highlights">
                    <div className="highlight-item">
                      <div className="highlight-icon bg-success">
                        <FaCheckCircle />
                      </div>
                      <div>
                        <div className="highlight-label">Total Return</div>
                        <div className="highlight-value text-success">+18.5%</div>
                      </div>
                    </div>
                    <div className="highlight-item">
                      <div className="highlight-icon bg-warning">
                        <FaClock />
                      </div>
                      <div>
                        <div className="highlight-label">Avg Duration</div>
                        <div className="highlight-value text-warning">3.2 Years</div>
                      </div>
                    </div>
                    <div className="highlight-item">
                      <div className="highlight-icon bg-info">
                        <FaStar />
                      </div>
                      <div>
                        <div className="highlight-label">Risk Level</div>
                        <div className="highlight-value text-info">Moderate</div>
                      </div>
                    </div>
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          <Card className="banking-card">
            <Card.Header className="banking-card-header">
              <div>
                <h5 className="mb-0 text-success">Quick Stats</h5>
                <small className="text-muted">Key banking metrics</small>
              </div>
            </Card.Header>
            <Card.Body>
              <div className="quick-stats">
                <div className="quick-stat-item">
                  <div className="quick-stat-icon bg-primary">
                    <FaUserTie />
                  </div>
                  <div>
                    <div className="quick-stat-label">Active Clients</div>
                    <div className="quick-stat-value">3,847</div>
                    <Badge bg="success" className="mt-1">+12%</Badge>
                  </div>
                </div>
                <div className="quick-stat-item">
                  <div className="quick-stat-icon bg-success">
                    <FaCoins />
                  </div>
                  <div>
                    <div className="quick-stat-label">Total Deposits</div>
                    <div className="quick-stat-value">$14.2M</div>
                    <Badge bg="success" className="mt-1">+8.5%</Badge>
                  </div>
                </div>
                <div className="quick-stat-item">
                  <div className="quick-stat-icon bg-warning">
                    <FaExclamationTriangle />
                  </div>
                  <div>
                    <div className="quick-stat-label">Pending Reviews</div>
                    <div className="quick-stat-value">23</div>
                    <Badge bg="danger" className="mt-1">4 urgent</Badge>
                  </div>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Transactions and Actions */}
      <Row className="g-4">
        <Col lg={7}>
          <Card className="banking-card">
            <Card.Header className="banking-card-header">
              <div>
                <h5 className="mb-0 text-primary">Recent Transactions</h5>
                <small className="text-muted">Latest banking activities</small>
              </div>
              <Button variant="outline-primary" size="sm">
                View All <FaArrowRight className="ms-1" />
              </Button>
            </Card.Header>
            <Card.Body className="p-0">
              {recentTransactions.map((txn) => (
                <div key={txn.id} className="transaction-item">
                  <div className="transaction-icon">
                    <Badge bg={txn.type === 'Deposit' ? 'success' : 
                              txn.type === 'Withdrawal' ? 'danger' : 
                              txn.type === 'Transfer' ? 'primary' : 'warning'}>
                      {txn.type}
                    </Badge>
                  </div>
                  <div className="transaction-details">
                    <div className="transaction-client">{txn.client}</div>
                    <div className="transaction-account">{txn.account}</div>
                    <div className="transaction-time">{txn.time}</div>
                  </div>
                  <div className="transaction-amount">
                    <span className={txn.amount.startsWith('+') ? 'text-success' : 'text-danger'}>
                      {txn.amount}
                    </span>
                    <Badge bg={txn.status === 'completed' ? 'success' : 'warning'} className="ms-2">
                      {txn.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </Card.Body>
          </Card>
        </Col>

        <Col lg={5}>
          <Card className="banking-card">
            <Card.Header className="banking-card-header">
              <div>
                <h5 className="mb-0 text-warning">Quick Actions</h5>
                <small className="text-muted">Frequent banking tasks</small>
              </div>
              <Badge bg="warning" className="p-2">
                <FaBell className="me-1" /> 3 Tasks
              </Badge>
            </Card.Header>
            <Card.Body>
              <Row className="g-3">
                {quickActions.map((action, index) => (
                  <Col key={index} xs={6}>
                    <Button 
                      variant="outline-secondary" 
                      className="quick-action-btn"
                      style={{ borderColor: action.color }}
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
        </Col>
      </Row>
    </div>
  );
};

export default BankingDashboard;