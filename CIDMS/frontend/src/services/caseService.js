// frontend/src/services/caseService.js
import axios from 'axios';
import { API_URL } from '../utils/config';

// Helper function to clean case data before sending
const cleanCaseData = (data) => {
  const cleanData = { ...data };
  
  // Remove assignedTo if it's empty or invalid
  if (cleanData.assignedTo === '' || cleanData.assignedTo === null || cleanData.assignedTo === undefined) {
    delete cleanData.assignedTo;
  }
  
  // If assignedTo exists, check if it's a valid ObjectId (24 hex chars)
  if (cleanData.assignedTo) {
    const isValidObjectId = /^[0-9a-fA-F]{24}$/.test(cleanData.assignedTo);
    if (!isValidObjectId) {
      console.warn('⚠️ Invalid assignedTo ID, removing field');
      delete cleanData.assignedTo;
    }
  }
  
  // Remove any fields that are empty strings
  Object.keys(cleanData).forEach(key => {
    if (cleanData[key] === '' || cleanData[key] === null || cleanData[key] === undefined) {
      delete cleanData[key];
    }
  });
  
  return cleanData;
};

const caseService = {
  async getCases(params = {}) {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        console.warn('⚠️ No token found, user may not be authenticated');
        return [];
      }

      const queryString = new URLSearchParams(params).toString();
      const url = `/cases${queryString ? `?${queryString}` : ''}`;
      
      console.log('📤 Fetching cases from:', url);
      
      const response = await axios.get(`${API_URL}${url}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      console.log('📥 Cases response:', response.data);
      
      return response.data || [];
    } catch (error) {
      console.error('❌ Error fetching cases:', error);
      if (error.response) {
        console.error('Server response:', error.response.data);
      }
      return [];
    }
  },

  async getStats() {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        console.warn('⚠️ No token found, returning default stats');
        return this.getDefaultStats();
      }

      console.log('📤 Fetching stats...');
      
      const response = await axios.get(`${API_URL}/cases/stats`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      console.log('📥 Stats response:', response.data);
      
      return response.data || this.getDefaultStats();
    } catch (error) {
      console.error('❌ Error fetching stats:', error);
      return this.getDefaultStats();
    }
  },

  getDefaultStats() {
    return {
      total: 0,
      open: 0,
      inProgress: 0,
      resolved: 0,
      closed: 0
    };
  },

  async getCase(id) {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      console.log('📤 Fetching case:', id);
      
      const response = await axios.get(`${API_URL}/cases/${id}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      return response.data;
    } catch (error) {
      console.error('❌ Error fetching case:', error);
      throw error.response?.data || { message: 'Failed to fetch case' };
    }
  },

  async createCase(caseData) {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      // Clean the data before sending
      const cleanData = cleanCaseData(caseData);
      
      // Validate required fields
      if (!cleanData.title || !cleanData.description || !cleanData.category) {
        throw new Error('Title, description, and category are required');
      }
      
      console.log('📤 Creating case with data:', cleanData);
      
      const response = await axios.post(`${API_URL}/cases`, cleanData, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      console.log('✅ Case created successfully:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Error creating case:', error);
      if (error.response) {
        console.error('Server response:', error.response.data);
        throw error.response.data || { message: 'Failed to create case' };
      }
      throw error;
    }
  },

  async updateCase(id, caseData) {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      // Clean the data before sending
      const cleanData = cleanCaseData(caseData);
      
      console.log('📤 Updating case:', id, cleanData);
      
      const response = await axios.put(`${API_URL}/cases/${id}`, cleanData, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      console.log('✅ Case updated successfully:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Error updating case:', error);
      if (error.response) {
        console.error('Server response:', error.response.data);
        throw error.response.data || { message: 'Failed to update case' };
      }
      throw error;
    }
  },

  async deleteCase(id) {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      console.log('📤 Deleting case:', id);
      
      const response = await axios.delete(`${API_URL}/cases/${id}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      console.log('✅ Case deleted successfully:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Error deleting case:', error);
      if (error.response) {
        console.error('Server response:', error.response.data);
        throw error.response.data || { message: 'Failed to delete case' };
      }
      throw error;
    }
  }
};

export default caseService;