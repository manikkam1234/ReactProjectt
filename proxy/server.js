import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());

app.get("/transaction_history", async (req, res) => {
  const { service_id, page } = req.query;
  
  // Get the Authorization header from the incoming request
  const authHeader = req.headers.authorization;
  
  console.log("=== DEBUG INFO ===");
  console.log("Received request:");
  console.log("- service_id:", service_id);
  console.log("- page:", page);
  console.log("- authHeader:", authHeader);
  console.log("- Full headers:", req.headers);
  
  if (!authHeader) {
    console.log("❌ No Authorization header found");
    return res.status(400).json({ error: "Missing Authorization header" });
  }

  try {
    const targetUrl = `http://64.227.189.27/wallet/api/v1/transaction_history?service_id=111&page=0`;
    console.log("Making request to:", targetUrl);
    
    // Explicitly ensure Bearer token format
    const bearerToken = authHeader.startsWith('Bearer ') ? authHeader : `Bearer ${authHeader}`;
    
    const requestHeaders = {
      Authorization: bearerToken,  // Explicitly using bearerToken
      "Content-Type": "application/json",
      "User-Agent": "NodeJS-Proxy/1.0"
    };
    
    console.log("Request headers:", requestHeaders);
    console.log("🔑 Token being sent:", bearerToken.substring(0, 20) + "...");
    
    const response = await fetch(targetUrl, {
      method: "GET",
      headers: requestHeaders,
    });
    
    console.log("Response status:", response.status);
    console.log("Response headers:", Object.fromEntries(response.headers.entries()));
    
    const data = await response.json();
    console.log("Response data:", JSON.stringify(data, null, 2));
    
    // Forward the response
    res.status(response.status).json(data);
    
  } catch (err) {
    console.error("❌ Proxy Error:", err);
    console.error("Error details:", {
      message: err.message,
      stack: err.stack,
      code: err.code
    });
    res.status(500).json({ error: err.message, details: err.code });
  }
});

// Add a test endpoint to verify the proxy is working
app.get("/test", (req, res) => {
  res.json({ 
    message: "Proxy server is running", 
    timestamp: new Date().toISOString(),
    headers: req.headers 
  });
});

app.listen(3001, () => {
  console.log("🚀 Proxy server running at http://localhost:3001");
  console.log("Test endpoint: http://localhost:3001/test");
});