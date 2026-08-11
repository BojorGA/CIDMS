// Similar to CaseContext but for incidents
import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const IncidentContext = createContext();

export const useIncidents = () => {
  const context = useContext(IncidentContext);
  if (!context) {
    throw new Error('useIncidents must be used within IncidentProvider');
  }
  return context;
};

export const IncidentProvider = ({ children }) => {
  // Similar implementation as CaseProvider
  // ... (copy from CaseContext and rename accordingly)
  
  const value = {
    // ... similar methods
  };

  return <IncidentContext.Provider value={value}>{children}</IncidentContext.Provider>;
};