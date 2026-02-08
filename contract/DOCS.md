# StackPoll Documentation Index

Complete guide to all StackPoll documentation and resources.

---

## 📖 Documentation Files

### For Everyone

#### [QUICKSTART.md](./QUICKSTART.md) ⭐ **START HERE**
5-minute guide to get up and running.
- Installation
- Run tests
- Basic examples
- Common tasks

👥 **Best for:** New users, first-time setup

---

#### [README.md](./README.md) 📚 **MAIN REFERENCE**
Comprehensive project documentation.
- Project overview and features
- Installation and setup
- Full API reference
- Testing guide
- Usage examples
- Troubleshooting
- Learning resources

👥 **Best for:** Learners, builders, understanding the project

---

### For Builders & Deployers

#### [DEPLOYMENT.md](./DEPLOYMENT.md) 🚀 **DEPLOYMENT GUIDE**
Complete deployment instructions.
- Securing mnemonics
- Network configuration
- Step-by-step deployment
- Testnet and Mainnet setup
- Troubleshooting deployments
- Cost estimation
- Mainnet security checklist

👥 **Best for:** Builders deploying to networks

---

### For Contributors

#### [CONTRIBUTING.md](./CONTRIBUTING.md) 🤝 **CONTRIBUTION GUIDE**
How to contribute to StackPoll.
- Development setup
- Code guidelines
- Testing requirements
- Clarity best practices
- PR process
- Bug reporting
- Feature requests

👥 **Best for:** Contributors and developers

---

#### [LICENSE](./LICENSE) ⚖️
MIT License for the project.

👥 **Best for:** Legal reference

---

## 🗺️ Quick Navigation

### By Role

**🎓 I'm Learning**
1. Start: [QUICKSTART.md](./QUICKSTART.md)
2. Deep dive: [README.md](./README.md)
3. Explore: Contract code in `contracts/stackpol.clar`
4. Understand: Test examples in `tests/stackpol.test.ts`

**👷 I'm Building**
1. Start: [README.md](./README.md) - API Reference section
2. Integration: Examples in README
3. Testing: [README.md](./README.md) - Testing section
4. Deploy: [DEPLOYMENT.md](./DEPLOYMENT.md)

**🚀 I'm Deploying**
1. Start: [DEPLOYMENT.md](./DEPLOYMENT.md)
2. Security: Mainnet security checklist
3. References: Network details and RPC endpoints

**🤝 I'm Contributing**
1. Start: [CONTRIBUTING.md](./CONTRIBUTING.md)
2. Setup: Development environment section
3. Code: Best practices and guidelines
4. Test: Testing requirements
5. Submit: PR process

---

## 📋 Key Sections

### API Reference
→ See [README.md - API Reference](./README.md#-api-reference)

- `create-poll` - Create a new poll
- `vote` - Cast a vote
- `get-poll` - Retrieve poll data
- `get-vote-counts` - Get voting results
- `has-voted` - Check if user voted
- `get-user-vote` - Get user's vote
- Other read-only functions

### Testing
→ See [README.md - Testing](./README.md#-testing)

Run tests:
```bash
npm test              # All tests
npm run test:watch   # Watch mode
npm run test:report  # Coverage report
```

### Deployment
→ See [DEPLOYMENT.md](./DEPLOYMENT.md)

Deploy to:
- Devnet (local)
- Testnet
- Mainnet

### Contributing
→ See [CONTRIBUTING.md](./CONTRIBUTING.md)

- Code guidelines
- Test requirements
- PR process
- Bug reporting

---

## 🔍 Finding What You Need

### "How do I...?"

**...get started?**
→ [QUICKSTART.md](./QUICKSTART.md)

**...understand the API?**
→ [README.md#-api-reference](./README.md#-api-reference)

**...run tests?**
→ [README.md#-testing](./README.md#-testing)

**...deploy to mainnet?**
→ [DEPLOYMENT.md](./DEPLOYMENT.md)

**...contribute code?**
→ [CONTRIBUTING.md](./CONTRIBUTING.md)

**...use the contract in my project?**
→ [README.md#-usage-examples](./README.md#-usage-examples)

**...fix a bug?**
→ [README.md#-troubleshooting](./README.md#-troubleshooting)

**...report an issue?**
→ [CONTRIBUTING.md#-reporting-bugs](./CONTRIBUTING.md#-reporting-bugs)

---

## 📁 Project Structure

```
stackpol/contract/
├── README.md                 # Main documentation ← START HERE
├── QUICKSTART.md            # 5-minute setup guide
├── DEPLOYMENT.md            # Deployment instructions
├── CONTRIBUTING.md          # Contribution guidelines
├── LICENSE                  # MIT License
├── Clarinet.toml            # Project configuration
├── package.json             # Dependencies
├── tsconfig.json            # TypeScript config
├── vitest.config.ts         # Test framework config
│
├── contracts/
│   └── stackpol.clar       # Smart contract (Clarity)
│
├── tests/
│   └── stackpol.test.ts    # Test suite (TypeScript)
│
├── settings/
│   ├── Devnet.toml         # Local testing config
│   ├── Testnet.toml        # Testnet config (⚠️ git ignored)
│   └── Mainnet.toml        # Mainnet config (⚠️ git ignored)
│
└── .deployments/           # Deployment history (⚠️ git ignored)
```

**⚠️ Note:** `.gitignore` protects sensitive files (Mainnet.toml, Testnet.toml, deployments/)

---

## 🚀 Quick Commands

### Development
```bash
npm install              # Install dependencies
clarinet check          # Verify contract syntax
npm test               # Run all tests
npm run test:watch    # Auto-rerun tests
npm run test:report   # Coverage + costs
clarinet console      # Interactive testing
```

### Deployment
```bash
clarinet deployments generate testnet    # Prepare testnet
clarinet deployments apply testnet       # Deploy to testnet
clarinet deployments apply mainnet       # Deploy to mainnet
clarinet deployments encrypt             # Encrypt mnemonic
```

### Information
```bash
cat Clarinet.toml              # View project config
cat README.md | less           # Read full docs
cat tests/stackpol.test.ts     # View tests
cat contracts/stackpol.clar    # View contract
```

---

## 💡 Learning Resources

### Official Documentation
- [Stacks Docs](https://docs.stacks.co)
- [Clarity Reference](https://docs.stacks.co/clarity)
- [Clarinet Docs](https://docs.hiro.so/stacks/clarinet-js-sdk)

### Community
- [Stacks Discord](https://discord.gg/stacks)
- [Stacks Forum](https://forum.stacks.org)
- [GitHub Issues](https://github.com/your-org/stackpol/issues)

### Examples
- Test suite: `tests/stackpol.test.ts`
- Contract: `contracts/stackpol.clar`
- Examples in [README.md](./README.md)

---

## ✅ Checklist by Use Case

### Just Starting Out?
- [ ] Read [QUICKSTART.md](./QUICKSTART.md)
- [ ] Run `npm install && npm test`
- [ ] Read [README.md](./README.md) overview
- [ ] Explore test examples

### Want to Deploy?
- [ ] Read [DEPLOYMENT.md](./DEPLOYMENT.md)
- [ ] Set up testnet account
- [ ] Deploy to testnet first
- [ ] Follow mainnet security checklist

### Want to Contribute?
- [ ] Read [CONTRIBUTING.md](./CONTRIBUTING.md)
- [ ] Fork and clone repo
- [ ] Create feature branch
- [ ] Follow code guidelines
- [ ] Add tests
- [ ] Submit PR

### Want to Integrate?
- [ ] Read [README.md#-usage-examples](./README.md#-usage-examples)
- [ ] Review API reference
- [ ] Check contract deployment address
- [ ] Implement in your app
- [ ] Test thoroughly

---

## 🆘 Need Help?

### Documentation
1. Check the relevant documentation file above
2. Search README.md with Ctrl+F
3. Look at test examples

### Community
- **Discord:** https://discord.gg/stacks (Ask #clarinet or #general)
- **Forum:** https://forum.stacks.org (Search existing or post)
- **GitHub:** Open an issue for bugs

### Troubleshooting
- [README.md - Troubleshooting](./README.md#-troubleshooting)
- [DEPLOYMENT.md - Troubleshooting](./DEPLOYMENT.md#-troubleshooting-deployments)

---

## 📊 Documentation Statistics

| Document | Purpose | Audience | Read Time |
|----------|---------|----------|-----------|
| QUICKSTART.md | Fast setup | Everyone | 5 min |
| README.md | Full reference | Learners/Builders | 20 min |
| DEPLOYMENT.md | Deployment guide | Deployers | 15 min |
| CONTRIBUTING.md | Contribution guide | Contributors | 15 min |
| This Index | Navigation | Everyone | 5 min |

---

## 🎯 Your Next Step

**Not sure where to start?**

1. **Brand new?** → [QUICKSTART.md](./QUICKSTART.md)
2. **Want to learn?** → [README.md](./README.md)
3. **Want to deploy?** → [DEPLOYMENT.md](./DEPLOYMENT.md)
4. **Want to contribute?** → [CONTRIBUTING.md](./CONTRIBUTING.md)

**Questions?** Open an issue or ask on Discord!

Happy coding! 🚀

---

**Last Updated:** February 2026  
**Version:** 1.0.0
