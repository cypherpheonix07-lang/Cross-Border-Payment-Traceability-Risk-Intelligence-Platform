import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor for global error handling
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.detail || error.message || 'An unexpected error occurred';
    console.error('API Error:', message);
    return Promise.reject(new Error(message));
  }
);

// ==================== AUDIT SERVICE ====================
export const auditApi = {
  getAuditLogs: (params) => api.get('/api/audit/logs', { params }),
  getImmutableLedger: (params) => api.get('/api/audit/ledger', { params }),
  appendAuditEntry: (data) => api.post('/api/audit/append', data),
};

// ==================== CATALOG SERVICE ====================
export const catalogApi = {
  getSchemas: () => api.get('/api/catalog/schemas'),
  getSchema: (id) => api.get(`/api/catalog/schemas/${id}`),
  registerSchema: (data) => api.post('/api/catalog/schemas', data),
  searchDataAssets: (params) => api.get('/api/catalog/search', { params }),
};

// ==================== ENRICHMENT SERVICE ====================
export const enrichmentApi = {
  enrichTransaction: (txId) => api.post(`/api/enrichment/enrich/${txId}`),
  getEnrichmentStatus: (txId) => api.get(`/api/enrichment/status/${txId}`),
  getEnrichedData: (txId) => api.get(`/api/enrichment/data/${txId}`),
};

// ==================== INGEST SERVICE ====================
export const ingestApi = {
  uploadFile: (formData) => api.post('/api/ingest/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  getIngestStatus: (jobId) => api.get(`/api/ingest/status/${jobId}`),
  getIngestJobs: () => api.get('/api/ingest/jobs'),
};

// ==================== POLICY SERVICE ====================
export const policyApi = {
  evaluatePolicy: (data) => api.post('/api/policy/evaluate', data),
  getPolicies: () => api.get('/api/policies'),
  createPolicy: (data) => api.post('/api/policies', data),
  simulatePolicy: (data) => api.post('/api/policy/simulate', data),
};

// ==================== PRIVACY SERVICE ====================
export const privacyApi = {
  getConsentList: (params) => api.get('/api/privacy/consents', { params }),
  updateConsent: (data) => api.put('/api/privacy/consents', data),
  submitSAR: (data) => api.post('/api/privacy/sar', data),
  getSARStatus: (sarId) => api.get(`/api/privacy/sar/${sarId}`),
  deletePersonalData: (subjectId) => api.delete(`/api/privacy/delete/${subjectId}`),
  exportGDPRData: (subjectId) => api.get(`/api/privacy/export/${subjectId}`),
};

// ==================== REPORTS SERVICE ====================
export const reportsApi = {
  scheduleReport: (data) => api.post('/api/reports/schedule', data),
  getScheduledReports: () => api.get('/api/reports/scheduled'),
  generateReport: (reportId) => api.post(`/api/reports/generate/${reportId}`),
  downloadReport: (reportId) => api.get(`/api/reports/download/${reportId}`, { responseType: 'blob' }),
};

// ==================== SANDBOX SERVICE ====================
export const sandboxApi = {
  createSandbox: (data) => api.post('/api/sandbox/create', data),
  getSandboxStatus: (sandboxId) => api.get(`/api/sandbox/status/${sandboxId}`),
  executeInSandbox: (sandboxId, code) => api.post(`/api/sandbox/execute/${sandboxId}`, { code }),
  deleteSandbox: (sandboxId) => api.delete(`/api/sandbox/${sandboxId}`),
};

// ==================== SECURITY SERVICE ====================
export const securityApi = {
  getSecureEnclaveStatus: () => api.get('/api/security/enclave/status'),
  encryptData: (data) => api.post('/api/security/enclave/encrypt', data),
  decryptData: (data) => api.post('/api/security/enclave/decrypt', data),
  getKeyInfo: () => api.get('/api/security/enclave/keys'),
};

// ==================== SIMULATION SERVICE ====================
export const simulationApi = {
  runChaosSimulation: (config) => api.post('/api/simulation/chaos', config),
  getSimulationStatus: (simId) => api.get(`/api/simulation/status/${simId}`),
  getSimulationResults: (simId) => api.get(`/api/simulation/results/${simId}`),
  runWorkflowSimulation: (config) => api.post('/api/simulation/workflow', config),
};

// ==================== EXPLAINABILITY SERVICE ====================
export const explainabilityApi = {
  getExplanation: (txId) => api.get(`/api/explain/${txId}`),
  getSHAPValues: (txId) => api.get(`/api/explain/shap/${txId}`),
  getCounterfactuals: (txId) => api.get(`/api/explain/counterfactuals/${txId}`),
};

// ==================== LINEAGE SERVICE ====================
export const lineageApi = {
  getTransactionLineage: (txId) => api.get(`/api/lineage/${txId}`),
  getEntityLineage: (entityId) => api.get(`/api/lineage/entity/${entityId}`),
  getFullLineageGraph: (params) => api.get('/api/lineage/graph', { params }),
};

// ==================== COUNTERFACTUALS SERVICE ====================
export const counterfactualsApi = {
  generateCounterfactuals: (txId, params) => api.post(`/api/counterfactuals/generate/${txId}`, params),
  getCounterfactual: (cfId) => api.get(`/api/counterfactuals/${cfId}`),
  compareCounterfactuals: (txId) => api.get(`/api/counterfactuals/compare/${txId}`),
};

// ==================== MULTI-TENANCY SERVICE ====================
export const tenancyApi = {
  getTenants: () => api.get('/api/tenants'),
  createTenant: (data) => api.post('/api/tenants', data),
  updateTenant: (tenantId, data) => api.put(`/api/tenants/${tenantId}`, data),
  deleteTenant: (tenantId) => api.delete(`/api/tenants/${tenantId}`),
  getTenantConfig: (tenantId) => api.get(`/api/tenants/${tenantId}/config`),
};

// ==================== DEFAULT EXPORT ====================
export default api;
