# Architecture

## Three audiences

| Audience | Sees | How |
|---|---|---|
| Holder | Its own balance and every transfer that affects it | User decryption through the Zama KMS, plus signed statements from the registrar |
| Issuer (registrar role) | All balances | `observer` role of CMTAT-Confidential, assigned at allowlisting |
| Public | That the token exists, that transfers occur, the terms, and the total supply when published | The ledger |

Regulators and courts are not a fourth technical audience. They obtain information from the issuer through ordinary legal channels, as with a paper register. A dedicated regulator key would be a permanent back door with no added legal value.

## Registrar service

- assigns itself as observer when an account is allowlisted;
- publishes total supply only at corporate events, batched, to avoid revealing an individual mint (finding of the OpenZeppelin audit);
- issues signed position statements to each holder at regular intervals, and anchors only their SHA-256 digest;
- reconciles the on-chain register with the share register (Art. 686 CO).

## Known risk: irrevocable decryption grants

The OpenZeppelin audit notes that removing an observer stops future grants only. A former registrar keeps access to past values. Mitigation: contractual deletion duties and audit rights, and a new token deployment after a change of registrar when the risk justifies it.

Full legal texts: [LEGAL_BASIS.md](LEGAL_BASIS.md). Open points: [OPEN_QUESTIONS.md](OPEN_QUESTIONS.md).
