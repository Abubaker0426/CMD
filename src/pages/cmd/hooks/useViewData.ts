import { useState, useEffect } from 'react';
import { apiClient } from '../../../api/client';
import { API_ENDPOINTS } from '../../../api/endpoints';
import { ViewDataItem, DropdownOptions } from '../../../types/view';


export const useViewData = () => {
  const [data, setData] = useState<ViewDataItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dropdownOptions, setDropdownOptions] = useState<DropdownOptions>({
    organizations: [],
    locations: [],
    // details: [],
    status: [],
    specializations: [],
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const response = await apiClient.get(API_ENDPOINTS.CMD.VIEW_DATA);
        console.log('API Response:', response.data);

        let apiData = [];
        if (response.data?.data && Array.isArray(response.data.data)) {
          apiData = response.data.data;
        } else if (Array.isArray(response.data)) {
          apiData = response.data;
        } else {
          console.warn('Unexpected API response format:', response.data);
          apiData = [];
        }

        // Transform API data
        const transformedData: ViewDataItem[] = apiData.map((item: any, index: number) => ({
          slNo: (index + 1).toString(),
          qrCode: item.barcode || item.qrCode || '',
          detail: item.details || item.detail || '',
          specialization: item.specialization || '',
          machineType: item.machine_type || item.machineType || '',
          model: item.machine_model || item.model || '',
          make: item.machine_make || item.make || '',
          manufactured: item.manufactured_date
            ? new Date(item.manufactured_date).toLocaleDateString()
            : (item.manufactured || ''),
          location: item.location || '',
          batch: item.batch_id || item.batch || '',
          status: item.machine_status || item.status || '',
          org_id: item.org_id || '',
        }));

        // ✅ Extract unique values for each dropdown from API data
        const unique = (arr: string[]) =>
          ['All', ...Array.from(new Set(arr.filter(Boolean)))];

        setDropdownOptions({
          organizations: unique(apiData.map((i: any) => i.org_id)),
          locations: unique(apiData.map((i: any) => i.location)),
          // details: unique(apiData.map((i: any) => i.details)),
          status: unique(apiData.map((i: any) => i.machine_status)),
          specializations: unique(apiData.map((i: any) => i.specialization)),
        });

        console.log('Transformed data:', transformedData);
        setData(transformedData);
        setError(null);

      } catch (err: any) {
        console.error('Error fetching data:', err);
        setError(err.message || 'Failed to fetch data');
        setData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { data, loading, error, dropdownOptions };
};