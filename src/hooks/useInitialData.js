import { useEffect, useState } from 'react';
import axios from 'axios';
import useStore from '../app/store';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

/**
 * useInitialData.js
 * Fetches initial data from the backend/mock server on app startup
 */
export const useInitialData = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const setGraphData = useStore(state => state.setGraphData);
  const setLoading = useStore(state => state.setLoading);
  const setErrorAction = useStore(state => state.setError);

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        setLoading(true);
        setIsLoading(true);
        
        // Fetch graph data
        const graphResponse = await axios.get(`${API_URL}/graph/data`, {
          timeout: 10000
        });
        
        if (graphResponse.data) {
          const { nodes, edges } = graphResponse.data;
          setGraphData(nodes || [], edges || []);
        }
        
        // Fetch risk analytics for dashboard
        try {
          const analyticsResponse = await axios.get(`${API_URL}/analytics/risk`);
          if (analyticsResponse.data) {
            // Store analytics data in localStorage for dashboard to access
            localStorage.setItem('kubera_analytics', JSON.stringify(analyticsResponse.data));
          }
        } catch (analyticsError) {
          console.warn('Analytics endpoint not available, using defaults');
        }

        setErrorAction(null);
      } catch (err) {
        console.error('Failed to fetch initial data:', err);
        setError('Failed to connect to API server');
        
        // Generate mock data if API is not available
        generateMockData();
      } finally {
        setLoading(false);
        setIsLoading(false);
      }
    };

    // Generate mock data for demo purposes when API is unavailable
    const generateMockData = () => {
      const banks = ['HSBC', 'Chase', 'Deutsche Bank', 'UBS', 'Barclays', 'Citibank', 'JP Morgan', 'Goldman Sachs'];
      const countries = ['UK', 'USA', 'Germany', 'Switzerland', 'Hong Kong', 'Singapore', 'Japan', 'Australia'];
      const riskLevels = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9];
      
      const nodes = [];
      const edges = [];
      
      // Generate 30 sample nodes
      for (let i = 1; i <= 30; i++) {
        nodes.push({
          id: `ACC_${i.toString().padStart(5, '0')}`,
          bank: banks[Math.floor(Math.random() * banks.length)],
          country: countries[Math.floor(Math.random() * countries.length)],
          risk: riskLevels[Math.floor(Math.random() * riskLevels.length)],
          isNew: false
        });
      }
      
      // Generate 50 sample edges
      for (let i = 1; i <= 50; i++) {
        const fromIdx = Math.floor(Math.random() * 30);
        let toIdx = Math.floor(Math.random() * 30);
        while (fromIdx === toIdx) {
          toIdx = Math.floor(Math.random() * 30);
        }
        
        edges.push({
          id: `TX_${i.toString().padStart(5, '0')}`,
          from: nodes[fromIdx].id,
          to: nodes[toIdx].id,
          amount: Math.floor(Math.random() * 100000) + 1000,
          isNew: false
        });
      }
      
      setGraphData(nodes, edges);
      
      // Store mock analytics data
      const mockAnalytics = {
        totalTransactions: 1284,
        totalAccounts: 842,
        suspiciousPaths: 24,
        activeCountries: 156,
        riskDistribution: {
          high: 15,
          medium: 35,
          low: 50
        }
      };
      localStorage.setItem('kubera_analytics', JSON.stringify(mockAnalytics));
    };

    fetchInitialData();
  }, [setGraphData, setLoading, setErrorAction]);

  return { isLoading, error };
};
