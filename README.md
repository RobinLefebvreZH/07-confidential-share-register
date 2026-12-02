# Confidential Share Register

Ledger-based securities register with selective visibility under Art. 973d CO, built on CMTAT-Confidential.

> **Status:** research prototype. Not audited. Synthetic data and test networks only. Nothing in this repository is legal, tax or investment advice.

## Why this exists

Swiss law lets a company issue its shares as ledger-based securities (Art. 973d CO). On a public blockchain, that register becomes visible to everyone, although a paper share register never was. This project shows that the law asks for transparency towards each holder about its own entries, not towards the world. It builds the register on CMTAT-Confidential, where balances are encrypted with fully homomorphic encryption, and adds the small off-chain service the issuer needs.

The design follows the working paper *Selective Visibility in Ledger-Based Securities Registers* by Robin Gregory Lefebvre (November 2026), included in [docs/paper/](docs/paper/) as PDF and Word files.

## Goal

A working proof of concept on Ethereum Sepolia, then a limited mainnet proof of concept once the audit and legal gates are passed. See [docs/PILOT.md](docs/PILOT.md).

## What is in this repository

- `registrar/src/statement.js`: signed position statements for holders (Ed25519), a fallback that lets each holder keep a verifiable record of its entries if decryption through the key management service is unavailable.
- `registrar/test/`: tests with synthetic data.
- `contracts/`: the two CMTAT-Confidential variants side by side (`v0.3.0` audited, default; `v1.0.0` for comparison on Sepolia), with one shared parameter file. No custom token contract is written.

## What is deliberately not here (yet)

- Any change to CMTAT-Confidential itself. The audited code is used as is.
- Reconciliation with the share register of Art. 686 CO and with the new transparency register for beneficial owners (next milestone).
- On-chain voting. Encrypted tallying is possible but unaudited in a securities context.

## Layout

```
registrar/src/        signed position statements (own code, Apache-2.0)
registrar/test/       tests with synthetic data
contracts/            deployment notes for the audited CMTAT-Confidential
docs/                 architecture, legal basis, sources, open questions
```

## Quick start

Requires Node.js 22 or later. No dependency to install.

```bash
git clone https://github.com/RobinLefebvreZH/07-confidential-share-register.git
cd 07-confidential-share-register
npm test
```

## Configuration

Copy `.env.example` to `.env` if you need local settings. `.env` is ignored by git and must never contain a private key or any other secret value. See [SECURITY.md](SECURITY.md).

## Legal basis

Every provision below is reproduced **in full, in French and German**, with links to the official source, in [docs/LEGAL_BASIS.md](docs/LEGAL_BASIS.md).

| Provision | Why it matters here |
|---|---|
| Art. 973d para. 2 no. 4 CO | Each creditor must be able to view its own entries and check their integrity without a third party. The key management service is the delicate point; signed statements are the fallback. |
| Art. 973d para. 2 no. 3 CO | The registration agreement must document how the ledger works, including the confidentiality model and the KMS dependency. |
| Art. 973i CO | The issuer is liable if the ledger does not meet the requirements, unless it proves due diligence. Hence the care in design and documentation. |
| Art. 6, 7 and 8 FADP | Proportionality, privacy by design and data security favour a confidential register. |
| Art. 25 GDPR | Same principle for EU holders. |

## Documentation

- [Paper](docs/paper/): the working paper behind this project
- [Pilot plan](docs/PILOT.md): Sepolia, then mainnet, with gates
- [Architecture](docs/ARCHITECTURE.md): components, flows, trade-offs
- [Legal basis](docs/LEGAL_BASIS.md): full legal texts (FR/DE) with sources
- [Sources](docs/SOURCES.md): every reused component and reference, with links, versions and licences
- [Open questions](docs/OPEN_QUESTIONS.md): legal uncertainties and technical bottlenecks

## Licence and attribution

Code and documentation are licensed under the [Apache License 2.0](LICENSE). The working paper in `docs/paper/` is licensed under [CC BY-ND 4.0](docs/paper/LICENSE.md): it may be shared with attribution, but not altered. Keep the [NOTICE](NOTICE) file and credit the author in any copy or derivative work. [TERMS.md](TERMS.md) sets out the attribution rules, Swiss law and the jurisdiction of the courts of Zurich. Contact: robin.lefebvre.zh@gmail.com. Third-party components keep their own licences ([docs/SOURCES.md](docs/SOURCES.md)).

## Author

Robin Gregory Lefebvre, Zurich. [github.com/RobinLefebvreZH](https://github.com/RobinLefebvreZH)
