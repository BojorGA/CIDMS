import React from 'react';
import { Card, Badge, ProgressBar, Button } from 'react-bootstrap';
import { FaClock, FaDollarSign, FaPercent, FaHandHoldingUsd } from 'react-icons/fa';

const LoanCard = ({ loan, onSelect }) => {
  const getStatusColor = (status) => {
    switch(status) {
      case 'active': return 'success';
      case 'pending': return 'warning';
      case 'rejected': return 'danger';
      case 'completed': return 'info';
      default: return 'secondary';
    }
  };

  return (
    <Card className="loan-card">
      <Card.Body>
        <div className="d-flex justify-content-between mb-3">
          <Badge bg={getStatusColor(loan.status)} className="p-2">
            <FaClock className="me-1" /> {loan.status.toUpperCase()}
          </Badge>
          <Badge bg="primary" className="p-2">
            <FaPercent className="me-1" /> {loan.interestRate}% APR
          </Badge>
        </div>

        <h6 className="mb-2">{loan.type} Loan</h6>
        <div className="loan-details">
          <div className="d-flex justify-content-between">
            <span className="text-muted">Amount:</span>
            <span className="fw-bold">${loan.amount.toLocaleString()}</span>
          </div>
          <div className="d-flex justify-content-between">
            <span className="text-muted">Term:</span>
            <span>{loan.term} months</span>
          </div>
          <div className="d-flex justify-content-between">
            <span className="text-muted">Monthly Payment:</span>
            <span className="text-primary fw-bold">${loan.monthlyPayment.toLocaleString()}</span>
          </div>
        </div>

        <div className="mt-3">
          <div className="d-flex justify-content-between small">
            <span>Paid</span>
            <span>{loan.paidPercentage}%</span>
          </div>
          <ProgressBar 
            now={loan.paidPercentage} 
            variant={loan.paidPercentage > 75 ? 'success' : loan.paidPercentage > 50 ? 'warning' : 'primary'}
            className="loan-progress"
          />
        </div>

        <div className="d-flex justify-content-between mt-3">
          <div>
            <small className="text-muted">Next Payment</small>
            <div className="small fw-bold">
              ${loan.nextPayment.toLocaleString()} on {loan.nextPaymentDate}
            </div>
          </div>
          <Button 
            variant="primary" 
            size="sm"
            onClick={() => onSelect(loan)}
          >
            <FaHandHoldingUsd className="me-1" /> Pay Now
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default LoanCard;