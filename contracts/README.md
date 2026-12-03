# Contracts

No custom token contract is written. The pilot deploys the audited **CMTAT-Confidential** library of the Capital Markets and Technology Association, unmodified. Two versions are vendored side by side:

| Version | Commit | Status | Use |
|---|---|---|---|
| `v0.3.0` | `463087c` | Audited by OpenZeppelin ([report](https://www.openzeppelin.com/news/cmtat-confidential-audit)) | Sepolia pilot, allowlist variant (`CMTATConfidentialWhitelist`); the only candidate for mainnet |
| `v1.0.0` | `285ed93` | Audit status not confirmed | Kept for a later comparison, not deployed |

Both are git submodules under `contracts/vendor/` (see `versions.json`). `npm run setup:contracts` fetches their own pinned dependencies, and `forge build` compiles v0.3.0 with its own settings (solc 0.8.34, optimizer 200 runs, EVM prague). The resulting runtime bytecode is identical to the vendor's own build, apart from the metadata hash.

Deployment: `script/Deploy.s.sol`, Sepolia only. The broadcaster becomes the admin (issuer) and the allowlist is switched on. Addresses of the Zama Protocol on Sepolia: https://docs.zama.org/protocol/protocol-apps/addresses/testnet/sepolia

Licence of the vendored code: MPL-2.0, used unmodified. It depends on Zama's `@fhevm/solidity` (BSD-3-Clause-Clear, no patent grant; commercial use needs Zama's patent licence).
