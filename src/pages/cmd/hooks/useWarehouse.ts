import { useEffect, useState } from 'react';
import { getWarehouseAPI } from '../../../api/ApiServices';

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
        const response = await getWarehouseAPI();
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