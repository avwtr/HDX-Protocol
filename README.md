# HDX Protocol - Heterodox Protocol

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Solidity](https://img.shields.io/badge/Solidity-0.8.28-blue.svg)](https://soliditylang.org/)
[![Hardhat](https://img.shields.io/badge/Hardhat-Enabled-green.svg)](https://hardhat.org/)

> A decentralized, modular infrastructure for scientific expression, provenance, and ownership

## 🌟 Overview

The Heterodox Protocol (HDX) is a decentralized infrastructure designed to support individual creators, curators, and labs in tracking scientific outputs, provenance, licensing, and reputation. It enables granular tracking of both objects (files, data, content) and activities (actions taken on or between those objects).

### 🎯 Core Principles

1. **Individual-first**: Support both open-ended and commercially oriented scientific work
2. **Granular tracking**: Capture detailed provenance of scientific objects and activities
3. **Decentralized**: No single point of failure or control
4. **Verifiable**: Cryptographic proof of ownership and provenance
5. **Modular**: Flexible architecture supporting various scientific workflows

## 🏗️ Architecture

### Core Smart Contracts

- **`ObjectRegistry.sol`** - Registration and management of scientific objects
- **`ActivityLog.sol`** - Logging of all scientific activities and actions
- **`LabRegistry.sol`** - Management of individual labs and their metadata
- **`ProvenanceGraph.sol`** - Graph-based tracking of object and activity relationships

### Data Models

#### Scientific Object
```solidity
struct ScientificObject {
    string objectId;
    string contentHash;
    address createdBy;
    address curatedBy;
    string originType;           // "upload", "external", "AI", "forked", "modified"
    string sourceLink;
    string license;
    string labContext;
    string timestamp;
    string environment;
    string authenticitySignature;
    string value;                // Open format payload field
    string parentObjectId;       // ID of the object this was derived from
    string modificationNotes;    // Description of changes made
    uint256 version;             // Version number
}
```

#### Scientific Activity
```solidity
struct Activity {
    string activityId;
    address performedBy;
    string action;
    string targetObject;
    string targetType;
    string value;
    string timestamp;
    string license;
    string authenticitySignature;
    string environment;
}
```

#### Lab
```solidity
struct Lab {
    string labId;
    address owner;
    string name;
    string description;
    string website;
    string location;
    string[] tags;
    string settings;
    uint256 reputationScore;
    uint256 createdAt;
    uint256 lastActive;
    bool isActive;
    uint256 objectCount;
    uint256 curationCount;
    string[] collaborators;
    string[] affiliations;
}
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/hdx-protocol.git
cd hdx-protocol

# Install dependencies
npm install

# Compile contracts
npx hardhat compile

# Start local blockchain
npx hardhat node

# Run comprehensive demo
npx hardhat run scripts/comprehensiveDemo.ts --network localhost
```

### Development

```bash
# Run tests
npx hardhat test

# Deploy to local network
npx hardhat run scripts/deployObjectRegistry.ts --network localhost

# Deploy to testnet
npx hardhat run scripts/deployObjectRegistry.ts --network sepolia
```

## 📚 Documentation

- [Protocol Whitepaper](./docs/protocol-whitepaper.md) - Original protocol whitepaper
- [Implementation Guide](./docs/implementation-guide.md) - Technical integration guide with code examples
- [Smart Contract API](./docs/contracts.md) - Detailed API reference
- [Deployment Guide](./docs/deployment.md) - Network deployment instructions

## 🔧 Configuration

### Environment Variables

Create a `.env` file:

```env
PRIVATE_KEY=your_private_key_here
INFURA_PROJECT_ID=your_infura_project_id
ETHERSCAN_API_KEY=your_etherscan_api_key
```

### Network Configuration

The protocol supports multiple networks:

- **Local Development**: `localhost`
- **Test Networks**: `sepolia`, `goerli`
- **Mainnet**: `ethereum`

## 🧪 Testing

```bash
# Run all tests
npm test

# Run specific test file
npx hardhat test test/ObjectRegistry.ts

# Run with coverage
npx hardhat coverage
```

## 📦 Deployment

### Local Development

```bash
# Deploy all contracts locally
npx hardhat run scripts/deployAll.ts --network localhost
```

### Test Networks

```bash
# Deploy to Sepolia testnet
npx hardhat run scripts/deployAll.ts --network sepolia
```

### Mainnet

```bash
# Deploy to Ethereum mainnet
npx hardhat run scripts/deployAll.ts --network mainnet
```

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](./CONTRIBUTING.md) for details.

### Development Workflow

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Style

- Follow Solidity style guide
- Use TypeScript for scripts and tests
- Include comprehensive documentation
- Write tests for all new features

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🏛️ Governance

The HDX Protocol is governed by the community. See [GOVERNANCE.md](./GOVERNANCE.md) for details on:

- Decision-making process
- Proposal submission
- Voting mechanisms
- Community roles

## 🔗 Links

- [Website](https://hdxprotocol.org)
- [Documentation](https://docs.hdxprotocol.org)
- [Discord](https://discord.gg/hdxprotocol)
- [Twitter](https://twitter.com/hdxprotocol)
- [Blog](https://blog.hdxprotocol.org)

## 🙏 Acknowledgments

- Ethereum Foundation for the blockchain infrastructure
- OpenZeppelin for secure smart contract libraries
- The scientific community for inspiration and feedback

## 📊 Project Status

- [x] Core smart contracts implemented
- [x] Basic testing framework
- [x] Documentation structure
- [ ] Frontend application
- [ ] Mobile SDK
- [ ] API gateway
- [ ] Governance implementation
- [ ] Mainnet deployment

## 🐛 Bug Reports

Please use the [GitHub Issues](https://github.com/your-username/hdx-protocol/issues) page to report bugs or request features.

## 💡 Ideas & Discussions

Join our [Discussions](https://github.com/your-username/hdx-protocol/discussions) to share ideas and participate in the community.

---

**Built with ❤️ for the scientific community**
