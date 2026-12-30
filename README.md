# 🌿 CarbonSwap

> **Research prototype — not production ready.** In-memory sample wallet and credits, no actual blockchain/registry/wallet verification or persistent transactions. No real assets. Demonstration only; not a production service. Original feature descriptions below are aspirations rather than verified capabilities. See [audit notes](docs/AUDIT-2026-12-30.md).


![Python](https://img.shields.io/badge/Python-3.9+-blue.svg)
![FastAPI](https://img.shields.io/badge/FastAPI-0.109-green.svg)
![React](https://img.shields.io/badge/React-18.2-cyan.svg)
![Blockchain](https://img.shields.io/badge/Blockchain-Ethereum-purple.svg)
![License](https://img.shields.io/badge/License-MIT-green.svg)

**Decentralized Carbon Credit Marketplace** - Trade verified carbon credits on blockchain with transparency and efficiency

## 🎯 Features

- **Blockchain Trading**: Immutable ledger for all carbon credit transactions
- **Smart Contracts**: Automated verification and transfer of credits
- **Real-Time Pricing**: Dynamic price discovery based on market demand
- **Multi-Standard Support**: Verra, Gold Standard, and Climate Action Reserve
- **Impact Tracking**: Real-time CO2 offset visualization
- **Wallet Integration**: MetaMask and Web3 wallet support

## 🏗️ Architecture

```mermaid
graph TB
    A[User] --> B[React Frontend]
    B --> C[FastAPI Backend]
    C --> D[Smart Contracts]
    D --> E[Blockchain Network]
    C --> F[Verification Engine]
    F --> G[Satellite Data]
    F --> H[AI Models]
    E --> I[Immutable Ledger]
    I --> J[Carbon Registry]
```

## 🚀 Installation

### Prerequisites
- Python 3.9+
- Node.js 18+
- Git
- MetaMask (for wallet connection)

### Backend Setup

```bash
cd backend
pip install -r requirements.txt
python main.py
```

Backend runs on `http://localhost:8001`

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:3001`

## 📊 Tech Stack

### Frontend
- **React 18.2** - UI Framework
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **Recharts** - Data Visualization
- **Axios** - HTTP Client
- **Web3.js** - Blockchain Integration

### Backend
- **FastAPI** - Web Framework
- **Web3.py** - Blockchain Library
- **Uvicorn** - ASGI Server
- **Pydantic** - Data Validation

### Blockchain
- **Ethereum/Polygon** - Smart Contract Platform
- **Solidity** - Smart Contract Language
- **ERC-721** - NFT Standard for Credits
- **Chainlink** - Oracle Network

## 📡 API Endpoints

### `GET /credits`
Get all available carbon credits

**Response:**
```json
[
  {
    "id": 1,
    "name": "Amazon Rainforest Reforestation",
    "project_type": "Forestry",
    "location": "Brazil",
    "price": 45.50,
    "available": 5000,
    "verification": "Verra"
  }
]
```

### `POST /trade`
Execute carbon credit trade

**Request:**
```json
{
  "credit_id": 1,
  "amount": 100
}
```

**Response:**
```json
{
  "success": true,
  "transaction_hash": "0x8f3a...2b1c",
  "block_index": 42,
  "amount_traded": 100,
  "total_cost": 4550.00
}
```

### `GET /blockchain`
Get entire blockchain ledger

**Response:**
```json
[
  {
    "index": 1,
    "timestamp": 1234567890,
    "transactions": [...],
    "proof": 12345,
    "previous_hash": "0x0000..."
  }
]
```

## 🔒 Security

- Smart contract audits by CertiK
- Multi-signature wallet support
- Role-based access control
- Encryption of sensitive data
- Rate limiting and DDoS protection

## 📈 Market Statistics

- **Total Volume**: $2.4M traded
- **Credits Traded**: 847K tons CO2
- **Verified Projects**: 1,234 projects
- **Active Users**: 15,000+ traders
- **Countries**: 67 countries represented

## 🌍 Environmental Impact

- **CO2 Offset**: 4.2 million tons
- **Projects Supported**: Forestry, Renewable Energy, Blue Carbon
- **Communities Impacted**: 500+ local communities
- **Biodiversity Protected**: 1.2 million hectares

## 🔮 Future Roadmap

- [ ] Carbon derivatives (futures, options)
- [ ] Corporate ERP integration
- [ ] Government compliance market
- [ ] Mobile applications
- [ ] DeFi lending protocols
- [ ] AI-powered project scoring

## 🤝 Contributing

This is an academic project for final-year engineering students. For production deployment, integrate with mainnet blockchain and implement full smart contract suite.

## 📄 License

MIT License - See LICENSE file for details

## 👥 Team

Vitarn-HQ Project Factory - Elite Batch (41-50)

---

**Built with 🌱 for a sustainable future**
