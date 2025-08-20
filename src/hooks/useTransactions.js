import { useState, useEffect } from "react";
import { getTransactionHistory } from "../api/transactions.js";

export function useTransactions({ serviceId = 111, page = 0 }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    
    async function fetchData() {
      try {
        setLoading(true);
        setError(null);
        const result = await getTransactionHistory({ serviceId, page });
        
        if (isMounted) {
          setData(result);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchData();
    
    return () => {
      isMounted = false;
    };
  }, [serviceId, page]);

  return { 
    data, 
    loading, 
    error,
    transactions: data?.data || data?.transactions || [],
    pageInfo: {
      totalPages: data?.total_pages || Math.ceil((data?.total || 0) / 10) || 1,
      currentPage: page
    }
  };
}