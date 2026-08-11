import React, { useState } from 'react';
import { 
  Table, 
  Button, 
  Badge, 
  Card,
  Pagination
} from 'react-bootstrap';
import { 
  FaEye, 
  FaEdit, 
  FaTrash, 
  FaPlus,
  FaExclamationTriangle,
  FaClock,
  FaServer
} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { useIncidents } from '../../context/IncidentContext';
import StatusBadge from '../common/StatusBadge';

const IncidentList = () => {
  const navigate = useNavigate();
  const { incidents, loading, pagination, fetchIncidents, deleteIncident } = useIncidents();

  return (
    <div className="incident-list-wrapper">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="mb-1">Incident Management</h2>
          <p className="text-muted">Track and resolve incidents</p>
        </div>
        <Button variant="danger" onClick={() => navigate('/incidents/new')}>
          <FaPlus className="me-2" />
          Report Incident
        </Button>
      </div>

      <Card>
        <Card.Body className="p-0">
          <div className="table-responsive">
            <Table hover className="mb-0">
              <thead className="bg-light">
                <tr>
                  <th>Incident ID</th>
                  <th>Title</th>
                  <th>Impact</th>
                  <th>Status</th>
                  <th>Priority</th>
                  <th>Assigned To</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {incidents.map((incident) => (
                  <tr key={incident._id}>
                    <td>
                      <span className="fw-bold">
                        INC-{incident.incidentNumber || incident._id.slice(-6)}
                      </span>
                    </td>
                    <td>{incident.title}</td>
                    <td>
                      <Badge bg="warning">
                        <FaServer className="me-1" />
                        {incident.impact || 'N/A'}
                      </Badge>
                    </td>
                    <td><StatusBadge status={incident.status} type="incident" /></td>
                    <td>
                      <Badge bg={incident.priority === 'critical' ? 'danger' : 'warning'}>
                        <FaExclamationTriangle className="me-1" />
                        {incident.priority}
                      </Badge>
                    </td>
                    <td>{incident.assignedTo?.fullName || 'Unassigned'}</td>
                    <td>
                      <Button 
                        variant="outline-primary" 
                        size="sm" 
                        className="me-1"
                        onClick={() => navigate(`/incidents/${incident._id}`)}
                      >
                        <FaEye />
                      </Button>
                      <Button 
                        variant="outline-warning" 
                        size="sm" 
                        className="me-1"
                        onClick={() => navigate(`/incidents/${incident._id}/edit`)}
                      >
                        <FaEdit />
                      </Button>
                      <Button 
                        variant="outline-danger" 
                        size="sm"
                        onClick={() => deleteIncident(incident._id)}
                      >
                        <FaTrash />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
};

export default IncidentList;