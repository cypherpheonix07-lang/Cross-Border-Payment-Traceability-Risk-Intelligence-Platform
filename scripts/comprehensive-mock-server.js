/**
 * scripts/comprehensive-mock-server.js
 * Comprehensive mock server for Kubera Trace frontend validation.
 * Supports all endpoints needed by the frontend with sample data.
 */

import http from 'http';
import { WebSocketServer } from 'ws';

const PORT = 8000;

// Sample data generation
const generateGraphData = () => {
  const nodes = [];
  const edges = [];
  
  // Generate sample nodes (accounts)
  const banks = ['HSBC', 'Chase', 'Deutsche Bank', 'UBS', 'Barclays', 'Citibank'];
  const countries = ['UK', 'USA', 'Germany', 'Switzerland', 'Hong Kong', 'Singapore'];
  
  for (let i = 1; i <= 50; i++) {
    nodes.push({
      id: `ACC_${i.toString().padStart(5, '0')}`,
      bank: banks[Math.floor(Math.random() * banks.length)],
      country: countries[Math.floor(Math.random() * countries.length)],
      risk: Math.random(),
      isNew: false
    });
  }
  
  // Generate sample edges (transactions)
  for (let i = 1; i <= 80; i++) {
    const fromIdx = Math.floor(Math.random() * 50);
    const toIdx = Math.floor(Math.random() * 50);
    if (fromIdx !== toIdx) {
      edges.push({
        id: `TX_${i.toString().padStart(5, '0')}`,
        from: nodes[fromIdx].id,
        to: nodes[toIdx].id,
        amount: Math.floor(Math.random() * 100000) + 1000,
        isNew: false
      });
    }
  }
  
  return { nodes, edges };
};

const generateTraceData = (txId) => {
  const path = [`ACC_00001`, `ACC_00015`, `ACC_00032`, `ACC_00048`];
  const edges = [`TX_00001`, `TX_00015`, `TX_00032`];
  
  return {
    path,
    edges,
    overall_risk: 0.78,
    reasons: [
      "High-velocity fund movement detected across multiple high-risk jurisdictions",
      "Layering pattern identified with 3 intermediate accounts",
      "Transaction amount exceeds historical baseline by 340%",
      "Endpoint countries include Russia and Cayman Islands"
    ]
  };
};

const server = http.createServer((req, res) => {
  // CORS Headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);

  // ============================================
  // TRACE ENDPOINTS
  // ============================================
  
  // Trace transaction path
  if (req.url.match(/^\/trace\/tx\/.+/)) {
    const txId = req.url.split('/').pop();
    const traceData = generateTraceData(txId);
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(traceData));
    return;
  }

  // ============================================
  // GRAPH ENDPOINTS
  // ============================================
  
  // Get full graph data
  if (req.url === '/graph/data') {
    const graphData = generateGraphData();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(graphData));
    return;
  }

  // Clustering Endpoint
  if (req.url.startsWith('/graph/cluster')) {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      status: 'success',
      clusters: [
        { id: 'cluster:bank:HSBC', size: 12, risk: 0.2 },
        { id: 'cluster:country:Russia', size: 8, risk: 0.8 },
        { id: 'cluster:country:Switzerland', size: 15, risk: 0.45 },
        { id: 'cluster:bank:Deutsche Bank', size: 10, risk: 0.35 }
      ]
    }));
    return;
  }

  // ============================================
  // EXPLAIN ENDPOINTS (SHAP/XAI)
  // ============================================
  
  if (req.url.startsWith('/explain/tx/')) {
    const txId = req.url.split('/').pop();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      tx_id: txId,
      overall_risk: 0.85,
      natural_language: `Transaction ${txId} shows indicators of structured layering across high-risk corridors. The pattern suggests potential money laundering activity with 3-hop intermediary structure.`,
      features: [
        { name: "Hop Velocity", importance: 0.62 },
        { name: "Jurisdiction Risk", importance: 0.28 },
        { name: "Amount Anomaly", importance: 0.15 },
        { name: "Historical Baseline", importance: -0.12 }
      ]
    }));
    return;
  }

  // ============================================
  // SCENARIO SIMULATOR ENDPOINTS
  // ============================================
  
  if (req.url === '/simulate/scenario' && req.method === 'POST') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      status: 'success',
      csv: "account_id,amount,bank,country,timestamp\nMULE_1,50000,BankX,UK,2026-02-15T10:00:00Z\nMULE_2,49000,BankY,Switzerland,2026-02-15T11:00:00Z\nMULE_3,75000,BankZ,Russia,2026-02-15T12:00:00Z"
    }));
    return;
  }

  // ============================================
  // UPLOAD/INGEST ENDPOINTS
  // ============================================
  
  if (req.url === '/ingest/csv' && req.method === 'POST') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      total_records: 1540,
      unique_accounts: 842,
      time_elapsed: "0.8s",
      status: 'success'
    }));
    return;
  }

  // ============================================
  // EXPORT ENDPOINTS
  // ============================================
  
  if (req.url.startsWith('/export/path')) {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ 
      downloadUrl: '/mock/download/report.pdf',
      expiresIn: 3600
    }));
    return;
  }

  // ============================================
  // SSE ENDPOINTS (Real-time)
  // ============================================
  
  if (req.url === '/sse/graph') {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive'
    });

    console.log('SSE: Client connected');

    const sendEvent = (type, payload) => {
      res.write(`data: ${JSON.stringify({ type, payload })}\n\n`);
    };

    // Send initial data
    sendEvent('connected', { message: 'SSE stream active' });

    // Periodic mock events
    const interval = setInterval(() => {
      const isNode = Math.random() > 0.5;
      if (isNode) {
        const banks = ['HSBC', 'Chase', 'Deutsche Bank', 'UBS'];
        const countries = ['UK', 'USA', 'Germany', 'Switzerland'];
        sendEvent('node_created', {
          id: `ACC_${Math.floor(Math.random() * 90000)}`,
          bank: banks[Math.floor(Math.random() * banks.length)],
          country: countries[Math.floor(Math.random() * countries.length)],
          risk: Math.random()
        });
      } else {
        sendEvent('edge_created', {
          from: `ACC_${Math.floor(Math.random() * 50)}`,
          to: `ACC_${Math.floor(Math.random() * 50)}`,
          tx_id: `TX_${Math.floor(Math.random() * 90000)}`,
          amount: Math.floor(Math.random() * 50000)
        });
      }
    }, 5000);

    req.on('close', () => {
      clearInterval(interval);
      console.log('SSE: Client disconnected');
    });
    return;
  }

  // ============================================
  // CASES ENDPOINTS
  // ============================================
  
  if (req.url === '/cases') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      cases: [
        { id: 'CASE_001', title: 'Suspicious Wire Transfer', status: 'open', risk: 'high', created: '2026-02-10' },
        { id: 'CASE_002', title: 'Layering Pattern Detected', status: 'investigating', risk: 'medium', created: '2026-02-12' },
        { id: 'CASE_003', title: 'High-Risk Country Transfer', status: 'open', risk: 'high', created: '2026-02-14' }
      ]
    }));
    return;
  }

  // ============================================
  // RISK ANALYTICS ENDPOINTS
  // ============================================
  
  if (req.url === '/analytics/risk') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      totalTransactions: 1284,
      totalAccounts: 842,
      suspiciousPaths: 24,
      activeCountries: 156,
      riskDistribution: {
        high: 15,
        medium: 35,
        low: 50
      },
      trends: [
        { date: '2026-02-01', transactions: 120 },
        { date: '2026-02-02', transactions: 145 },
        { date: '2026-02-03', transactions: 132 },
        { date: '2026-02-04', transactions: 178 },
        { date: '2026-02-05', transactions: 156 }
      ]
    }));
    return;
  }

  // ============================================
  // POLICY SIMULATOR ENDPOINTS
  // ============================================
  
  if (req.url === '/policy/simulate' && req.method === 'POST') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      status: 'success',
      impact: {
        flaggedTransactions: 234,
        falsePositiveRate: 0.12,
        estimatedInvestigations: 45
      }
    }));
    return;
  }

  // ============================================
  // HEALTH CHECK
  // ============================================
  
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'healthy', timestamp: new Date().toISOString() }));
    return;
  }

  // Default Fallback
  res.writeHead(404);
  res.end(JSON.stringify({ error: 'Endpoint not found', path: req.url }));
});

// WebSocket Server for Collaboration
const wss = new WebSocketServer({ server });
const clients = new Set();

wss.on('connection', (ws) => {
  clients.add(ws);
  console.log('WS: Analyst connected');

  ws.on('message', (message) => {
    try {
      const data = JSON.parse(message);
      // Broadcast to all other analysts
      clients.forEach(client => {
        if (client !== ws && client.readyState === 1) {
          client.send(JSON.stringify(data));
        }
      });
    } catch (e) {
      console.error('WS: Invalid message', e);
    }
  });

  ws.on('close', () => {
    clients.delete(ws);
    console.log('WS: Analyst disconnected');
  });
});

server.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════════════════╗
║     KUBERA COMPREHENSIVE MOCK SERVER                      ║
║     Running at http://localhost:${PORT}                      ║
╠═══════════════════════════════════════════════════════════╣
║  Available Endpoints:                                     ║
║  - GET  /health                    Health check           ║
║  - GET  /graph/data                 Full graph data        ║
║  - GET  /graph/cluster              Cluster data          ║
║  - GET  /trace/tx/:id               Trace path             ║
║  - GET  /explain/tx/:id            SHAP explainability    ║
║  - POST /simulate/scenario          Scenario simulation    ║
║  - POST /ingest/csv                 CSV upload            ║
║  - GET  /export/path                Export path            ║
║  - GET  /sse/graph                  Server-Sent Events    ║
║  - GET  /cases                      Cases list             ║
║  - GET  /analytics/risk             Risk analytics        ║
║  - POST /policy/simulate            Policy simulation      ║
║  - WS   ws://localhost:${PORT}      WebSocket (Collab)    ║
╚═══════════════════════════════════════════════════════════╝
  `);
});
