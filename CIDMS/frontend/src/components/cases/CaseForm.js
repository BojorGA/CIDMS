// frontend/src/components/cases/CaseForm.js
import React, { useState, useEffect } from 'react';
import { Form, Button, Container, Row, Col, Alert, Spinner } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useCase } from '../../context/CaseContext'; // Changed from ../ to ../../
import { useAuth } from '../../context/AuthContext'; // Changed from ../ to ../../

const CaseForm = ({ editMode = false, caseId = null }) => {
  const navigate = useNavigate();
  const { createCase, updateCase, getCase, loading: contextLoading } = useCase();
  const { user } = useAuth();
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    priority: 'medium',
    status: 'open',
    assignedTo: '' // Default to empty string
  });
  
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);

  // Fetch case data if in edit mode
  useEffect(() => {
    if (editMode && caseId) {
      fetchCaseData();
    }
  }, [editMode, caseId]);

  const fetchCaseData = async () => {
    try {
      setFetching(true);
      const caseData = await getCase(caseId);
      if (caseData) {
        setFormData({
          title: caseData.title || '',
          description: caseData.description || '',
          category: caseData.category || '',
          priority: caseData.priority || 'medium',
          status: caseData.status || 'open',
          assignedTo: caseData.assignedTo?._id || ''
        });
      }
    } catch (error) {
      console.error('Error fetching case:', error);
      setError('Failed to load case data');
    } finally {
      setFetching(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    setSuccess(false);

    try {
      // Validate required fields
      if (!formData.title.trim()) {
        setError('Title is required');
        setLoading(false);
        return;
      }
      
      if (!formData.description.trim()) {
        setError('Description is required');
        setLoading(false);
        return;
      }
      
      if (!formData.category) {
        setError('Category is required');
        setLoading(false);
        return;
      }

      // Prepare data for submission
      const submitData = { ...formData };
      
      // Remove assignedTo if it's empty or not a valid ObjectId
      if (submitData.assignedTo === '' || !submitData.assignedTo) {
        delete submitData.assignedTo;
      } else {
        // Check if assignedTo is a valid ObjectId (24 hex chars)
        const isValidObjectId = /^[0-9a-fA-F]{24}$/.test(submitData.assignedTo);
        if (!isValidObjectId) {
          delete submitData.assignedTo;
        }
      }

      console.log('📤 Submitting case data:', submitData);

      let result;
      if (editMode && caseId) {
        result = await updateCase(caseId, submitData);
      } else {
        result = await createCase(submitData);
      }

      if (result && result.success !== false) {
        setSuccess(true);
        setTimeout(() => {
          navigate('/cases');
        }, 1500);
      } else {
        setError(result?.message || 'Failed to save case');
        setLoading(false);
      }
    } catch (error) {
      console.error('Error saving case:', error);
      setError(error.message || 'Failed to save case');
      setLoading(false);
    } finally {
      if (!success) {
        setLoading(false);
      }
    }
  };

  if (fetching) {
    return (
      <Container className="mt-5 text-center">
        <Spinner animation="border" variant="primary" />
        <p className="mt-2">Loading case data...</p>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <Row className="justify-content-center">
        <Col md={8}>
          <div className="border p-4 rounded shadow-sm">
            <h2 className="mb-4">
              {editMode ? 'Edit Case' : 'Create New Case'}
            </h2>
            
            {error && (
              <Alert variant="danger" onClose={() => setError('')} dismissible>
                {error}
              </Alert>
            )}
            
            {success && (
              <Alert variant="success">
                ✅ Case {editMode ? 'updated' : 'created'} successfully! Redirecting...
              </Alert>
            )}
            
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Title *</Form.Label>
                <Form.Control
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter case title"
                  required
                  disabled={loading || success || fetching}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Description *</Form.Label>
                <Form.Control
                  as="textarea"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Enter case description"
                  rows={4}
                  required
                  disabled={loading || success || fetching}
                />
              </Form.Group>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Category *</Form.Label>
                    <Form.Select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      required
                      disabled={loading || success || fetching}
                    >
                      <option value="">Select Category</option>
                      <option value="technical">Technical</option>
                      <option value="billing">Billing</option>
                      <option value="support">Support</option>
                      <option value="feature">Feature Request</option>
                      <option value="bug">Bug Report</option>
                      <option value="other">Other</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Priority</Form.Label>
                    <Form.Select
                      name="priority"
                      value={formData.priority}
                      onChange={handleChange}
                      disabled={loading || success || fetching}
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                      <option value="critical">Critical</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
              </Row>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Status</Form.Label>
                    <Form.Select
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                      disabled={loading || success || fetching}
                    >
                      <option value="open">Open</option>
                      <option value="in-progress">In Progress</option>
                      <option value="resolved">Resolved</option>
                      <option value="closed">Closed</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Assigned To</Form.Label>
                    <Form.Control
                      type="text"
                      name="assignedTo"
                      value={formData.assignedTo}
                      onChange={handleChange}
                      placeholder="Enter user ID (optional)"
                      disabled={loading || success || fetching}
                    />
                    <Form.Text className="text-muted">
                      Leave empty if unassigned
                    </Form.Text>
                  </Form.Group>
                </Col>
              </Row>

              <div className="d-flex gap-2 mt-4">
                <Button 
                  variant="primary" 
                  type="submit" 
                  disabled={loading || success || fetching}
                  className="flex-grow-1"
                >
                  {loading ? (
                    <>
                      <Spinner
                        as="span"
                        animation="border"
                        size="sm"
                        role="status"
                        aria-hidden="true"
                        className="me-2"
                      />
                      Saving...
                    </>
                  ) : success ? (
                    '✅ Saved!'
                  ) : (
                    editMode ? 'Update Case' : 'Create Case'
                  )}
                </Button>
                
                <Button 
                  variant="secondary" 
                  onClick={() => navigate('/cases')}
                  disabled={loading || fetching}
                >
                  Cancel
                </Button>
              </div>
            </Form>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default CaseForm;