import React, { useEffect } from 'react';
import { Container, Row, Col, Card, Spinner, Alert } from 'react-bootstrap';
import { useCase } from '../../context/CaseContext';
import { FaClipboardList, FaCheckCircle, FaClock, FaExclamationTriangle } from 'react-icons/fa';

const CaseDashboard = () => {
  const { fetchCases, cases, stats, loading, error, fetchStats } = useCase();

  useEffect(() => {
    console.log('📊 Dashboard mounted, fetching data...');
    fetchCases({});
    fetchStats();
  }, []);

  const StatCard = ({ title, count, icon, variant }) => (
    <Card className="mb-3 shadow-sm">
      <Card.Body>
        <Row className="align-items-center">
          <Col xs={8}>
            <h6 className="text-muted">{title}</h6>
            <h2 className="mb-0">{count || 0}</h2>
          </Col>
          <Col xs={4} className="text-end">
            <div style={{ fontSize: '2.5rem', color: variant }}>
              {icon}
            </div>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );

  if (loading) {
    return (
      <Container className="text-center mt-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-2">Loading dashboard...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="mt-4">
        <Alert variant="danger">
          <Alert.Heading>Error Loading Dashboard</Alert.Heading>
          <p>{error}</p>
        </Alert>
      </Container>
    );
  }

  return (
    <Container fluid>
      <h2 className="mb-4">Dashboard</h2>
      
      <Row>
        <Col md={3}>
          <StatCard
            title="Total Cases"
            count={stats?.total || 0}
            icon={<FaClipboardList />}
            variant="#007bff"
          />
        </Col>
        <Col md={3}>
          <StatCard
            title="Open Cases"
            count={stats?.open || 0}
            icon={<FaExclamationTriangle />}
            variant="#ffc107"
          />
        </Col>
        <Col md={3}>
          <StatCard
            title="In Progress"
            count={stats?.inProgress || 0}
            icon={<FaClock />}
            variant="#17a2b8"
          />
        </Col>
        <Col md={3}>
          <StatCard
            title="Closed"
            count={stats?.closed || 0}
            icon={<FaCheckCircle />}
            variant="#28a745"
          />
        </Col>
      </Row>

      <Row className="mt-3">
        <Col md={12}>
          <Card className="shadow-sm">
            <Card.Header>
              <h5 className="mb-0">Recent Cases</h5>
            </Card.Header>
            <Card.Body>
              {cases.length === 0 ? (
                <p className="text-muted text-center py-3">No cases found</p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Category</th>
                        <th>Priority</th>
                        <th>Status</th>
                        <th>Created</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cases.slice(0, 5).map((caseItem) => (
                        <tr key={caseItem._id}>
                          <td>{caseItem._id?.slice(-6) || 'N/A'}</td>
                          <td>{caseItem.title || 'N/A'}</td>
                          <td>{caseItem.category || 'N/A'}</td>
                          <td>
                            <span className={`badge bg-${caseItem.priority === 'critical' ? 'danger' : 
                              caseItem.priority === 'high' ? 'warning' : 
                              caseItem.priority === 'medium' ? 'info' : 'success'}`}>
                              {caseItem.priority || 'N/A'}
                            </span>
                          </td>
                          <td>
                            <span className={`badge bg-${caseItem.status === 'closed' ? 'success' : 
                              caseItem.status === 'new' ? 'secondary' : 
                              caseItem.status === 'in-progress' ? 'primary' : 
                              caseItem.status === 'open' ? 'warning' :
                              'info'}`}>
                              {caseItem.status || 'N/A'}
                            </span>
                          </td>
                          <td>{caseItem.createdAt ? new Date(caseItem.createdAt).toLocaleDateString() : 'N/A'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default CaseDashboard;