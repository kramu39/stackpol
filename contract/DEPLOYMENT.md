# StackPoll Deployment Guide

Complete guide for deploying StackPoll to Devnet, Testnet, and Mainnet.

## 📋 Prerequisites

Before deploying, ensure you have:

- ✅ Clarinet installed and configured
- ✅ STX for gas fees (testnet faucet or mainnet balance)
- ✅ A secure seed phrase or mnemonic
- ✅ Internet connection
- ✅ Contract tested locally (`clarinet check` && `npm test`)

---

## 🔐 Securing Your Mnemonic

### ⚠️ Never Store Plain Mnemonics

**DON'T DO THIS:**
```toml
[accounts.deployer]
mnemonic = "word word word... word word word"  # ❌ UNSAFE!
```

### ✅ Use Encrypted Mnemonics

Instead, encrypt your mnemonic:

```bash
clarinet deployments encrypt
```

You'll be prompted for:
1. Your seed phrase (12-24 words)
2. A strong password (used for decryption during deployment)

Example output:
```
encrypted_mnemonic = "24j64jc817MoidTLpNJBFBkj2jKp8vtRZVmhrtc7HZpN8FpUrPUK7ZG4ri6Tq9cCDS4XvAk7BfMfdnCBNCjpRCwAZrWno5T8VoB9VWgcvj2LkSBw72TnFudnpz3tBvo5Qr2DE1K4TcyMzvyPpkB1r2KkSEb4FzrjekzWWjcUAHc2zGcY1VeKgDRYKwfKkG7V16yKtJBxKz3juq5yKBQa8SXMYiBS7c4kpZS1n3LQoXKpN6y8Ur"
```

### Storing Encrypted Mnemonics Safely

1. Add encrypted mnemonic to your network `.toml` file
2. Add `.deployments/` directory to `.gitignore`
3. Keep backup of seed phrase in a secure location (not in git!)
4. Use environment variables for passwords if possible

---

## 🏗️ Configuration Files

### Devnet (Local Testing)

**File:** `settings/Devnet.toml`

```toml
[network]
name = "devnet"
```

No additional setup needed - uses local simulated blockchain.

---

### Testnet Configuration

**File:** `settings/Testnet.toml`

```toml
[network]
name = "testnet"
stacks_node_rpc_address = "https://api.testnet.hiro.so"
deployment_fee_rate = 10

[accounts.deployer]
encrypted_mnemonic = "24j64jc817MoidT..." # Your encrypted mnemonic
```

**Network Details:**
- **RPC:** https://api.testnet.hiro.so
- **Explorer:** https://explorer.testnet.hiro.so
- **Faucet:** https://testnet.hiro.so
- **Fee Rate:** 10 sats/byte (typical)

---

### Mainnet Configuration

**File:** `settings/Mainnet.toml`

```toml
[network]
name = "mainnet"
stacks_node_rpc_address = "https://api.hiro.so"
deployment_fee_rate = 10

[accounts.deployer]
encrypted_mnemonic = "24j64jc817MoidT..." # Your encrypted mnemonic
```

**Network Details:**
- **RPC:** https://api.hiro.so
- **Explorer:** https://explorer.hiro.so
- **Fee Rate:** 10-50 sats/byte (adjust based on network congestion)

---

## 🚀 Deployment Steps

### Step 1: Verify Contract

```bash
# Check contract compiles without errors
clarinet check

# Run test suite
npm test

# All tests must pass!
```

### Step 2: Generate Deployment

```bash
# Generate deployment for testnet
clarinet deployments generate testnet

# or for mainnet
clarinet deployments generate mainnet
```

This creates deployment files that define:
- Which contracts to deploy
- Initialization parameters
- Account information

### Step 3: Review Generated Files

Check `.deployments/<network>/Plan.yaml`:

```yaml
batches:
  - id: 0
    transactions:
      - id: 0
        contract-identifier: "SP1234.stackpol"
        expected-sender: "SP1234"
        metadata:
          type: "contract-publish"
          clarity-version: 3
```

### Step 4: Apply Deployment

```bash
# Deploy to testnet
clarinet deployments apply testnet

# You'll be prompted for your encryption password

# Deploy to mainnet (after successful testnet testing)
clarinet deployments apply mainnet
```

### Step 5: Monitor Deployment

After applying deployment:

```bash
# View deployment status
cat .deployments/<network>/Plan.yaml

# Check deployment results
cat .deployments/<network>/Deployment.json
```

---

## 📊 Verification After Deployment

### 1. Verify Contract on Explorer

**Testnet:**
```
https://explorer.testnet.hiro.so/txid/0x<transaction-hash>
```

**Mainnet:**
```
https://explorer.hiro.so/txid/0x<transaction-hash>
```

### 2. Check Contract is Live

```bash
# Query your contract (replace address)
curl https://api.testnet.hiro.so/v2/contracts/call-read/<address>/stackpol/get-total-polls

# Should return: { principal: "SP...", method: "get-total-polls", ... }
```

### 3. Test with Clarinet Console

```bash
clarinet console --testnet

>> (contract-call? .stackpol get-total-polls)
(ok u0)  # Success! Contract is live
```

---

## 🔧 Troubleshooting Deployments

### Issue: "Network Connection Failed"

**Problem:** Can't connect to testnet/mainnet

**Solution:**
```bash
# Check network connectivity
ping api.testnet.hiro.so

# Verify RPC address in settings file
cat settings/Testnet.toml | grep rpc_address

# Try deployment again
clarinet deployments apply testnet
```

### Issue: "Insufficient Balance"

**Problem:** Not enough STX for gas fees

**Solution (Testnet):**
```bash
# Get testnet STX from faucet
https://testnet.hiro.so

# Use your deployer address from settings file
# Wait for faucet to send tokens (typically instant)

# Check balance
curl https://api.testnet.hiro.so/v2/accounts/<your-address>
```

**Solution (Mainnet):**
```bash
# Send STX to deployer account on Mainnet
# Use Stacks Wallet: https://wallet.stacks.org
# Or Xverse wallet
# Or exchange withdrawal

# Minimum recommended: 50-100 STX
```

### Issue: "Invalid Encrypted Mnemonic"

**Problem:** Incorrect password or corrupted mnemonic

**Solution:**
```bash
# Re-encrypt your mnemonic
clarinet deployments encrypt

# Update settings file with new encrypted value
# Re-attempt deployment
clarinet deployments apply testnet
```

### Issue: "Contract Already Deployed"

**Problem:** Contract exists at that address

**Solution:**
```bash
# Check existing contract
https://explorer.testnet.hiro.so/address/<contract-address>

# If this is intended, you can:
# 1. Use a new account/address
# 2. Deploy under different name
# 3. Deploy to different network
```

### Issue: "Clarity Version Mismatch"

**Problem:** Contract uses newer Clarity features

**Solution:**
```bash
# Check Clarinet.toml for clarity version
cat Clarinet.toml | grep clarity

# Verify with contract deployment config
cat .deployments/testnet/Plan.yaml | grep clarity-version

# Update if needed and regenerate
rm -rf .deployments/testnet
clarinet deployments generate testnet
```

---

## 📈 Network Cost Estimation

### Testnet (Use This to Estimate)

Fee calculation:
```
Gas cost = tx_size_in_bytes × fee_rate_sats_per_byte

Example:
- Contract size: ~3 KB
- Fee rate: 10 sats/byte
- Total fee: 3000 bytes × 10 sats = 30,000 sats = 0.0003 STX
```

### Mainnet

- **Fee Rate:** 10-50 sats/byte (varies with network load)
- **Cost:** Usually 0.0001-0.001 STX (very small!)
- **Check before deploying:**
  ```bash
  # View estimated fees in deployment plan
  cat .deployments/mainnet/Plan.yaml
  ```

---

## 🔄 Contract Upgrades

### Important Notes

- Clarity smart contracts are **permanent and immutable**
- You **cannot update** deployed contracts
- To deploy an updated version:

```bash
# Option 1: Deploy new version with different name
# Edit Clarinet.toml to change contract name or version
# Generate and deploy new contract

# Option 2: Proxy Pattern
# Deploy a wrapper contract that calls the main contract
# This allows "upgrades" via new implementations
```

### Versioning Best Practice

```
Contract: stackpol-v1 (deployed to mainnet)
         stackpol-v1-1 (upgrades as new contracts)
         stackpol-v1-2
```

---

## 🔐 Mainnet Security Checklist

Before deploying to Mainnet:

- [ ] Contract passed all unit tests
- [ ] Contract successfully deployed to Testnet
- [ ] Tested contract on Testnet thoroughly
- [ ] No security vulnerabilities identified
- [ ] Used encrypted mnemonic (not plain text)
- [ ] Deployer account has sufficient STX
- [ ] Reviewed all contract logic one final time
- [ ] Backup of seed phrase stored securely
- [ ] Team/stakeholders approved deployment

---

## 📚 Useful Commands Reference

```bash
# Local Testing (Devnet)
clarinet check                          # Verify contract syntax
npm test                               # Run tests
clarinet console                       # Interactive testing

# Testnet Deployment
clarinet deployments generate testnet   # Prepare deployment
clarinet deployments apply testnet      # Execute deployment

# Mainnet Deployment
clarinet deployments generate mainnet   # Prepare deployment
clarinet deployments apply mainnet      # Execute deployment

# View Deployment Info
cat .deployments/testnet/Deployment.json    # Deployment details
cat .deployments/testnet/Plan.yaml          # Planned transactions

# Encryption
clarinet deployments encrypt            # Encrypt mnemonic
```

---

## 📞 Support & Resources

- **Hiro Dashboard:** https://dashboard.hiro.so
- **Stacks Explorer:** https://explorer.hiro.so
- **Testnet Faucet:** https://testnet.hiro.so
- **Clarinet Docs:** https://docs.hiro.so/stacks/clarinet-js-sdk
- **Stacks Discord:** https://discord.gg/stacks
- **Block Explorer API:** https://docs.hiro.so/api

---

## ✅ Deployment Checklist Recap

### Pre-Deployment
- [ ] Contract compiles (`clarinet check`)
- [ ] All tests pass (`npm test`)
- [ ] Mnemonic encrypted (not plain text)
- [ ] Network configuration correct
- [ ] Sufficient STX balance

### Deployment
- [ ] Generated deployment files
- [ ] Reviewed deployment plan
- [ ] Applied deployment
- [ ] Noted transaction hash

### Post-Deployment
- [ ] Verified on explorer
- [ ] Tested contract calls
- [ ] Updated documentation
- [ ] Announced to community

---

**Last Updated:** February 2026  
**Clarinet Version:** 1.3.0+  
**Stacks Version:** 2.0+
