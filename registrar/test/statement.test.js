import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generateKeyPairSync } from 'node:crypto';
import { buildPositionStatement, signStatement, verifyStatement, statementDigest } from '../src/statement.js';

// Synthetic data only.
const input = {
  issuer: { name: 'Example Immobilien AG', uid: 'CHE-000.000.000' },
  security: { name: 'Registered share', isin: null, tokenAddress: '0x000000000000000000000000000000000000dEaD' },
  holderAddress: '0x1111111111111111111111111111111111111111',
  balance: '1250',
  asOfBlock: '123456',
  chainId: 11155111,
  issuedAt: new Date('2026-12-31T00:00:00Z'),
};

test('a signed statement verifies with the registrar public key', () => {
  const { privateKey, publicKey } = generateKeyPairSync('ed25519');
  const signed = signStatement(buildPositionStatement(input), privateKey);
  assert.equal(verifyStatement(signed, publicKey), true);
  assert.equal(signed.sha256, statementDigest(signed.document));
});

test('any change to the statement breaks the signature', () => {
  const { privateKey, publicKey } = generateKeyPairSync('ed25519');
  const signed = signStatement(buildPositionStatement(input), privateKey);
  const tampered = { ...signed, document: { ...signed.document, balance: '9999' } };
  assert.equal(verifyStatement(tampered, publicKey), false);
});

test('balances must be integer strings, never floats', () => {
  assert.throws(() => buildPositionStatement({ ...input, balance: 12.5 }));
});
