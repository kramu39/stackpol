# StackPoll - Decentralized On-Chain Polling Contract

![StackPoll](https://img.shields.io/badge/Stacks-Smart_Contract-blue) ![License](https://img.shields.io/badge/License-MIT-green) ![Status](https://img.shields.io/badge/Status-Production-brightgreen)

## 📋 Overview

StackPoll is a fully permissionless, decentralized polling system built on the [Stacks blockchain](https://stacks.co). It enables anyone to create polls, vote on them, and track results entirely on-chain. With no centralized authority, StackPoll offers transparent, secure, and censorship-resistant voting for DAOs, communities, and public opinion gathering.

### Key Features

✅ **Fully Decentralized** - No gatekeepers or central authority  
✅ **Permissionless** - Anyone can create polls and vote  
✅ **On-Chain Transparent** - All data immutable on the blockchain  
✅ **Vote Tracking** - Prevent duplicate votes from the same address  
✅ **Flexible Options** - Support 2-6 options per poll  
✅ **Read-Only Functions** - Query polls and results anytime  

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ and **npm**
- **[Clarinet](https://github.com/hirosystems/clarinet)** - Stacks smart contract development toolkit
- Basic understanding of [Clarity](https://docs.stacks.co/clarity) (optional)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd contract

# Install dependencies
npm install

# Verify the contract compiles
clarinet check

# Run the test suite
npm test
```

---

## 📦 Deployment

### Testnet Deployment
**Network:** Testnet  
**RPC Address:** https://api.testnet.hiro.so  
**Fee Rate:** 10 sats/byte

Deploy using the encrypted mnemonic in `settings/Testnet.toml`:

```bash
clarinet deployments generate testnet
clarinet deployments apply testnet
```

### Mainnet Deployment
**Network:** Mainnet  
**RPC Address:** https://api.hiro.so  
**Fee Rate:** 10 sats/byte

Deploy using the encrypted mnemonic in `settings/Mainnet.toml`:

```bash
clarinet deployments generate mainnet
clarinet deployments apply mainnet
```

### Encrypting Your Mnemonic

To keep your seed phrase secure, encrypt it before storing in TOML files:

```bash
clarinet deployments encrypt
# Enter your seed phrase and a secure password
```

---

## 📚 API Reference

### Public Functions

#### `create-poll`

Create a new poll with a question and answer options.

**Parameters:**
- `question: (string-ascii 200)` - The poll question
- `options: (list 6 (string-ascii 100))` - Answer options (2-6 required)

**Returns:** `(ok uint)` - Poll ID on success, or error code

**Example:**
```clarity
(create-poll 
  "What is your favorite programming language?"
  (list "TypeScript" "Python" "Rust" "Clarity")
)
```

**Errors:**
- `err-empty-question (100)` - Question cannot be empty
- `err-invalid-options (101)` - Must provide 2-6 options
- `err-empty-option (102)` - All options must be non-empty

---

#### `vote`

Cast a vote on a specific poll option.

**Parameters:**
- `poll-id: uint` - The poll to vote on
- `option-index: uint` - The zero-indexed option to vote for

**Returns:** `(ok bool)` - Returns `true` on success, or error code

**Example:**
```clarity
(vote u1 u0)  ;; Vote for option 0 on poll 1
```

**Errors:**
- `err-poll-not-found (103)` - Poll doesn't exist
- `err-invalid-option-index (104)` - Option doesn't exist in poll
- `err-already-voted (105)` - User has already voted on this poll

---

### Read-Only Functions

#### `get-poll`

Retrieve poll data including question and options.

**Parameters:**
- `poll-id: uint` - Poll ID to retrieve

**Returns:** Poll tuple with `creator`, `question`, `options`, `created-at`

---

#### `get-vote-counts`

Get vote counts for all options in a poll.

**Parameters:**
- `poll-id: uint` - Poll ID

**Returns:** `(ok (list 6 uint))` - Vote counts as a 6-element list

---

#### `has-voted`

Check if a user has voted on a poll.

**Parameters:**
- `poll-id: uint` - Poll ID
- `user: principal` - User address to check

**Returns:** `bool` - `true` if user has voted, `false` otherwise

---

#### `get-user-vote`

Get which option a user voted for.

**Parameters:**
- `poll-id: uint` - Poll ID
- `user: principal` - User address

**Returns:** `(optional uint)` - Option index, or `none` if not voted

---

#### `get-poll-summary`

Get a summary of poll statistics.

**Parameters:**
- `poll-id: uint` - Poll ID

**Returns:** Poll summary with ID, question, creator, timestamp, total votes, and option count

---

#### `get-total-polls`

Get the total number of polls created.

**Returns:** `uint` - Total poll count

---

#### `get-next-poll-id`

Get the ID that the next poll will have.

**Returns:** `uint` - Next poll ID

---

## 🧪 Testing

StackPoll includes comprehensive unit tests covering all functionality.

### Run All Tests

```bash
npm test
```

### Run Tests in Watch Mode

```bash
npm run test:watch
```

### Generate Coverage Report

```bash
npm run test:report
```

### Test Coverage

The test suite (`tests/stackpol.test.ts`) includes:

- **Poll Creation Tests** - Valid/invalid inputs, option validation
- **Voting Tests** - Vote casting, duplicate prevention, validation
- **Read-Only Function Tests** - Data retrieval and queries
- **Integration Tests** - Full workflows combining multiple operations

---

## 💡 Usage Examples

### JavaScript/TypeScript (Using Clarinet SDK)

```javascript
import { Cl } from "@stacks/transactions";

// Create a poll
const createTx = Cl.contractCall(
  "SP...",
  "stackpol",
  "create-poll",
  [
    Cl.stringAscii("Should we adopt Bitcoin L2?"),
    Cl.list([
      Cl.stringAscii("Yes"),
      Cl.stringAscii("No"),
      Cl.stringAscii("Abstain"),
    ]),
  ],
  deployerAddress
);

// Cast a vote
const voteTx = Cl.contractCall(
  "SP...",
  "stackpol",
  "vote",
  [Cl.uint(1), Cl.uint(0)],
  voterAddress
);
```

### Clarity REPL

```bash
clarinet console

>> (contract-call? .stackpol create-poll "Best blockchain?" (list "Stacks" "Bitcoin"))
(ok u1)

>> (contract-call? .stackpol vote u1 u0)
(ok true)

>> (contract-call? .stackpol get-poll u1)
(some {created-at: 1234, creator: SP..., options: ("Stacks" "Bitcoin"), question: "Best blockchain?"})

>> (contract-call? .stackpol has-voted u1 tx-sender)
true
```

---

## 📊 Data Structure

The contract maintains three primary data structures:

### `polls` Map
Stores poll data indexed by poll ID.

```clarity
{
  creator: principal,      ;; Poll creator's address
  question: (string-ascii 200),
  options: (list 6 (string-ascii 100)),
  created-at: uint        ;; Block height when created
}
```

### `votes` Map
Tracks which users voted on which polls.

```clarity
Key: { poll-id: uint, voter: principal }
Value: uint             ;; Option index they voted for
```

### `vote-counts` Map
Maintains vote count for each option.

```clarity
Key: { poll-id: uint, option-index: uint }
Value: uint            ;; Number of votes
```

---

## 🔒 Security Considerations

### One Vote Per User
- Users can only vote once per poll
- Enforced by checking the `votes` map
- Vote is immutable after casting

### Input Validation
- Questions must be non-empty (max 200 chars)
- Options must be 2-6 and non-empty (max 100 chars each)
- Option indices are validated against poll data

### Read-Only Safety
- Read-only functions cannot modify state
- Safe for querying from external applications

### Future Enhancements
- Time-limited polls with end blocks
- Weighted voting (voting power based on token holdings)
- Multi-choice voting
- Private voting with commit-reveal schemes

---

## 🏗️ Project Structure

```
contract/
├── Clarinet.toml              # Project configuration
├── package.json               # Node.js dependencies
├── tsconfig.json              # TypeScript configuration
├── vitest.config.ts           # Test framework config
├── contracts/
│   └── stackpol.clar         # Main smart contract
├── tests/
│   └── stackpol.test.ts      # Comprehensive test suite
└── settings/
    ├── Devnet.toml           # Local development config
    ├── Testnet.toml          # Testnet deployment config
    └── Mainnet.toml          # Mainnet deployment config
```

---

## 🤝 Contributing

We welcome contributions! Here's how to get involved:

### Setup Development Environment

```bash
# Clone repo
git clone <repository-url>
cd contract

# Install dependencies
npm install

# Verify setup
clarinet check
npm test
```

### Development Workflow

1. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes**
   - Update `.clar` contract files as needed
   - Add/update tests in `tests/`.
   - Update documentation

3. **Test thoroughly**
   ```bash
   clarinet check      # Verify contract syntax
   npm test           # Run all tests
   npm run test:report # Generate coverage
   ```

4. **Submit a pull request**
   - Clear description of changes
   - Passing all tests
   - Updated docs

### Code Guidelines

- **Clarity Style**
  - Use meaningful variable names
  - Include comments for complex logic
  - Follow [Clarity best practices](https://docs.stacks.co/clarity)

- **Testing Requirements**
  - All new functions must have tests
  - Edge cases should be covered
  - Tests must pass locally before PR submission

- **Documentation**
  - Update README for new features
  - Include JSDoc-style comments in code
  - Document error codes

---

## 🐛 Troubleshooting

### Contract Check Fails

```bash
# Clear cache and try again
rm -rf .cache
clarinet check
```

### Tests Failing Locally

```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Clear vitest cache
npx vitest --clearCache

# Run tests
npm test
```

### Deployment Issues

1. **Check network connection**
   ```bash
   ping api.hiro.so                    # Mainnet
   ping api.testnet.hiro.so           # Testnet
   ```

2. **Verify encrypted mnemonic is correct**
   ```bash
   clarinet deployments encrypt
   ```

3. **Check sufficient balance for fees**
   - Ensure deployer account has STX for gas

---

## 📖 Learning Resources

### Stacks & Clarity Documentation
- [Stacks Documentation](https://docs.stacks.co)
- [Clarity Language Reference](https://docs.stacks.co/clarity)
- [Smart Contracts Guide](https://docs.stacks.co/smart-contracts)

### Clarinet Documentation
- [Clarinet GitHub](https://github.com/hirosystems/clarinet)
- [Clarinet Documentation](https://docs.hiro.so/stacks/clarinet-js-sdk)

### Community Resources
- [Stacks Discord](https://discord.gg/stacks)
- [Stacks Forum](https://forum.stacks.org)
- [Clarity Examples](https://github.com/hirosystems/clarity-examples)

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 🙋 Support & Questions

- **Found a bug?** Open an [Issue](https://github.com/your-org/stackpol/issues)
- **Have a feature request?** Create a [Discussion](https://github.com/your-org/stackpol/discussions)
- **Need help?** Check our [Wiki](https://github.com/your-org/stackpol/wiki) or ask in the Stacks Discord

---

## 📈 Roadmap

- [ ] Time-limited polls with deadline blocks
- [ ] Token-weighted voting
- [ ] Poll categories and discovery
- [ ] Emergency pause mechanism
- [ ] Poll metadata and rich descriptions
- [ ] Community voting on contract upgrades

---

## ✨ Acknowledgments

Built on the [Stacks L2 for Bitcoin](https://stacks.co) with [Clarinet](https://github.com/hirosystems/clarinet).

---

**Last Updated:** February 2026  
**Maintained By:** StackPol Team
