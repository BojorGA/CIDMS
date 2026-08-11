import React, { useState, useEffect } from 'react';
import { 
  Card, 
  Row, 
  Col, 
  Badge, 
  Button, 
  ListGroup,
  Alert,
  Table,
  ProgressBar
} from 'react-bootstrap';
import { 
  FaEdit, 
  FaTrash, 
  FaArrowLeft,
  FaUser,
  FaCalendar,
  FaTag,
  FaDollarSign,
  FaPercent,
  FaBuilding,
  FaPhone,
  FaEnvelope,
  FaChartLine,
  FaClock,
  FaCheckCircle,
  FaTimesCircle,
  FaFlag,
  FaHandshake,
  FaFileAlt,
  FaSearch
} from 'react-icons/fa';
import { useParams, useNavigate } from 'react-router-dom';
import { useDeals } from '../../context/DealContext';
import StatusBadge from '../common/StatusBadge';

const DealDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getDeal, deleteDeal } = useDeals();
  const [deal, setDeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadDeal();
  }, [id]);

  const loadDeal = async () => {
    setLoading(true);
    try {
      const data = await getDeal(id);
      setDeal(data);
    } catch (err) {
      setError('Failed to load deal details');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this deal?')) {
      await deleteDeal(id);
      navigate('/deals');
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

  const getStageIcon = (stage) => {
    const icons = {
      'lead': <FaFlag className="text-secondary" />,
      'qualification': <FaSearch className="text-info" />,
      'proposal': <FaFileAlt className="text-warning" />,
      'negotiation': <FaHandshake className="text-primary" />,
      'closed-won': <FaCheckCircle className="text-success" />,
      'closed-lost': <FaTimesCircle className="text-danger" />
    };
    return icons[stage] || <FaFlag />;
  };

  const getStageColor = (stage) => {
    const colors = {
      'lead': 'secondary',
      'qualification': 'info',
      'proposal': 'warning',
      'negotiation': 'primary',
      'closed-won': 'success',
      'closed-lost': 'danger'
    };
    return colors[stage] || 'secondary';
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return <Alert variant="danger">{error}</Alert>;
  }

  if (!deal) {
    return <Alert variant="warning">Deal not found</Alert>;
  }

  return (
    <div className="deal-details-wrapper">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <Button variant="outline-secondary" onClick={() => navigate('/deals')}>
          <FaArrowLeft className="me-2" />
          Back to Deals
        </Button>
        <div>
          <Button variant="warning" className="me-2" onClick={() => navigate(`/deals/${id}/edit`)}>
            <FaEdit className="me-1" /> Edit
          </Button>
          <Button variant="danger" onClick={handleDelete}>
            <FaTrash className="me-1" /> Delete
          </Button>
        </div>
      </div>

      <Row>
        <Col lg={8}>
          {/* Deal Header */}
          <Card className="mb-4">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <h3 className="mb-1">{deal.name}</h3>
                  <div className="d-flex align-items-center gap-3">
                    <Badge bg="secondary">{deal.dealNumber}</Badge>
                    <Badge bg={getStageColor(deal.stage)} className="d-flex align-items-center gap-1">
                      {getStageIcon(deal.stage)}
                      {deal.stage?.replace('-', ' ').toUpperCase()}
                    </Badge>
                    <Badge bg="info">
                      <FaPercent className="me-1" />
                      {deal.probability || 0}% Probability
                    </Badge>
                  </div>
                </div>
                <div className="text-end">
                  <div className="h3 text-success mb-0">{formatCurrency(deal.value)}</div>
                  <small className="text-muted">{deal.currency}</small>
                </div>
              </div>
            </Card.Body>
          </Card>

          {/* Description */}
          {deal.description && (
            <Card className="mb-4">
              <Card.Header>
                <h6 className="mb-0">Description</h6>
              </Card.Header>
              <Card.Body>
                <p className="mb-0">{deal.description}</p>
              </Card.Body>
            </Card>
          )}

          {/* Products */}
          {deal.products && deal.products.length > 0 && (
            <Card className="mb-4">
              <Card.Header>
                <h6 className="mb-0">Products / Services</h6>
              </Card.Header>
              <Card.Body className="p-0">
                <Table hover className="mb-0">
                  <thead className="bg-light">
                    <tr>
                      <th>Product</th>
                      <th className="text-center">Quantity</th>
                      <th className="text-end">Price</th>
                      <th className="text-end">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {deal.products.map((product, index) => (
                      <tr key={index}>
                        <td>{product.name}</td>
                        <td className="text-center">{product.quantity}</td>
                        <td className="text-end">{formatCurrency(product.price)}</td>
                        <td className="text-end fw-bold">{formatCurrency(product.total)}</td>
                      </tr>
                    ))}
                    <tr className="table-active">
                      <td colSpan="3" className="text-end fw-bold">Total Value</td>
                      <td className="text-end fw-bold text-success">{formatCurrency(deal.value)}</td>
                    </tr>
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          )}

          {/* Activities */}
          {deal.activities && deal.activities.length > 0 && (
            <Card>
              <Card.Header>
                <h6 className="mb-0">Activity Timeline</h6>
              </Card.Header>
              <Card.Body className="p-0">
                <ListGroup variant="flush">
                  {deal.activities.map((activity, index) => (
                    <ListGroup.Item key={index}>
                      <div className="d-flex justify-content-between align-items-center">
                        <div>
                          <div className="fw-bold">{activity.action}</div>
                          <div className="text-muted small">{activity.description}</div>
                        </div>
                        <div>
                          <div className="small text-muted">
                            {activity.performedBy?.fullName || 'System'}
                          </div>
                          <div className="small text-muted">
                            {new Date(activity.performedAt).toLocaleString()}
                          </div>
                        </div>
                      </div>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </Card.Body>
            </Card>
          )}
        </Col>

        <Col lg={4}>
          {/* Deal Information */}
          <Card className="mb-4">
            <Card.Header>
              <h6 className="mb-0">Deal Information</h6>
            </Card.Header>
            <ListGroup variant="flush">
              <ListGroup.Item>
                <FaTag className="me-2 text-muted" />
                <strong>Stage:</strong>
                <Badge bg={getStageColor(deal.stage)} className="ms-2">
                  {deal.stage?.replace('-', ' ').toUpperCase()}
                </Badge>
              </ListGroup.Item>
              <ListGroup.Item>
                <FaPercent className="me-2 text-muted" />
                <strong>Probability:</strong> {deal.probability || 0}%
                <ProgressBar 
                  now={deal.probability || 0} 
                  variant={getStageColor(deal.stage)}
                  className="mt-2"
                  style={{ height: '6px' }}
                />
              </ListGroup.Item>
              <ListGroup.Item>
                <FaDollarSign className="me-2 text-muted" />
                <strong>Value:</strong> {formatCurrency(deal.value)} ({deal.currency})
              </ListGroup.Item>
              <ListGroup.Item>
                <FaCalendar className="me-2 text-muted" />
                <strong>Expected Close:</strong> {deal.expectedCloseDate ? new Date(deal.expectedCloseDate).toLocaleDateString() : 'N/A'}
              </ListGroup.Item>
              <ListGroup.Item>
                <FaUser className="me-2 text-muted" />
                <strong>Assigned To:</strong> {deal.assignedTo?.fullName || 'Unassigned'}
              </ListGroup.Item>
              <ListGroup.Item>
                <FaClock className="me-2 text-muted" />
                <strong>Created:</strong> {new Date(deal.createdAt).toLocaleDateString()}
              </ListGroup.Item>
            </ListGroup>
          </Card>

          {/* Client Information */}
          <Card className="mb-4">
            <Card.Header>
              <h6 className="mb-0">Client Information</h6>
            </Card.Header>
            <ListGroup variant="flush">
              <ListGroup.Item>
                <FaBuilding className="me-2 text-muted" />
                <strong>Client:</strong> {deal.clientName || 'N/A'}
              </ListGroup.Item>
              {deal.contactPerson && (
                <>
                  <ListGroup.Item>
                    <FaUser className="me-2 text-muted" />
                    <strong>Contact:</strong> {deal.contactPerson.name || 'N/A'}
                  </ListGroup.Item>
                  <ListGroup.Item>
                    <FaEnvelope className="me-2 text-muted" />
                    <strong>Email:</strong> {deal.contactPerson.email || 'N/A'}
                  </ListGroup.Item>
                  <ListGroup.Item>
                    <FaPhone className="me-2 text-muted" />
                    <strong>Phone:</strong> {deal.contactPerson.phone || 'N/A'}
                  </ListGroup.Item>
                </>
              )}
            </ListGroup>
          </Card>

          {/* Next Steps */}
          {(deal.nextStep || deal.nextStepDate) && (
            <Card>
              <Card.Header>
                <h6 className="mb-0">Next Steps</h6>
              </Card.Header>
              <Card.Body>
                {deal.nextStep && <p className="mb-2">{deal.nextStep}</p>}
                {deal.nextStepDate && (
                  <div className="text-muted small">
                    <FaCalendar className="me-1" />
                    {new Date(deal.nextStepDate).toLocaleDateString()}
                  </div>
                )}
              </Card.Body>
            </Card>
          )}

          {deal.competition && (
            <Card className="mt-4">
              <Card.Header>
                <h6 className="mb-0">Competition</h6>
              </Card.Header>
              <Card.Body>
                <p className="mb-0">{deal.competition}</p>
              </Card.Body>
            </Card>
          )}
        </Col>
      </Row>
    </div>
  );
};

export default DealDetails;