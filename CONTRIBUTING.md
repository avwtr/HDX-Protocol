# Contributing to HDX Protocol

Thank you for your interest in contributing to the HDX Protocol! This document provides guidelines and information for contributors.

## 🤝 How to Contribute

### Types of Contributions

We welcome various types of contributions:

- **Bug Reports**: Report issues you find
- **Feature Requests**: Suggest new features
- **Code Contributions**: Submit pull requests
- **Documentation**: Improve docs and examples
- **Testing**: Add tests or improve test coverage
- **Community**: Help with discussions and support

### Before You Start

1. **Read the Documentation**: Familiarize yourself with the [README](./README.md) and [whitepaper](./docs/whitepaper.md)
2. **Check Existing Issues**: Look for existing issues or discussions
3. **Join the Community**: Join our [Discord](https://discord.gg/hdxprotocol) for discussions

## 🚀 Development Setup

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Git
- Basic knowledge of Solidity and TypeScript

### Local Development

```bash
# Fork and clone the repository
git clone https://github.com/your-username/hdx-protocol.git
cd hdx-protocol

# Install dependencies
npm install

# Compile contracts
npx hardhat compile

# Run tests
npm test
```

## 📝 Code Style Guidelines

### Solidity

- Follow the [Solidity Style Guide](https://docs.soliditylang.org/en/v0.8.20/style-guide.html)
- Use meaningful variable and function names
- Add comprehensive NatSpec documentation
- Include events for important state changes

```solidity
/**
 * @title ObjectRegistry
 * @dev Registry for scientific objects with provenance tracking
 * @author HDX Protocol Team
 */
contract ObjectRegistry {
    /**
     * @dev Emitted when a new object is registered
     * @param objectId The unique identifier of the object
     * @param createdBy The address that created the object
     * @param contentHash The IPFS hash of the object content
     */
    event ObjectRegistered(
        string indexed objectId,
        address indexed createdBy,
        string contentHash
    );
    
    // ... rest of contract
}
```

### TypeScript

- Use TypeScript for all scripts and tests
- Follow ESLint configuration
- Use meaningful variable names
- Add JSDoc comments for complex functions

```typescript
/**
 * Deploys the ObjectRegistry contract
 * @param signer The signer to deploy with
 * @returns The deployed contract instance
 */
async function deployObjectRegistry(signer: Signer): Promise<ObjectRegistry> {
    const ObjectRegistry = await ethers.getContractFactory("ObjectRegistry");
    const contract = await ObjectRegistry.connect(signer).deploy();
    await contract.waitForDeployment();
    return contract;
}
```

## 🧪 Testing Guidelines

### Writing Tests

- Write tests for all new features
- Test both positive and negative cases
- Use descriptive test names
- Mock external dependencies

```typescript
describe("ObjectRegistry", function () {
    it("should register a new object successfully", async function () {
        const [owner] = await ethers.getSigners();
        const objectRegistry = await deployObjectRegistry(owner);
        
        const objectId = "test-object-1";
        const contentHash = "bafybeihvjwa6w4xtm5bw2j5v6m5bw2j5v6m5bw2j5v6m5bw2j5v6m5bw2j5";
        
        await expect(
            objectRegistry.registerObject(
                objectId,
                contentHash,
                "",
                "upload",
                "https://ipfs.io/ipfs/" + contentHash,
                "CC-BY-4.0",
                "test-lab",
                new Date().toISOString(),
                "public-global",
                "",
                "Test object",
                "",
                ""
            )
        ).to.emit(objectRegistry, "ObjectRegistered");
    });
});
```

### Running Tests

```bash
# Run all tests
npm test

# Run specific test file
npx hardhat test test/ObjectRegistry.ts

# Run with coverage
npx hardhat coverage

# Run gas optimization tests
npx hardhat test --gas
```

## 🔄 Pull Request Process

### Before Submitting

1. **Create a Feature Branch**: `git checkout -b feature/your-feature-name`
2. **Make Your Changes**: Follow the coding guidelines
3. **Add Tests**: Include tests for new functionality
4. **Update Documentation**: Update relevant docs
5. **Run Tests**: Ensure all tests pass
6. **Check Linting**: Run `npm run lint` and fix issues

### Pull Request Template

```markdown
## Description
Brief description of the changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Unit tests pass
- [ ] Integration tests pass
- [ ] Manual testing completed

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] Tests added/updated
- [ ] No breaking changes (or documented)

## Related Issues
Closes #(issue number)
```

### Review Process

1. **Automated Checks**: CI/CD will run tests and linting
2. **Code Review**: At least one maintainer must approve
3. **Discussion**: Address any feedback or questions
4. **Merge**: Once approved, your PR will be merged

## 🐛 Bug Reports

### Before Reporting

1. Check existing issues
2. Try to reproduce the bug
3. Check the documentation

### Bug Report Template

```markdown
## Bug Description
Clear description of the bug

## Steps to Reproduce
1. Step 1
2. Step 2
3. Step 3

## Expected Behavior
What should happen

## Actual Behavior
What actually happens

## Environment
- OS: [e.g., macOS, Windows, Linux]
- Node.js version: [e.g., 16.14.0]
- Hardhat version: [e.g., 2.12.0]

## Additional Information
Any other relevant information
```

## 💡 Feature Requests

### Before Requesting

1. Check if the feature already exists
2. Consider if it aligns with project goals
3. Think about implementation complexity

### Feature Request Template

```markdown
## Feature Description
Clear description of the requested feature

## Use Case
Why this feature is needed

## Proposed Implementation
How you think it could be implemented

## Alternatives Considered
Other approaches you've considered

## Additional Context
Any other relevant information
```

## 🏛️ Governance

### Decision Making

- **RFC Process**: Major changes require RFC (Request for Comments)
- **Community Discussion**: Use GitHub Discussions for proposals
- **Voting**: Community votes on major decisions
- **Maintainer Review**: Final approval by maintainers

### Roles

- **Maintainers**: Core team with merge rights
- **Contributors**: Community members who contribute code
- **Reviewers**: Community members who review PRs
- **Users**: Protocol users and stakeholders

## 📚 Resources

- [Protocol Whitepaper](./docs/whitepaper.md)
- [Smart Contract API](./docs/contracts.md)
- [Development Guide](./docs/development.md)
- [Discord Community](https://discord.gg/hdxprotocol)

## 🙏 Recognition

Contributors will be recognized in:
- GitHub contributors list
- Project documentation
- Release notes
- Community announcements

Thank you for contributing to the HDX Protocol! 🚀
