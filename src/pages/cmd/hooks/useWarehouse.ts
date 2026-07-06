import { useEffect, useState } from 'react';
import { apiClient } from '../../../api/client';
import { API_ENDPOINTS } from '../../../api/endpoints';

export const useWarehouse = () => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalCount, setTotalCount] = useState(0);

  useEffect(() => {
    const fetchWarehouse = async () => {
      try {
        setLoading(true);
        setError(null);
        //  the endpoint 
        const response = await apiClient.get(API_ENDPOINTS.CMD.WAREHOUSE);
        setData(response.data.data || []);
        setTotalCount(response.data.count || 0);
      } catch (err: any) {
        console.error(err);
        setError(err?.message || 'Failed to fetch warehouse data');
      } finally {
        setLoading(false);
      }
    };
    fetchWarehouse();
  }, []);

  return {
    data,
    loading,
    error,
    totalCount,
  };
};