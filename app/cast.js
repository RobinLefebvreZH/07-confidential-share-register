// Calls to Sepolia through Foundry's `cast`. No signing code lives here: `cast` signs with the
// encrypted Foundry keystores. Each keystore password is passed as a file path (owner-only file in
// a private temporary folder, deleted when the interface stops), never as an argument, because
// process arguments are visible to other users of the machine. Commands run without a shell.

import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const exec = promisify(execFile);
const ADDRESS = /^0x[0-9a-fA-F]{40}$/;

export class Cast {
  #rpcUrl; #passwordFiles; #cast;

  constructor({ rpcUrl, passwordFiles = {}, cast = 'cast' }) {
    if (!rpcUrl) throw new Error('SEPOLIA_RPC_URL is required');
    this.#rpcUrl = rpcUrl;
    this.#passwordFiles = passwordFiles;
    this.#cast = cast;
  }

  // Errors from execFile repeat the whole command line, which contains the RPC URL and its key.
  async #run(args, timeout) {
    try {
      return (await exec(this.#cast, args, { timeout, maxBuffer: 4 * 1024 * 1024 })).stdout;
    } catch (err) {
      const last = String(err.stderr || '').trim().split('\n').pop() || 'cast failed';
      throw new Error(last.split(this.#rpcUrl).join('[rpc]'));
    }
  }

  #keystore(account) {
    const file = this.#passwordFiles[account];
    if (!file) throw new Error(`No keystore password for ${account}`);
    return ['--account', account, '--password-file', file];
  }

  async address(account) {
    return (await this.#run(['wallet', 'address', ...this.#keystore(account)], 60_000)).trim();
  }

  // EIP-712 signature with the keystore, used to authorise a user decryption with the Zama KMS.
  async signTypedData(account, typedDataFile) {
    return (await this.#run(['wallet', 'sign', '--data', '--from-file', typedDataFile, ...this.#keystore(account)], 60_000)).trim();
  }

  async call(to, signature, args = []) {
    if (!ADDRESS.test(to)) throw new Error('Invalid contract address');
    return (await this.#run(['call', to, signature, ...args.map(String), '--rpc-url', this.#rpcUrl], 60_000)).trim();
  }

  async blockNumber() {
    return (await this.#run(['block-number', '--rpc-url', this.#rpcUrl], 60_000)).trim();
  }

  // Sends one transaction and waits for its receipt. Returns the transaction hash.
  async send(account, to, signature, args = []) {
    if (!ADDRESS.test(to)) throw new Error('Invalid contract address');
    const out = await this.#run(['send', to, signature, ...args.map(String), '--rpc-url', this.#rpcUrl, ...this.#keystore(account), '--json'], 180_000);
    const receipt = JSON.parse(out);
    if (receipt.status !== '0x1') throw new Error(`Transaction failed: ${receipt.transactionHash}`);
    return receipt.transactionHash;
  }
}

// `cast call` prints numbers as "123 [1.23e2]"; keep the exact integer.
export function firstInt(output) {
  const m = String(output).match(/^\s*(\d+)/);
  if (!m) throw new Error('Unexpected output from cast');
  return BigInt(m[1]);
}
