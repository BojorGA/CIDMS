import React, { createContext, useState, useContext } from 'react';
import caseService from '../services/caseService';

const CaseContext = createContext();

export const useCase = () => {
  const context = useContext(CaseContext);
  if (!context) {
    throw new Error('useCase must be used within a CaseProvider');
  }
  return context;
};

export const CaseProvider = ({ children }) => {
  const [cases, setCases] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    open: 0,
    inProgress: 0,
    resolved: 0,
    closed: 0
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCases = async (params = {}) => {
    try {
      setLoading(true);
      setError(null);
      console.log('📊 Fetching cases with params:', params);
      
      const data = await caseService.getCases(params);
      console.log('📊 Cases data received:', data);
      
      setCases(data.cases || []);
      return data;
    } catch (err) {
      console.error('❌ Error fetching cases:', err);
      setError(err.message || 'Failed to fetch cases');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      setLoading(true);
      setError(null);
      console.log('📊 Fetching stats...');
      
      const data = await caseService.getStats();
      console.log('📊 Stats data received:', data);
      
      setStats(data || {
        total: 0,
        open: 0,
        inProgress: 0,
        resolved: 0,
        closed: 0
      });
      return data;
    } catch (err) {
      console.error('❌ Error fetching stats:', err);
      setError(err.message || 'Failed to fetch stats');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const createCase = async (caseData) => {
    try {
      setLoading(true);
      setError(null);
      
      const data = await caseService.createCase(caseData);
      console.log('📊 Case created:', data);
      
      await fetchCases();
      await fetchStats();
      
      return data;
    } catch (err) {
      console.error('❌ Error creating case:', err);
      setError(err.message || 'Failed to create case');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const updateCase = async (id, caseData) => {
    try {
      setLoading(true);
      setError(null);
      
      const data = await caseService.updateCase(id, caseData);
      console.log('📊 Case updated:', data);
      
      await fetchCases();
      await fetchStats();
      
      return data;
    } catch (err) {
      console.error('❌ Error updating case:', err);
      setError(err.message || 'Failed to update case');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const deleteCase = async (id) => {
    try {
      setLoading(true);
      setError(null);
      
      const data = await caseService.deleteCase(id);
      console.log('📊 Case deleted:', data);
      
      await fetchCases();
      await fetchStats();
      
      return data;
    } catch (err) {
      console.error('❌ Error deleting case:', err);
      setError(err.message || 'Failed to delete case');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const value = {
    cases,
    stats,
    loading,
    error,
    fetchCases,
    fetchStats,
    createCase,
    updateCase,
    deleteCase
  };

  return (
    <CaseContext.Provider value={value}>
      {children}
    </CaseContext.Provider>
  );
};