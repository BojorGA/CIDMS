import React from 'react';
import { Card, Badge, Button } from 'react-bootstrap';
import { 
  FaWallet, 
  FaCreditCard, 
  FaCoins,
  FaArrowRight,
  FaShieldAlt
} from 'react-icons/fa';

const AccountCard = ({ account, onSelect }) => {
  const getAccountIcon = (type) => {
    switch(type) {
      case 'savings': return <FaWallet />;
      case 'checking': return <FaCreditCard />;
      case 'investment': return <FaCoins />;
      default: return <FaWallet />;
    }
  };

  const getColorClass = (type) => {
    switch(type) {
      case 'savings': return 'gradient-royal';
      case 'checking': return 'gradient-primary';
      case 'investment': return 'gradient-success';
      default: return 'gradient-primary';
    }
  };

  return (
    <Card className="account-card">
      <Card.Body>
        <div className="d-flex justify-content-between align-items-start">
          <div>
            <Badge bg="light" className="text-dark mb-2">
              {account.type.toUpperCase()}
            </Badge>
            <h5 className="mb-1">{account.name}</h5>
            <div className={`account-balance text-${getColorClass(account.type)}`}>
              ${account.balance.toLocaleString()}
            </div>
            <small className="text-muted">Available Balance</small>
          </div>
          <div className={`account-icon-wrapper ${getColorClass(account.type)}`}>
            {getAccountIcon(account.type)}
          </div>
        </div>
        <div className="d-flex justify-content-between align-items-center mt-3">
          <div>
            <Badge bg={account.isActive ? 'success' : 'secondary'}>
              {account.isActive ? 'Active' : 'Inactive'}
            </Badge>
            {account.isProtected && (
              <Badge bg="info" className="ms-1">
                <FaShieldAlt className="me-1" /> Protected
              </Badge>
            )}
          </div>
          <Button 
            variant="outline-primary" 
            size="sm"
            onClick={() => onSelect(account)}
          >
            View Details <FaArrowRight className="ms-1" />
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default AccountCard;