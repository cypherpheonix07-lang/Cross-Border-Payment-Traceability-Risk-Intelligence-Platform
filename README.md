# KUBERA TRACE: Cross-Border Payment Intelligence Platform

> **Enterprise-grade financial forensics powered by Graph Neural Networks and immutable governance.**

## Platform Overview

Kubera Trace is a multi-tenant, ML-driven platform for real-time cross-border payment traceability, risk assessment, and regulatory compliance. Built for Tier-1 financial institutions and global regulators.

### Core Capabilities

- 🔍 **Path Intelligence**: Neo4j-powered graph traversal with GNN risk scoring
- 🛡️ **Multi-Tenant Isolation**: Row-level security with cryptographic audit trails
- ⚡ **Real-Time Ingestion**: Kafka-based streaming pipeline (10k+ TPS)
- 🧠 **Explainable AI**: SHAP-based feature attribution and counterfactual analysis
- 📊 **Executive Dashboards**: Real-time telemetry and automated compliance reporting
- 🔐 **Privacy-First**: GDPR workflows, consent management, and confidential compute

## Quick Start

### Prerequisites
- Node.js 20+
- Python 3.11+
- Docker & Docker Compose
- pnpm (recommended)

### Installation

```bash
# Clone repository
git clone <repository-url>
cd "Cross-Border Payment Traceability & Risk Intelligence Platform"

# Install dependencies
pnpm install
pip install -r requirements.txt

# Start infrastructure
docker-compose -f scripts/local-kafka-docker-compose.yml up -d

# Launch platform mock server
node scripts/mock-platform-server.js &

# Start frontend
pnpm dev
```

Visit `http://localhost:5173` to access the Investigator Workspace.

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    KUBERA TRACE PLATFORM                     │
├─────────────────────────────────────────────────────────────┤
│  Frontend (React + Vite)                                     │
│  ├─ Investigator Workspace                                   │
│  ├─ Executive Dashboard                                      │
│  ├─ Policy Simulator Lab                                     │
│  └─ Forensics Portal (Cross-Tenant)                          │
├─────────────────────────────────────────────────────────────┤
│  API Gateway (Rate Limiting + Metering)                      │
├─────────────────────────────────────────────────────────────┤
│  Backend Services (FastAPI)                                  │
│  ├─ Multi-Tenancy Middleware                                 │
│  ├─ Kafka Consumer (Ingestion)                               │
│  ├─ Data Lineage Tracker                                     │
│  ├─ Policy Engine (OPA)                                      │
│  ├─ Enrichment Hub (Sanctions/PEP)                           │
│  └─ Report Scheduler                                         │
├─────────────────────────────────────────────────────────────┤
│  ML Services                                                 │
│  ├─ GNN Path Risk Scoring                                    │
│  ├─ Model Serving (FastAPI)                                  │
│  ├─ Explainability Engine (SHAP)                             │
│  └─ Counterfactual Generator                                 │
├─────────────────────────────────────────────────────────────┤
│  Data Layer                                                  │
│  ├─ PostgreSQL (Metadata + Audit)                            │
│  ├─ Neo4j (Graph Intelligence)                               │
│  ├─ Redis (Rate Limiting + Cache)                            │
│  └─ Kafka (Event Streaming)                                  │
└─────────────────────────────────────────────────────────────┘
```

## SDK Integration

### JavaScript (Browser)
```javascript
import KuberaSDK from './sdk/kubera-sdk';

const kubera = new KuberaSDK({ tenantId: 'BANK_001' });
const trace = await kubera.traceTx('TX_12345');
```

### Python (Server)
```python
from kubera_sdk import KuberaClient

client = KuberaClient(tenant_id="BANK_001")
result = client.trace_transaction("TX_12345")
```

## Key Features

### Phase 3: Enterprise Evolution
- ✅ Multi-tenant command plane
- ✅ Immutable audit ledger (SHA-256 chained)
- ✅ GNN-based path risk prediction
- ✅ Real-time collaboration (WebSocket)
- ✅ Billing & plan management

### Phase 4: Advanced Ecosystem
- ✅ JS/Python SDK for partner integrations
- ✅ GDPR compliance workflows (SAR/Deletion)
- ✅ Policy backtesting simulator
- ✅ Counterfactual risk mitigation
- ✅ Automated threat modeling
- ✅ Synthetic data factory
- ✅ Performance stress testing (Locust)
- ✅ Cross-tenant forensics portal

## Testing & Validation

```bash
# Backend unit tests
pytest backend/tests/test_ecosystem.py

# Frontend unit tests
npm run test:unit

# E2E tests
npm run cypress:run

# Load testing
npm run loadtest

# Generate threat model
python scripts/threat_model/generate_report.py
```

## Compliance & Security

- **FATF Alignment**: See `docs/compliance/FATF-mapping.md`
- **SOC2 Readiness**: Auto-generated via `docs/compliance/soc2_checklist_generator.py`
- **Disaster Recovery**: 15-minute RTO documented in `docs/dr_playbook.md`
- **Audit Trail**: 100% immutable, cryptographically verified

## Deployment

### Local Development
```bash
./scripts/dev-setup.sh
pnpm dev
```

### Production (Kubernetes)
```bash
helm install kubera-trace ./helm/kubera-chart \
  --set global.tenantIsolation=true \
  --set backend.replicaCount=3
```

## Documentation

- [Enterprise README](./README-enterprise.md)
- [SDK Documentation](./docs/sdk/README.md)
- [Secure Enclave Architecture](./docs/security/secure_enclave.md)
- [Operations Checklist](./OPERATIONS_CHECKLIST.md)
- [Advanced Ecosystem Prompt](./ADVANCED_ECOSYSTEM_PROMPT.md)

## Contributing

This is an enterprise platform. For contribution guidelines, please contact the platform team.

## License

Proprietary - All Rights Reserved

---

**Built with**: React, FastAPI, Neo4j, Kafka, PyTorch, Auth0, Prometheus, Grafana
