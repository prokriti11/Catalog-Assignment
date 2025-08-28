# Catalog Placements Assignment - Online

## Problem Statement
This solution implements Shamir's Secret Sharing scheme to find the constant term (secret) of a polynomial using given roots encoded in different number bases.

## Solution Approach
1. **Parse JSON Input**: Read test cases containing polynomial roots
2. **Decode Y Values**: Convert encoded values from various bases to decimal
3. **Find Secret**: Use Lagrange interpolation to calculate the constant term

## Files
- `solution.js` - Main solution file
- `package.json` - Node.js configuration
- `README.md` - Documentation

## How to Run
```bash
node solution.js
```

## Expected Output
```
Output for TestCase-1: 3
Output for TestCase-2: 79210919251648
```

## Algorithm Used
- **Lagrange Interpolation** to reconstruct polynomial and find f(0)
- **Base Conversion** using JavaScript's parseInt function
- **BigInt** for handling large numbers

## Language
JavaScript (Node.js) - as per assignment requirements (any language except Python)
