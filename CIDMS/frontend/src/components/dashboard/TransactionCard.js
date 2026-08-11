import React from 'react';
import { Card, Badge, Button } from 'react-bootstrap';
import { 
  FaCheckCircle, 
  FaClock, 
  FaTimesCircle,
  FaDollarSign,
  FaCreditCard,
  FaUserCircle
} from 'react-icons/fa';

const TransactionCard = ({ transaction, onClick }) => {
  const getStatusColor = (status) => {
    switch(status) {
      case 'completed': return 'success';
      case 'pending': return 'warning';
      case 'failed': return 'danger';
      case 'processing': return 'info';
      default: return 'secondary';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'completed': return <FaCheckCircle />;
      case 'pending': return <FaClock />;
      case 'failed': return <FaTimesCircle />;
      default: return <FaClock />;
    }
  };

  return (
    <Card className="transaction-card-hover">
      <Card.Body>
        <div className="d-flex align-items-center">
          <div className={`transaction-status-${getStatusColor(transaction.status)} me-3`}>
            {getStatusIcon(transaction.status)}
          </div>
          <div className="flex-grow-1">
            <div className="d-flex justify-content-between">
              <div>
                <h6 className="mb-0">{transaction.client}</h6>
                <small className="text-muted">
                  <FaCreditCard className="me-1" />
                  {transaction.account}
                </small>
              </div>
              <div className="text-end">
                <div className={`fw-bold ${transaction.amount.startsWith('+') ? 'text-success' : 'text-danger'}`}>
                  {transaction.amount}
                </div>
                <Badge bg={getStatusColor(transaction.status)}>
                  {getStatusIcon(transaction.status)} {transaction.status}
                </Badge>
              </div>
            </div>
          </div>
          <Button 
            variant="link" 
            className="text-primary ms-2"
            onClick={() => onClick(transaction)}
          >
            <FaUserCircle size={24} />
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default TransactionCard;