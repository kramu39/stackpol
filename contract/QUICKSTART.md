# StackPoll Quick Start Guide

**New to StackPoll? Start here!** 🚀

This guide will get you up and running with StackPoll in **5 minutes**.

---

## ⚡ The 5-Minute Setup

### Step 1: Clone the Repository
```bash
git clone https://github.com/your-org/stackpol.git
cd stackpol/contract
```

### Step 2: Install Tools
You need [Node.js](https://nodejs.org) and [Clarinet](https://github.com/hirosystems/clarinet):

```bash
# Check if you have Node.js (v18+)
node --version

# Install Clarinet (if not already installed)
npm install -g clarinet
```

### Step 3: Install Project Dependencies
```bash
npm install
```

### Step 4: Verify Everything Works
```bash
# Check the contract compiles
clarinet check

# Run tests
npm test
```

**✅ You're done! The contract is ready to use.**

---

## 🎯 Next Steps

Choose what you want to do:

### Option A: Learn How It Works
Read [README.md](./README.md) to understand:
- What StackPoll does
- How to create polls
- How to vote
- How to query results

### Option B: Deploy to Testnet
Follow [DEPLOYMENT.md](./DEPLOYMENT.md) to:
- Set up your account
- Deploy to testnet
- Test on-chain

### Option C: Start Contributing
Check [CONTRIBUTING.md](./CONTRIBUTING.md) to:
- Add new features
- Fix bugs
- Improve docs

---

## 🔍 Common Tasks

### Create a Poll (In Tests)
```typescript
// In tests/stackpol.test.ts
const block = simnet.mineBlock([
  Cl.contractCall(
    "ST1PQHQKV0RGJ4Z501XRCZZSB45WE7HYDZT5M6B1G.stackpol",
    "create-poll",
    [
      Cl.stringAscii("What's your favorite color?"),
      Cl.list([
        Cl.stringAscii("Red"),
        Cl.stringAscii("Blue"),
        Cl.stringAscii("Green"),
      ]),
    ],
    deployer
  ),
]);
```

### Vote on a Poll
```typescript
const voteBlock = simnet.mineBlock([
  Cl.contractCall(
    "ST1PQHQKV0RGJ4Z501XRCZZSB45WE7HYDZT5M6B1G.stackpol",
    "vote",
    [Cl.uint(1), Cl.uint(0)],  // Poll 1, vote for option 0
    userAddress
  ),
]);
```

### Check Results
```typescript
const results = simnet.callReadOnlyFn(
  "ST1PQHQKV0RGJ4Z501XRCZZSB45WE7HYDZT5M6B1G.stackpol",
  "get-vote-counts",
  [Cl.uint(1)],
  deployer
);
```

### Run Tests for This
```bash
npm test
npm run test:watch    # Auto-rerun on changes
npm run test:report   # With coverage info
```

---

## 📚 Understanding the Code

### Source Files

```
📁 contracts/
   └── stackpol.clar  ← The smart contract (main logic)

📁 tests/
   └── stackpol.test.ts  ← Test cases (verify it works)

📁 settings/
   ├── Devnet.toml   ← Local testing config
   ├── Testnet.toml  ← Public testnet config
   └── Mainnet.toml  ← Production network config
```

### Contract Basics

The contract has:

**Public Functions** (anyone can call):
- `create-poll` - Create a new poll
- `vote` - Vote on a poll option

**Read-Only Functions** (just look, don't change):
- `get-poll` - View poll details
- `get-vote-counts` - See voting results
- `has-voted` - Check if someone voted
- `get-user-vote` - See what someone voted for

**Error Codes to Know**:
- `err-empty-question (100)` - Question was blank
- `err-invalid-options (101)` - Wrong number of options
- `err-already-voted (105)` - User voted twice

---

## 🧪 Running Tests the Easy Way

```bash
# Run all tests once
npm test

# Keep tests running, auto-rerun on changes
npm run test:watch

# Get coverage report
npm run test:report
```

Test results show:
- ✅ What passed
- ❌ What failed
- 📊 Code coverage percentage

---

## 🚀 Next Level: Deploying

Once you understand the basics:

1. **Test locally first** (you did this!)
2. **Review [DEPLOYMENT.md](./DEPLOYMENT.md)**
3. **Deploy to Testnet** for free testing
4. **Test on-chain** with real transactions
5. **Deploy to Mainnet** when ready

---

## 🤔 Stuck? Need Help?

### Check These Resources

1. **README.md** - Full documentation
2. **DEPLOYMENT.md** - Deployment steps
3. **CONTRIBUTING.md** - How to contribute
4. **Clarity Docs** - [Official language reference](https://docs.stacks.co/clarity)

### Ask the Community

- **Discord:** https://discord.gg/stacks
- **Forum:** https://forum.stacks.org
- **Issues:** GitHub Issues for bugs
- **Discussions:** GitHub Discussions for questions

---

## 💡 Pro Tips

### Tip 1: Interactive Testing
```bash
# Launch Clarinet REPL for manual testing
clarinet console

# Example commands:
(contract-call? .stackpol get-total-polls)
(contract-call? .stackpol create-poll "Test?" (list "A" "B"))
```

### Tip 2: Watch Mode for Development
```bash
# Auto-run tests on any file change
npm run test:watch
```

### Tip 3: Read Test Examples
The tests in `tests/stackpol.test.ts` are great examples!
Look at them to understand:
- How to call functions
- How to check results
- How to test error cases

---

## ✨ You Now Know

- ✅ What StackPoll is
- ✅ How to set up locally
- ✅ How to run tests
- ✅ Where the code is
- ✅ How to deploy
- ✅ Where to get help

---

## 🎓 Learning Path

**Beginner** → Read this guide  
**Intermediate** → Study [README.md](./README.md)  
**Advanced** → Check [CONTRIBUTING.md](./CONTRIBUTING.md)  
**Expert** → Deploy to [Mainnet](./DEPLOYMENT.md)

---

## 🎉 Ready?

```bash
# Make sure everything works
npm test

# Great! Now explore the code and documentation
# Questions? Ask on Discord or create an issue!
```

Welcome to StackPoll! Happy coding! 🚀

---

**Questions?** Open [GitHub Issues](https://github.com/your-org/stackpol/issues)
**Want to contribute?** Read [CONTRIBUTING.md](./CONTRIBUTING.md)
