# ERC-20 Faucet DApp

## Overview
A full-stack Web3 faucet allowing users to claim ERC-20 tokens with on-chain cooldown and lifetime limits.

## Architecture
User → React UI → ethers.js → Faucet Contract → Token Contract

## Contracts (Sepolia)
Token: https://sepolia.etherscan.io/address/0x...
Faucet: https://sepolia.etherscan.io/address/0x...

## Quick Start
cp .env.example .env
docker compose up
http://localhost:3000

## Design Decisions
Faucet: 100 tokens
Cooldown: 24h
Lifetime: 1000 tokens
Supply: 1M tokens

## Security
- Access-controlled mint
- On-chain cooldown
- Lifetime cap
- Admin pause
- No reentrancy

## Testing
Hardhat unit tests covering claims, cooldown, pause, limits.

## Limitations
Single-chain Sepolia deployment.