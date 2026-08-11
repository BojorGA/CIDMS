import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const DealContext = createContext();

export const useDeals = () => {
  const context = useContext(DealContext);
  if (!context) {
    throw new Error('useDeals must be used within DealProvider');
  }
  return context;
};

export const DealProvider = ({ children }) => {
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    stage: '',
    assignedTo: '',
    search: '',
    minValue: '',
    maxValue: ''
  });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0
  });

  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

  const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
      headers: {
        Authorization: `Bearer ${token}`
      }
    };
  };

  const fetchDeals = async (page = 1) => {
    setLoading(true);
    setError(null);
    try {
      const queryParams = new URLSearchParams({
        page,
        limit: pagination.limit,
        ...filters
      });
      const response = await axios.get(`${API_URL}/deals?${queryParams}`, getAuthHeaders());
      setDeals(response.data.deals || []);
      setPagination({
        ...pagination,
        page,
        total: response.data.total || 0,
        totalPages: response.data.totalPages || 0
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch deals');
      setDeals([]);
    } finally {
      setLoading(false);
    }
  };

  const createDeal = async (dealData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.post(`${API_URL}/deals`, dealData, getAuthHeaders());
      setDeals(prev => [response.data.deal, ...prev]);
      return response.data.deal;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create deal');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateDeal = async (id, dealData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.put(`${API_URL}/deals/${id}`, dealData, getAuthHeaders());
      setDeals(prev => prev.map(d => d._id === id ? response.data.deal : d));
      return response.data.deal;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update deal');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteDeal = async (id) => {
    setLoading(true);
    setError(null);
    try {
      await axios.delete(`${API_URL}/deals/${id}`, getAuthHeaders());
      setDeals(prev => prev.filter(d => d._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete deal');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getDeal = async (id) => {
    try {
      const response = await axios.get(`${API_URL}/deals/${id}`, getAuthHeaders());
      return response.data.deal;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch deal');
      throw err;
    }
  };

  const updateFilters = (newFilters) => {
    setFilters({ ...filters, ...newFilters });
    fetchDeals(1);
  };

  const resetFilters = () => {
    setFilters({
      stage: '',
      assignedTo: '',
      search: '',
      minValue: '',
      maxValue: ''
    });
    fetchDeals(1);
  };

  const getDealStats = async () => {
    try {
      const response = await axios.get(`${API_URL}/deals/stats`, getAuthHeaders());
      return response.data.stats;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch stats');
      throw err;
    }
  };

  useEffect(() => {
    fetchDeals();
  }, []);

  const value = {
    deals,
    loading,
    error,
    filters,
    pagination,
    fetchDeals,
    createDeal,
    updateDeal,
    deleteDeal,
    getDeal,
    updateFilters,
    resetFilters,
    getDealStats
  };

  return <DealContext.Provider value={value}>{children}</DealContext.Provider>;
};