import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Button, Badge, Spinner, Alert, Pagination, Form } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useCase } from '../../context/CaseContext';  // ← CHANGED
import { useAuth } from '../../context/AuthContext';

const CaseList = () => {
  const { cases, loading, error, fetchCases, deleteCase } = useCase();  // ← CHANGED
  const { user } = useAuth();
  
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filters, setFilters] = useState({
    status: '',
    priority: '',
    category: ''
  });
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedCase, setSelectedCase] = useState(null);

  useEffect(() => {
    loadCases();
  }, [currentPage, filters]);

  const loadCases = async () => {
    const params = {
      page: currentPage,
      ...filters
    };
    const data = await fetchCases(params);
    if (data?.pagination) {
      setTotalPages(data.pagination.pages || 1);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
    setCurrentPage(1);
  };

  const handleDelete = async () => {
    if (selectedCase) {
      await deleteCase(selectedCase._id);
      setShowDeleteModal(false);
      setSelectedCase(null);
      loadCases();
    }
  };

  const getStatusBadge = (status) => {
    const variants = {
      'open': 'warning',
      'in-progress': 'primary',
      'resolved': 'info',
      'closed': 'success',
      'new': 'secondary'
    };
    return variants[status] || 'secondary';
  };

  const getPriorityBadge = (priority) => {
    const variants = {
      'low': 'success',
      'medium': 'info',
      'high': 'warning',
      'critical': 'danger'
    };
    return variants[priority] || 'secondary';
  };

  if (loading) {
    return (
      <Container className="text-center mt-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-2">Loading cases...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="mt-4">
        <Alert variant="danger">
          <Alert.Heading>Error Loading Cases</Alert.Heading>
          <p>{error}</p>
        </Alert>
      </Container>
    );
  }

  return (
    <Container fluid>
      <Row className="mb-4">
        <Col>
          <h2 className="d-inline-block">Cases</h2>
          <Link to="/cases/new">
            <Button variant="primary" className="float-end">
              + New Case
            </Button>
          </Link>
        </Col>
      </Row>

      {/* Filters */}
      <Row className="mb-3">
        <Col md={3}>
          <Form.Group>
            <Form.Label>Status</Form.Label>
            <Form.Select
              name="status"
              value={filters.status}
              onChange={handleFilterChange}
            >
              <option value="">All Status</option>
              <option value="open">Open</option>
              <option value="in-progress">In Progress</option>
              <option value="resolved">Resolved</option>
              <option value="closed">Closed</option>
            </Form.Select>
          </Form.Group>
        </Col>
        <Col md={3}>
          <Form.Group>
            <Form.Label>Priority</Form.Label>
            <Form.Select
              name="priority"
              value={filters.priority}
              onChange={handleFilterChange}
            >
              <option value="">All Priorities</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </Form.Select>
          </Form.Group>
        </Col>
        <Col md={3}>
          <Form.Group>
            <Form.Label>Category</Form.Label>
            <Form.Select
              name="category"
              value={filters.category}
              onChange={handleFilterChange}
            >
              <option value="">All Categories</option>
              <option value="technical">Technical</option>
              <option value="billing">Billing</option>
              <option value="support">Support</option>
              <option value="general">General</option>
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>

      <Card className="shadow-sm">
        <Card.Body>
          {cases.length === 0 ? (
            <p className="text-muted text-center py-3">No cases found</p>
          ) : (
            <div className="table-responsive">
              <Table hover>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Priority</th>
                    <th>Status</th>
                    <th>Created</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {cases.map((caseItem) => (
                    <tr key={caseItem._id}>
                      <td>{caseItem._id?.slice(-6) || 'N/A'}</td>
                      <td>{caseItem.title || 'N/A'}</td>
                      <td>{caseItem.category || 'N/A'}</td>
                      <td>
                        <Badge bg={getPriorityBadge(caseItem.priority)}>
                          {caseItem.priority || 'N/A'}
                        </Badge>
                      </td>
                      <td>
                        <Badge bg={getStatusBadge(caseItem.status)}>
                          {caseItem.status || 'N/A'}
                        </Badge>
                      </td>
                      <td>{caseItem.createdAt ? new Date(caseItem.createdAt).toLocaleDateString() : 'N/A'}</td>
                      <td>
                        <Link to={`/cases/${caseItem._id}/edit`}>
                          <Button variant="outline-primary" size="sm" className="me-1">
                            Edit
                          </Button>
                        </Link>
                        <Button 
                          variant="outline-danger" 
                          size="sm"
                          onClick={() => {
                            setSelectedCase(caseItem);
                            setShowDeleteModal(true);
                          }}
                        >
                          Delete
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <Pagination className="justify-content-center mt-3">
              <Pagination.Prev 
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
              />
              {[...Array(totalPages).keys()].map(page => (
                <Pagination.Item
                  key={page + 1}
                  active={page + 1 === currentPage}
                  onClick={() => setCurrentPage(page + 1)}
                >
                  {page + 1}
                </Pagination.Item>
              ))}
              <Pagination.Next 
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
              />
            </Pagination>
          )}
        </Card.Body>
      </Card>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirm Delete</h5>
                <button 
                  type="button" 
                  className="btn-close" 
                  onClick={() => setShowDeleteModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <p>Are you sure you want to delete this case?</p>
                <p><strong>{selectedCase?.title}</strong></p>
              </div>
              <div className="modal-footer">
                <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
                  Cancel
                </Button>
                <Button variant="danger" onClick={handleDelete}>
                  Delete
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Container>
  );
};

export default CaseList;