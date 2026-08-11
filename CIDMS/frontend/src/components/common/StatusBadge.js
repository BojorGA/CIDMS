import React from 'react';
import { Badge } from 'react-bootstrap';

const StatusBadge = ({ status, type = 'case' }) => {
  const getVariant = () => {
    if (type === 'deal') {
      const variants = {
        'lead': 'secondary',
        'qualification': 'info',
        'proposal': 'warning',
        'negotiation': 'primary',
        'closed-won': 'success',
        'closed-lost': 'danger'
      };
      return variants[status] || 'secondary';
    }
    
    if (type === 'case') {
      const variants = {
        'open': 'primary',
        'in-progress': 'warning',
        'pending': 'info',
        'resolved': 'success',
        'closed': 'secondary'
      };
      return variants[status] || 'secondary';
    }
    
    if (type === 'incident') {
      const variants = {
        'new': 'primary',
        'investigating': 'warning',
        'identified': 'info',
        'mitigating': 'danger',
        'resolved': 'success',
        'closed': 'secondary'
      };
      return variants[status] || 'secondary';
    }
    
    return 'secondary';
  };

  const formatStatus = (status) => {
    if (!status) return 'Unknown';
    return status.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  return <Badge bg={getVariant()}>{formatStatus(status)}</Badge>;
};

export default StatusBadge;