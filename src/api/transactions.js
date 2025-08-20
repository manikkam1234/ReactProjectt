import client from "../utils/client.js";

export function getTransactionHistory({ serviceId = 111, page = 0 }) {
  return client
    .get(`/transaction_history`, { 
      params: { 
        service_id: serviceId, 
        page 
      }
    })
    .then(res => res.data)
    .catch(error => {
      throw new Error(error.response?.data?.message || 'Failed to fetch transactions');
    });
}