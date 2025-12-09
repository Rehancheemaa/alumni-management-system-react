import { useState, useEffect, useCallback } from 'react';

const useFetch = (url, options = {}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [status, setStatus] = useState(null);

  const fetchData = useCallback(async (customUrl = null, customOptions = {}) => {
    const requestUrl = customUrl || url;
    const requestOptions = { ...options, ...customOptions };
    
    // Set default headers if not provided
    if (!requestOptions.headers) {
      requestOptions.headers = {};
    }
    
    // Add content type for non-GET requests
    if (requestOptions.method && requestOptions.method !== 'GET' && !requestOptions.headers['Content-Type']) {
      requestOptions.headers['Content-Type'] = 'application/json';
    }

    // Add authorization header if token exists
    const token = localStorage.getItem('token');
    if (token && !requestOptions.headers.Authorization) {
      requestOptions.headers.Authorization = `Bearer ${token}`;
    }

    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(requestUrl, requestOptions);
      setStatus(response.status);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.message || `HTTP error! status: ${response.status}`
        );
      }
      
      // Handle 204 No Content
      if (response.status === 204) {
        setData(null);
        return null;
      }
      
      const responseData = await response.json();
      setData(responseData);
      return responseData;
    } catch (err) {
      const errorMessage = err.message || 'An error occurred while fetching data';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [url, options]);

  // Auto-fetch when the component mounts if autoFetch is true
  useEffect(() => {
    if (options.autoFetch !== false) {
      fetchData();
    }
  }, [fetchData, options.autoFetch]);

  // Function to manually trigger the fetch
  const refetch = useCallback((customUrl, customOptions) => {
    return fetchData(customUrl, customOptions);
  }, [fetchData]);

  return {
    data,
    loading,
    error,
    status,
    refetch,
    setData // Allow manual data updates
  };
};

export default useFetch;