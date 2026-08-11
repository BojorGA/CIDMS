import React from 'react';
import { Row, Col, Form, Button, InputGroup } from 'react-bootstrap';
import { FaSearch, FaTimes } from 'react-icons/fa';

const FilterBar = ({ filters, onFilterChange, onReset, type = 'cases' }) => {
  const statusOptions = {
    cases: ['Open', 'In Progress', 'Pending', 'Resolved', 'Closed'],
    deals: ['Lead', 'Qualification', 'Proposal', 'Negotiation', 'Closed Won', 'Closed Lost'],
    incidents: ['New', 'Investigating', 'Identified', 'Mitigating', 'Resolved', 'Closed']
  };

  const priorityOptions = ['Low', 'Medium', 'High', 'Critical'];

  return (
    <div className="filter-bar mb-4 p-3 bg-light rounded">
      <Row className="g-3 align-items-end">
        <Col md={4}>
          <Form.Label className="small text-muted mb-0">Search</Form.Label>
          <InputGroup>
            <InputGroup.Text>
              <FaSearch />
            </InputGroup.Text>
            <Form.Control
              type="text"
              placeholder="Search..."
              value={filters.search || ''}
              onChange={(e) => onFilterChange({ search: e.target.value })}
            />
          </InputGroup>
        </Col>
        
        <Col md={3}>
          <Form.Label className="small text-muted mb-0">Status</Form.Label>
          <Form.Select
            value={filters.status || ''}
            onChange={(e) => onFilterChange({ status: e.target.value })}
          >
            <option value="">All Status</option>
            {statusOptions[type]?.map(status => (
              <option key={status} value={status.toLowerCase()}>{status}</option>
            ))}
          </Form.Select>
        </Col>
        
        <Col md={3}>
          <Form.Label className="small text-muted mb-0">Priority</Form.Label>
          <Form.Select
            value={filters.priority || ''}
            onChange={(e) => onFilterChange({ priority: e.target.value })}
          >
            <option value="">All Priority</option>
            {priorityOptions.map(priority => (
              <option key={priority} value={priority.toLowerCase()}>{priority}</option>
            ))}
          </Form.Select>
        </Col>
        
        <Col md={2}>
          <Button 
            variant="outline-secondary" 
            className="w-100"
            onClick={onReset}
          >
            <FaTimes className="me-1" /> Reset
          </Button>
        </Col>
      </Row>
    </div>
  );
};

export default FilterBar;