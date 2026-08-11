import React, { useState, useEffect } from 'react';
import { 
  Form, 
  Button, 
  Card, 
  Row, 
  Col, 
  Alert,
  Spinner,
  Badge,
  InputGroup
} from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import { useDeals } from '../../context/DealContext';
import { useAuth } from '../../context/AuthContext';
import { FaSave, FaTimes, FaPlus, FaTrash } from 'react-icons/fa';

const DealForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { createDeal, updateDeal, getDeal, loading } = useDeals();
  const { user } = useAuth();
  const isEdit = !!id;

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    stage: 'lead',
    value: '',
    currency: 'USD',
    probability: 0,
    expectedCloseDate: '',
    assignedTo: '',
    clientId: '',
    clientName: '',
    contactPerson: {
      name: '',
      email: '',
      phone: ''
    },
    products: [],
    competition: '',
    nextStep: '',
    nextStepDate: '',
    notes: ''
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isEdit) {
      loadDeal();
    }
  }, [id]);

  const loadDeal = async () => {
    try {
      const dealData = await getDeal(id);
      setFormData({
        name: dealData.name || '',
        description: dealData.description || '',
        stage: dealData.stage || 'lead',
        value: dealData.value || '',
        currency: dealData.currency || 'USD',
        probability: dealData.probability || 0,
        expectedCloseDate: dealData.expectedCloseDate ? new Date(dealData.expectedCloseDate).toISOString().split('T')[0] : '',
        assignedTo: dealData.assignedTo?._id || '',
        clientId: dealData.clientId?._id || '',
        clientName: dealData.clientName || '',
        contactPerson: {
          name: dealData.contactPerson?.name || '',
          email: dealData.contactPerson?.email || '',
          phone: dealData.contactPerson?.phone || ''
        },
        products: dealData.products || [],
        competition: dealData.competition || '',
        nextStep: dealData.nextStep || '',
        nextStepDate: dealData.nextStepDate ? new Date(dealData.nextStepDate).toISOString().split('T')[0] : '',
        notes: dealData.notes || ''
      });
    } catch (err) {
      setError('Failed to load deal data');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleAddProduct = () => {
    setFormData(prev => ({
      ...prev,
      products: [
        ...prev.products,
        { name: '', quantity: 1, price: 0, total: 0 }
      ]
    }));
  };

  const handleRemoveProduct = (index) => {
    setFormData(prev => ({
      ...prev,
      products: prev.products.filter((_, i) => i !== index)
    }));
  };

  const handleProductChange = (index, field, value) => {
    const updatedProducts = [...formData.products];
    updatedProducts[index][field] = value;
    if (field === 'quantity' || field === 'price') {
      updatedProducts[index].total = 
        (updatedProducts[index].quantity || 0) * (updatedProducts[index].price || 0);
    }
    setFormData(prev => ({ ...prev, products: updatedProducts }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    setSuccess('');

    try {
      const dealData = {
        ...formData,
        value: parseFloat(formData.value) || 0,
        assignedTo: formData.assignedTo || user?._id,
        products: formData.products.map(p => ({
          ...p,
          quantity: parseInt(p.quantity) || 0,
          price: parseFloat(p.price) || 0,
          total: (parseInt(p.quantity) || 0) * (parseFloat(p.price) || 0)
        }))
      };

      if (isEdit) {
        await updateDeal(id, dealData);
        setSuccess('Deal updated successfully!');
        setTimeout(() => navigate('/deals'), 2000);
      } else {
        await createDeal(dealData);
        setSuccess('Deal created successfully!');
        setTimeout(() => navigate('/deals'), 2000);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save deal');
    } finally {
      setSubmitting(false);
    }
  };

  const stageOptions = [
    { value: 'lead', label: 'Lead', color: 'secondary' },
    { value: 'qualification', label: 'Qualification', color: 'info' },
    { value: 'proposal', label: 'Proposal', color: 'warning' },
    { value: 'negotiation', label: 'Negotiation', color: 'primary' },
    { value: 'closed-won', label: 'Closed Won', color: 'success' },
    { value: 'closed-lost', label: 'Closed Lost', color: 'danger' }
  ];

  return (
    <div className="deal-form-wrapper">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="mb-1">{isEdit ? 'Edit Deal' : 'Create New Deal'}</h2>
          <p className="text-muted">
            {isEdit ? 'Update deal details' : 'Add a new deal to your pipeline'}
          </p>
        </div>
        <Button variant="outline-secondary" onClick={() => navigate('/deals')}>
          <FaTimes className="me-1" /> Cancel
        </Button>
      </div>

      {error && <Alert variant="danger" onClose={() => setError('')} dismissible>{error}</Alert>}
      {success && <Alert variant="success" onClose={() => setSuccess('')} dismissible>{success}</Alert>}

      <Card>
        <Card.Body>
          <Form onSubmit={handleSubmit}>
            <Row>
              <Col md={8}>
                <Form.Group className="mb-3">
                  <Form.Label>Deal Name *</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter deal name"
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>Stage *</Form.Label>
                  <Form.Select
                    name="stage"
                    value={formData.stage}
                    onChange={handleChange}
                    required
                  >
                    {stageOptions.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Detailed description of the deal"
              />
            </Form.Group>

            <Row>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>Deal Value *</Form.Label>
                  <InputGroup>
                    <InputGroup.Text>$</InputGroup.Text>
                    <Form.Control
                      type="number"
                      name="value"
                      value={formData.value}
                      onChange={handleChange}
                      placeholder="0.00"
                      required
                    />
                  </InputGroup>
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>Currency</Form.Label>
                  <Form.Select
                    name="currency"
                    value={formData.currency}
                    onChange={handleChange}
                  >
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                    <option value="GBP">GBP</option>
                    <option value="CAD">CAD</option>
                    <option value="AUD">AUD</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>Probability</Form.Label>
                  <Form.Control
                    type="number"
                    name="probability"
                    value={formData.probability}
                    onChange={handleChange}
                    placeholder="0-100"
                    min="0"
                    max="100"
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Expected Close Date</Form.Label>
                  <Form.Control
                    type="date"
                    name="expectedCloseDate"
                    value={formData.expectedCloseDate}
                    onChange={handleChange}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Assigned To</Form.Label>
                  <Form.Select
                    name="assignedTo"
                    value={formData.assignedTo}
                    onChange={handleChange}
                  >
                    <option value="">Select Assignee</option>
                    <option value={user?._id}>Me ({user?.fullName})</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            <Card className="mb-3">
              <Card.Header>
                <h6 className="mb-0">Client Information</h6>
              </Card.Header>
              <Card.Body>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Client Name</Form.Label>
                      <Form.Control
                        type="text"
                        name="clientName"
                        value={formData.clientName}
                        onChange={handleChange}
                        placeholder="Client name"
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Contact Person</Form.Label>
                      <Form.Control
                        type="text"
                        name="contactPerson.name"
                        value={formData.contactPerson.name}
                        onChange={handleChange}
                        placeholder="Contact name"
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Contact Email</Form.Label>
                      <Form.Control
                        type="email"
                        name="contactPerson.email"
                        value={formData.contactPerson.email}
                        onChange={handleChange}
                        placeholder="contact@example.com"
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Contact Phone</Form.Label>
                      <Form.Control
                        type="tel"
                        name="contactPerson.phone"
                        value={formData.contactPerson.phone}
                        onChange={handleChange}
                        placeholder="+1 (555) 123-4567"
                      />
                    </Form.Group>
                  </Col>
                </Row>
              </Card.Body>
            </Card>

            <Card className="mb-3">
              <Card.Header className="d-flex justify-content-between align-items-center">
                <h6 className="mb-0">Products / Services</h6>
                <Button variant="outline-primary" size="sm" onClick={handleAddProduct}>
                  <FaPlus className="me-1" /> Add Product
                </Button>
              </Card.Header>
              <Card.Body>
                {formData.products.map((product, index) => (
                  <Row key={index} className="mb-3 align-items-end">
                    <Col md={4}>
                      <Form.Group>
                        <Form.Label>Product Name</Form.Label>
                        <Form.Control
                          type="text"
                          value={product.name}
                          onChange={(e) => handleProductChange(index, 'name', e.target.value)}
                          placeholder="Product name"
                        />
                      </Form.Group>
                    </Col>
                    <Col md={2}>
                      <Form.Group>
                        <Form.Label>Qty</Form.Label>
                        <Form.Control
                          type="number"
                          value={product.quantity}
                          onChange={(e) => handleProductChange(index, 'quantity', e.target.value)}
                          placeholder="Qty"
                          min="0"
                        />
                      </Form.Group>
                    </Col>
                    <Col md={2}>
                      <Form.Group>
                        <Form.Label>Price</Form.Label>
                        <Form.Control
                          type="number"
                          value={product.price}
                          onChange={(e) => handleProductChange(index, 'price', e.target.value)}
                          placeholder="Price"
                          min="0"
                        />
                      </Form.Group>
                    </Col>
                    <Col md={3}>
                      <Form.Group>
                        <Form.Label>Total</Form.Label>
                        <Form.Control
                          type="text"
                          value={`$${product.total || 0}`}
                          readOnly
                          disabled
                        />
                      </Form.Group>
                    </Col>
                    <Col md={1}>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => handleRemoveProduct(index)}
                      >
                        <FaTrash />
                      </Button>
                    </Col>
                  </Row>
                ))}
                {formData.products.length === 0 && (
                  <p className="text-muted text-center mb-0">No products added yet</p>
                )}
              </Card.Body>
            </Card>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Competition</Form.Label>
                  <Form.Control
                    type="text"
                    name="competition"
                    value={formData.competition}
                    onChange={handleChange}
                    placeholder="Who are you competing against?"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Next Step</Form.Label>
                  <Form.Control
                    type="text"
                    name="nextStep"
                    value={formData.nextStep}
                    onChange={handleChange}
                    placeholder="What's the next action?"
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Next Step Date</Form.Label>
                  <Form.Control
                    type="date"
                    name="nextStepDate"
                    value={formData.nextStepDate}
                    onChange={handleChange}
                  />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Notes</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Additional notes about this deal"
              />
            </Form.Group>

            <div className="d-flex gap-2">
              <Button 
                variant="primary" 
                type="submit" 
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    <Spinner size="sm" className="me-2" animation="border" />
                    Saving...
                  </>
                ) : (
                  <>
                    <FaSave className="me-2" />
                    {isEdit ? 'Update Deal' : 'Create Deal'}
                  </>
                )}
              </Button>
              <Button 
                variant="outline-secondary" 
                onClick={() => navigate('/deals')}
              >
                Cancel
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
};

export default DealForm;