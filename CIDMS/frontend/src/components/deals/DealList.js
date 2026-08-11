import React, { useState, useEffect } from 'react';
import { 
  Table, 
  Button, 
  Badge, 
  Card,
  Pagination,
  Spinner,
  Alert,
  Row,
  Col,
  Form,
  InputGroup
} from 'react-bootstrap';
import { 
  FaEye, 
  FaEdit, 
  FaTrash, 
  FaPlus,
  FaDollarSign,
  FaPercent,
  FaCalendarAlt,
  FaSearch,
  FaFilter,
  FaTimes,
  FaChartLine,
  FaStar,
  FaFlag,
  FaExclamationTriangle,
  FaCheckCircle,
  FaUsers,
  FaClock
} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { useDeals } from '../../context/DealContext';
import StatusBadge from '../common/StatusBadge';
import { useAuth } from '../../context/AuthContext';

const DealList = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { 
    deals = [], 
    loading, 
    error, 
    filters,
    pagination,
    fetchDeals, 
    deleteDeal,
    updateFilters,
    resetFilters
  } = useDeals() || {};

  const [selectedDeals, setSelectedDeals] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchDeals();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this deal?')) {
      await deleteDeal(id);
    }
  };

  const handleBulkDelete = async () => {
    if (window.confirm(`Delete ${selectedDeals.length} deals?`)) {
      for (const id of selectedDeals) {
        await deleteDeal(id);
      }
      setSelectedDeals([]);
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
      'closed-lost': <FaTimes className="text-danger" />
    };
    return icons[stage] || <FaFlag />;
  };

  const getProbabilityColor = (probability) => {
    if (probability >= 75) return 'success';
    if (probability >= 50) return 'warning';
    if (probability >= 25) return 'info';
    return 'secondary';
  };

  if (loading && deals.length === 0) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-2">Loading deals...</p>
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="danger">
        <Alert.Heading>Error Loading Deals</Alert.Heading>
        <p>{error}</p>
        <Button variant="outline-danger" onClick={() => fetchDeals()}>
          Retry
        </Button>
      </Alert>
    );
  }

  const dealsList = Array.isArray(deals) ? deals : [];

  return (
    <div className="deal-list-wrapper">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="mb-1">Deal Management</h2>
          <p className="text-muted">Track and manage your sales pipeline</p>
        </div>
        <div>
          <Button 
            variant="outline-secondary" 
            className="me-2"
            onClick={() => setShowFilters(!showFilters)}
          >
            <FaFilter className="me-1" />
            Filters
          </Button>
          <Button variant="success" onClick={() => navigate('/deals/new')}>
            <FaPlus className="me-2" />
            New Deal
          </Button>
        </div>
      </div>

      {/* Filters */}
      {showFilters && (
        <Card className="mb-4">
          <Card.Body>
            <Row className="g-3">
              <Col md={3}>
                <Form.Group>
                  <Form.Label className="small text-muted">Search</Form.Label>
                  <InputGroup>
                    <InputGroup.Text><FaSearch /></InputGroup.Text>
                    <Form.Control
                      type="text"
                      placeholder="Search deals..."
                      value={filters.search || ''}
                      onChange={(e) => updateFilters({ search: e.target.value })}
                    />
                  </InputGroup>
                </Form.Group>
              </Col>
              <Col md={2}>
                <Form.Group>
                  <Form.Label className="small text-muted">Stage</Form.Label>
                  <Form.Select
                    value={filters.stage || ''}
                    onChange={(e) => updateFilters({ stage: e.target.value })}
                  >
                    <option value="">All Stages</option>
                    <option value="lead">Lead</option>
                    <option value="qualification">Qualification</option>
                    <option value="proposal">Proposal</option>
                    <option value="negotiation">Negotiation</option>
                    <option value="closed-won">Closed Won</option>
                    <option value="closed-lost">Closed Lost</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={2}>
                <Form.Group>
                  <Form.Label className="small text-muted">Min Value</Form.Label>
                  <Form.Control
                    type="number"
                    placeholder="Min $"
                    value={filters.minValue || ''}
                    onChange={(e) => updateFilters({ minValue: e.target.value })}
                  />
                </Form.Group>
              </Col>
              <Col md={2}>
                <Form.Group>
                  <Form.Label className="small text-muted">Max Value</Form.Label>
                  <Form.Control
                    type="number"
                    placeholder="Max $"
                    value={filters.maxValue || ''}
                    onChange={(e) => updateFilters({ maxValue: e.target.value })}
                  />
                </Form.Group>
              </Col>
              <Col md={3} className="d-flex align-items-end">
                <Button variant="secondary" onClick={resetFilters} className="w-100">
                  <FaTimes className="me-1" /> Reset Filters
                </Button>
              </Col>
            </Row>
          </Card.Body>
        </Card>
      )}

      {/* Bulk Actions */}
      {selectedDeals.length > 0 && (
        <div className="bulk-actions mb-3 p-2 bg-light rounded">
          <span className="me-3">{selectedDeals.length} selected</span>
          <Button variant="outline-danger" size="sm" onClick={handleBulkDelete}>
            <FaTrash className="me-1" /> Delete Selected
          </Button>
        </div>
      )}

      {/* Deals Table */}
      <Card>
        <Card.Body className="p-0">
          <div className="table-responsive">
            <Table hover className="mb-0">
              <thead className="bg-light">
                <tr>
                  <th style={{ width: '40px' }}>
                    <Form.Check 
                      type="checkbox"
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedDeals(dealsList.map(d => d._id));
                        } else {
                          setSelectedDeals([]);
                        }
                      }}
                    />
                  </th>
                  <th>Deal Name</th>
                  <th>Client</th>
                  <th>Value</th>
                  <th>Stage</th>
                  <th>Probability</th>
                  <th>Expected Close</th>
                  <th>Assigned To</th>
                  <th style={{ width: '120px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {dealsList.length === 0 ? (
                  <tr>
                    <td colSpan="9" className="text-center py-5">
                      <FaDollarSign size={48} className="text-muted mb-3" />
                      <h5>No deals found</h5>
                      <p className="text-muted">Create your first deal to start tracking your pipeline</p>
                      <Button variant="success" onClick={() => navigate('/deals/new')}>
                        <FaPlus className="me-2" />
                        Create Deal
                      </Button>
                    </td>
                  </tr>
                ) : (
                  dealsList.map((deal) => (
                    <tr key={deal._id} className="deal-row">
                      <td>
                        <Form.Check 
                          type="checkbox"
                          checked={selectedDeals.includes(deal._id)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedDeals([...selectedDeals, deal._id]);
                            } else {
                              setSelectedDeals(selectedDeals.filter(id => id !== deal._id));
                            }
                          }}
                        />
                      </td>
                      <td>
                        <div className="fw-bold">{deal.name}</div>
                        <small className="text-muted">{deal.dealNumber}</small>
                      </td>
                      <td>
                        <div>{deal.clientName || 'N/A'}</div>
                        <small className="text-muted">{deal.contactPerson?.name}</small>
                      </td>
                      <td>
                        <div className="text-success fw-bold">
                          {formatCurrency(deal.value)}
                        </div>
                        <small className="text-muted">{deal.currency}</small>
                      </td>
                      <td>
                        <div className="d-flex align-items-center gap-1">
                          {getStageIcon(deal.stage)}
                          <StatusBadge status={deal.stage} type="deal" />
                        </div>
                      </td>
                      <td>
                        <Badge bg={getProbabilityColor(deal.probability)} className="d-flex align-items-center">
                          <FaPercent className="me-1" />
                          {deal.probability || 0}%
                        </Badge>
                      </td>
                      <td>
                        <FaCalendarAlt className="me-1 text-muted" />
                        {deal.expectedCloseDate ? new Date(deal.expectedCloseDate).toLocaleDateString() : 'N/A'}
                      </td>
                      <td>
                        <div className="d-flex align-items-center gap-1">
                          <div className="user-avatar-sm" style={{ width: '24px', height: '24px', fontSize: '10px' }}>
                            {deal.assignedTo?.fullName?.charAt(0) || 'U'}
                          </div>
                          <span>{deal.assignedTo?.fullName || 'Unassigned'}</span>
                        </div>
                      </td>
                      <td>
                        <Button 
                          variant="outline-primary" 
                          size="sm" 
                          className="me-1"
                          onClick={() => navigate(`/deals/${deal._id}`)}
                          title="View Details"
                        >
                          <FaEye />
                        </Button>
                        <Button 
                          variant="outline-warning" 
                          size="sm" 
                          className="me-1"
                          onClick={() => navigate(`/deals/${deal._id}/edit`)}
                          title="Edit"
                        >
                          <FaEdit />
                        </Button>
                        <Button 
                          variant="outline-danger" 
                          size="sm"
                          onClick={() => handleDelete(deal._id)}
                          title="Delete"
                        >
                          <FaTrash />
                        </Button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </Table>
          </div>
        </Card.Body>
        <Card.Footer className="d-flex justify-content-between align-items-center">
          <div>
            Showing {dealsList.length} of {pagination?.total || 0} deals
          </div>
          <Pagination>
            <Pagination.Prev 
              disabled={pagination?.page === 1}
              onClick={() => fetchDeals((pagination?.page || 1) - 1)}
            />
            {pagination?.totalPages && [...Array(Math.min(pagination.totalPages, 5))].map((_, i) => {
              const pageNum = i + 1;
              return (
                <Pagination.Item
                  key={i}
                  active={pageNum === (pagination?.page || 1)}
                  onClick={() => fetchDeals(pageNum)}
                >
                  {pageNum}
                </Pagination.Item>
              );
            })}
            {pagination?.totalPages > 5 && (
              <>
                <Pagination.Ellipsis />
                <Pagination.Item onClick={() => fetchDeals(pagination.totalPages)}>
                  {pagination.totalPages}
                </Pagination.Item>
              </>
            )}
            <Pagination.Next 
              disabled={pagination?.page === pagination?.totalPages}
              onClick={() => fetchDeals((pagination?.page || 1) + 1)}
            />
          </Pagination>
        </Card.Footer>
      </Card>
    </div>
  );
};

export default DealList;