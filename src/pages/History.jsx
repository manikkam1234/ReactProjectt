/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { Search, Download, ChevronLeft, ChevronRight, Building2, CreditCard, RefreshCw, Smartphone, DollarSign, Loader2 } from 'lucide-react';

const TransactionTable = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(7);
  const [totalPages, setTotalPages] = useState(1);

  // API configuration, i do have .env but pasted the linkes here it will help to run the project in just npm install and npm run dev
  const BASE_URL = 'http://64.227.189.27/wallet/api/v1/transaction_history';
  const SERVICE_ID = '111';
  const AUTH_TOKEN = 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VyX2lkIjoiMjgyMDUiLCJtb2JpbGUiOiI3MzU4MjIxMzU0IiwiYXBwX2lkIjoiNjAiLCJtaWQiOiIzNDgiLCJ0b2tlbiI6IjZjZjFhMzNhZDJkOGQyNjFkMWYwNDBiMWIwZGViMjc1IiwiZ3JvdXBJZCI6IjIxMDYxIiwiaXNzIjoiMjgyMDUifQ.ADopz72M1Z-eKpFXJd04RZvLxXHyJ8fFaT4HnzxxQCk';
  
  const API_HEADERS = {
    'Authorization': `Bearer ${AUTH_TOKEN}`,
    'Content-Type': 'application/json'
  };

  // Fetch transactions from API
  const fetchTransactions = async (page = 0) => {
    try {
      setLoading(true);
      setError(null);
      
      const url = `${BASE_URL}?service_id=${SERVICE_ID}&page=${page}`;
      
      const response = await fetch(url, {
        method: 'GET',
        headers: API_HEADERS,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
    
      if (result.status && result.data) {
        setTransactions(result.data);
        setCurrentPage(page);
        
        if (result.total_pages) {
          setTotalPages(result.total_pages);
        } else {
          // Estimate total pages (you may need to adjust this based on your API)
          setTotalPages(Math.max(1, page + (result.data.length >= 10 ? 2 : 1)));
        }
      } else {
        throw new Error(result.message || 'Invalid API response format');
      }
    } catch (err) {
      setError(err.message);
      console.error('Error fetching transactions:', err);
      
      // Fallback to sample data in case of error (for demo purposes)
      setTransactions([
        {
          user_id: 28205,
          service_ref_id: "NIPPYPG1754976050017508",
          transaction_id: "1754976051100448",
          amount: "1.00",
          wallet: { name: "INR" },
          status: "PENDING",
          created_date: "2025-08-12T10:50:51",
          updated_date: "2025-08-12T10:50:51"
        },
        {
          user_id: 28205,
          service_ref_id: "NIPPYPG1754917718153662",
          transaction_id: "1754917718881224",
          amount: "903.00",
          wallet: { name: "INR" },
          status: "PENDING",
          created_date: "2025-08-11T18:38:38",
          updated_date: "2025-08-11T18:38:38"
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Handle page change
  const handlePageChange = (page) => {
    if (page >= 0 && page < totalPages && page !== currentPage) {
      fetchTransactions(page);
    }
  };

  // Fetch data on component mount
  useEffect(() => {
    fetchTransactions();
  }, []);

  // Sample data based on your API response structure
  // const [transactions] = useState([
  //   {
  //     user_id: 28205,
  //     service_ref_id: "NIPPYPG1754976050017508",
  //     transaction_id: "1754976051100448",
  //     amount: "1.00",
  //     wallet: {
  //       name: "INR"
  //     },
  //     status: "PENDING",
  //     created_date: "2025-08-12T10:50:51",
  //     updated_date: "2025-08-12T10:50:51"
  //   },
  //   {
  //     user_id: 28205,
  //     service_ref_id: "NIPPYPG1754917718153662",
  //     transaction_id: "1754917718881224",
  //     amount: "903.00",
  //     wallet: {
  //       name: "INR"
  //     },
  //     status: "PENDING",
  //     created_date: "2025-08-11T18:38:38",
  //     updated_date: "2025-08-11T18:38:38"
  //   },
  //   {
  //     user_id: 28205,
  //     service_ref_id: "NIPPYPG1754917718153663",
  //     transaction_id: "1754917718881225",
  //     amount: "1,023.00",
  //     wallet: {
  //       name: "INR"
  //     },
  //     status: "SUCCESS",
  //     created_date: "2025-08-10T14:22:15",
  //     updated_date: "2025-08-10T14:22:15"
  //   },
  //   {
  //     user_id: 28205,
  //     service_ref_id: "NIPPYPG1754917718153664",
  //     transaction_id: "1754917718881226",
  //     amount: "1,06,023.00",
  //     wallet: {
  //       name: "INR"
  //     },
  //     status: "FAILED",
  //     created_date: "2025-08-09T09:15:30",
  //     updated_date: "2025-08-09T09:15:30"
  //   },
  //   {
  //     user_id: 28205,
  //     service_ref_id: "NIPPYPG1754917718153665",
  //     transaction_id: "1754917718881227",
  //     amount: "1,023.00",
  //     wallet: {
  //       name: "INR"
  //     },
  //     status: "FAILED",
  //     created_date: "2025-08-08T16:45:22",
  //     updated_date: "2025-08-08T16:45:22"
  //   }
  // ]);


  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const month = date.toLocaleString('en', { month: 'short' });
    const year = date.getFullYear();
    return `${day} ${month}, ${year}`;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'SUCCESS':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'FAILED':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getAccountIcon = (index) => {
    const icons = [
      <Building2 size={12} className="text-blue-600" />,
      <CreditCard size={12} className="text-purple-600" />,
      <RefreshCw size={12} className="text-green-600" />,
      <Smartphone size={12} className="text-orange-600" />,
      <DollarSign size={12} className="text-indigo-600" />
    ];
    return icons[index % icons.length];
  };

  return (
    <div className="max-w-7xl mx-auto p-6 bg-gray-50 min-h-screen">
      <div className="bg-white rounded-lg shadow-sm">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-semibold text-gray-900">Settlement History</h1>
            {loading && (
              <Loader2 className="h-5 w-5 animate-spin text-gray-500" />
            )}
          </div>
          <button 
            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 flex items-center gap-2"
            onClick={() => fetchTransactions(currentPage)}
            disabled={loading}
          >
            <Download size={16} />
            {loading ? 'Loading...' : 'Download statement'}
          </button>
        </div>

        {/* Search and Auto-settle info */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search"
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md w-64 focus:ring-2 focus:ring-green-500 focus:border-green-500"
              />
            </div>
          </div>
          
          <div className="bg-green-50 border border-green-200 rounded-md p-4 flex items-center justify-between">
            <div className="flex items-center gap-2 text-green-700">
              <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">!</span>
              </div>
              <span className="text-sm">Today's total collection will be auto-settled by 08:00AM, 23rd Oct'32 Tomorrow.</span>
            </div>
            <button className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 flex items-center gap-2">
              <span className="text-sm">⚡</span>
              Settle Now!
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          {error && (
            <div className="p-4 m-4 bg-red-50 border border-red-200 rounded-md">
              <p className="text-red-700 text-sm">
                Error loading transactions: {error}
                <button 
                  onClick={() => fetchTransactions(currentPage)} 
                  className="ml-2 text-red-800 underline hover:no-underline"
                >
                  Try again
                </button>
              </p>
            </div>
          )}
          
          {loading && !error && (
            <div className="flex items-center justify-center py-12">
              <div className="flex items-center gap-3 text-gray-500">
                <Loader2 className="h-6 w-6 animate-spin" />
                <span>Loading transactions...</span>
              </div>
            </div>
          )}
          
          {!loading && !error && transactions.length === 0 && (
            <div className="flex items-center justify-center py-12">
              <p className="text-gray-500">No transactions found.</p>
            </div>
          )}
          
          {!loading && transactions.length > 0 && (
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left py-3 px-6 text-sm font-medium text-gray-600">NAME</th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-gray-600">DATE & TIME</th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-gray-600">ACCOUNT</th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-gray-600">AMOUNT</th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-gray-600">STATUS</th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-gray-600">DETAILS</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((transaction, index) => (
                  <tr key={transaction.transaction_id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-6 text-sm text-gray-900">
                      User {transaction.user_id}
                    </td>
                    <td className="py-4 px-6 text-sm text-gray-700">
                      {formatDate(transaction.created_date)}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <span className="text-sm">From</span>
                        <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center">
                          {getAccountIcon(index)}
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-sm font-medium text-gray-900">
                      ₹{transaction.amount}
                    </td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium border ${getStatusColor(transaction.status)}`}>
                        {transaction.status === 'SUCCESS' ? 'Success' : 
                         transaction.status === 'FAILED' ? 'Failed' : 
                         'Pending'}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center py-6 border-t border-gray-200">
          <div className="flex items-center gap-2">
            <button className="p-2 text-gray-400 hover:text-gray-600">
              <ChevronLeft size={16} />
            </button>
            
            <button className="w-8 h-8 rounded text-sm text-gray-700 hover:bg-gray-100">1</button>
            <button className="w-8 h-8 rounded text-sm text-gray-700 hover:bg-gray-100">2</button>
            <span className="px-2 text-gray-500">...</span>
            <button className="w-8 h-8 rounded text-sm bg-green-600 text-white">{currentPage}</button>
            <button className="w-8 h-8 rounded text-sm text-gray-700 hover:bg-gray-100">8</button>
            
            <button className="p-2 text-gray-400 hover:text-gray-600">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionTable;