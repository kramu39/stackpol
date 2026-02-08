# Contributing to StackPoll

Thank you for your interest in contributing to StackPoll! This document provides guidelines and instructions for contributing.

## 🤝 Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Help others learn and grow
- Follow project guidelines

---

## 🚀 Getting Started

### 1. Fork & Clone

```bash
# Fork the repository on GitHub, then:
git clone https://github.com/YOUR-USERNAME/stackpol.git
cd stackpol/contract
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Verify Setup

```bash
clarinet check
npm test
```

---

## 📝 Steps to Contribute

### 1. Create a Feature Branch

```bash
git checkout -b feature/your-feature-name
# or for bug fixes:
git checkout -b bugfix/issue-description
```

**Branch naming convention:**
- `feature/` - New features
- `bugfix/` - Bug fixes
- `docs/` - Documentation updates
- `test/` - Test improvements
- `refactor/` - Code refactoring

### 2. Make Your Changes

#### For Smart Contract Changes

Edit files in `contracts/stackpol.clar`:

```clarity
;; Add clear comments explaining your changes
(define-public (new-function (param type))
    (let
        (
            ;; Initialize variables
        )
        ;; Implementation with safety checks
        (ok result)
    )
)
```

**Guidelines:**
- Use descriptive names for variables and functions
- Add comments for complex logic
- Include error handling
- Validate all inputs

#### For Test Changes

Edit/add tests in `tests/stackpol.test.ts`:

```typescript
describe("New Feature", () => {
  it("should work as expected", () => {
    // Arrange
    const block = simnet.mineBlock([...]);
    
    // Act & Assert
    expect(block.receipts[0].result).toBeOk(...);
  });

  it("should handle error cases", () => {
    // Test error conditions
  });
});
```

**Test guidelines:**
- Test happy path and error cases
- Use descriptive test names
- Follow AAA pattern (Arrange, Act, Assert)
- Ensure tests pass locally

### 3. Verify Your Changes

```bash
# Check contract compiles
clarinet check

# Run all tests
npm test

# Generate coverage report
npm run test:report

# Test in Clarinet REPL (optional)
clarinet console
```

All tests **must pass** before submitting a PR.

### 4. Update Documentation

If your changes affect public functions or usage:

- Update `README.md` API Reference section
- Add/update code comments
- Include examples if applicable
- Update error codes documentation if needed

### 5. Commit Your Changes

```bash
# Stage changes
git add .

# Commit with clear message
git commit -m "feature: Add [feature name]

- Detailed explanation of what changed
- Why it was needed
- Any breaking changes or notes"
```

**Commit message guidelines:**
- Use present tense ("Add feature" not "Added feature")
- Keep first line under 50 characters
- Reference issues: "Fixes #123"
- Keep messages descriptive but concise

### 6. Push & Create Pull Request

```bash
git push origin feature/your-feature-name
```

Then create a PR on GitHub with:
- Clear title describing the change
- Description of what changed and why
- Link to related issues (`Fixes #123`)
- Mention any breaking changes

---

## 🧪 Testing Requirements

### All Contributions Must Include Tests

- **New functions** → New test cases
- **Bug fixes** → Test case reproducing the bug
- **Changes to logic** → Updated test coverage

### Test Coverage Standards

Aim for:
- ✅ Happy path testing
- ✅ Error condition testing
- ✅ Edge case testing
- ✅ Integration testing

### Running Tests

```bash
# Run all tests
npm test

# Watch mode (re-runs on changes)
npm run test:watch

# With coverage and cost analysis
npm run test:report
```

---

## 📚 Clarity Best Practices

### Function Structure

```clarity
;; Public function example
(define-public (my-function (param1 type1) (param2 type2))
    ;; Input validation
    (asserts! (is-valid param1) err-invalid-param)
    
    ;; Main logic
    (let
        (
            (result (process param1))
        )
        ;; Return result
        (ok result)
    )
)

;; Private helper function
(define-private (process (data type))
    ;; Implementation
)

;; Read-only query function
(define-read-only (get-data (id uint))
    (map-get? data-map id)
)
```

### Error Handling

```clarity
;; Define error constants at top
(define-constant err-invalid-input (err u100))
(define-constant err-unauthorized (err u101))

;; Use asserts! for validation
(asserts! (> amount u0) err-invalid-input)
(asserts! (is-eq tx-sender creator) err-unauthorized)

;; Use unwrap! for map lookups
(let ((data (unwrap! (map-get? my-map key) err-not-found)))
    ;; Use data here
)
```

### Comments

```clarity
;; Add docstring-style comments for public functions
;; Public: Create a new poll with question and options
;; Parameters:
;;   - question: ASCII string up to 200 chars
;;   - options: 2-6 ASCII strings up to 100 chars
;; Returns: (ok poll-id) or error

;; Inline comments for complex logic
(let
    (
        ;; Calculate voting weight based on holdings
        (weight (/ holdings minimum-stake))
    )
    ;; Update the vote count
    (map-set votes vote-key weight)
)
```

---

## 🔍 Code Review Process

### What Reviewers Check

- ✅ Code follows guidelines
- ✅ All tests pass
- ✅ Documentation is complete
- ✅ No security vulnerabilities
- ✅ Backward compatibility maintained

### Responding to Feedback

- Address all comments
- Respond to feedback constructively
- Update code or explain disagreements
- Re-request review after changes

---

## 🐛 Reporting Bugs

### Before Submitting

1. Check existing issues (might be reported already)
2. Verify behavior is reproducible
3. Identify the contract version

### Include in Bug Report

- **Description** - Clear explanation of the issue
- **Steps to Reproduce** - Exact steps that cause the bug
- **Expected Behavior** - What should happen
- **Actual Behavior** - What actually happens
- **Environment** - Node version, Clarinet version, OS
- **Minimal Example** - Simplified code showing the issue

---

## 💡 Suggestions & Features

### Feature Request Process

1. **Check existing issues/discussions** first
2. **Create a GitHub Discussion** with:
   - Clear use case
   - Why it's valuable
   - Proposed solution (if any)
   - Examples of how it would be used

3. **Gather feedback** from the community
4. **Convert to Issue** once there's agreement

---

## 📖 Documentation Contributions

### Updating README

Edit `README.md` to:
- Fix typos or clarify existing sections
- Add examples
- Update API reference
- Add troubleshooting steps
- Update roadmap

### Adding Guides

Create new files in docs/:
- `DEPLOYMENT.md` - Detailed deployment guide
- `ARCHITECTURE.md` - Contract architecture
- `SECURITY.md` - Security audit results
- Anything else helpful!

### Style Guide

- Use clear, simple language
- Provide code examples
- Include links to resources
- Keep sections concise
- Use proper markdown formatting

---

## 🔐 Security

### Reporting Security Issues

⚠️ **Do NOT** open public issues for security vulnerabilities!

Instead:
1. Email your finding to: [security contact if available]
2. Include:
   - Description of vulnerability
   - How to reproduce it
   - Potential impact
   - Suggested fix (if any)

3. Allow time for a patch before public disclosure

---

## 📋 Checklists

### Before Submitting a PR

- [ ] Code follows style guidelines
- [ ] All tests pass (`npm test`)
- [ ] Contract compiles (`clarinet check`)
- [ ] New tests added for new functionality
- [ ] Documentation updated
- [ ] Commit messages are clear
- [ ] No breaking changes (or clearly documented)
- [ ] No security vulnerabilities introduced

### For Reviewers

- [ ] Code is understandable
- [ ] Tests are comprehensive
- [ ] No obvious bugs or vulnerabilities
- [ ] Documentation is accurate
- [ ] Follows project conventions

---

## 🎓 Learning Resources

Before contributing, familiarize yourself with:

- [Clarity Language Reference](https://docs.stacks.co/clarity)
- [Smart Contracts Best Practices](https://docs.stacks.co/smart-contracts)
- [Clarinet Documentation](https://docs.hiro.so/stacks/clarinet-js-sdk)
- [Project README](./README.md)

---

## 📞 Getting Help

- **Discord:** Join the [Stacks Discord](https://discord.gg/stacks)
- **Issues:** Comment on relevant GitHub issues
- **Discussions:** Start a GitHub Discussion
- **Code Review:** Ask for guidance in your PR

---

## 🎉 Thank You!

Your contributions help make StackPoll better for everyone. We appreciate your effort and look forward to collaborating with you!

---

**Questions?** Open an issue or reach out on Discord. Happy contributing! 🚀
