// Reads the migration facts from Ethereum mainnet and compares them with brand/facts.snapshot.json.
// Run with `npm run facts`. Needs a public RPC; set RPC_URL to use another one.
import { readFile } from "node:fs/promises";
import { createPublicClient, http, getAddress, parseAbi } from "viem";
import { mainnet } from "viem/chains";

const RPC_URL = process.env.RPC_URL ?? "https://ethereum-rpc.publicnode.com";
const PROXY = "0x29e7DF7b6A1B2b07b731457f499E1696c60E2C4e";
const IMPL_SLOT = "0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc"; // EIP-1967 implementation slot
const client = createPublicClient({ chain: mainnet, transport: http(RPC_URL) });

const migration = parseAbi(["function matic() view returns (address)", "function polygon() view returns (address)"]);
const erc20 = parseAbi(["function decimals() view returns (uint8)", "function symbol() view returns (string)", "function balanceOf(address) view returns (uint256)"]);

const block = await client.getBlockNumber();
const opts = { blockNumber: block };
const implementation = getAddress("0x" + (await client.getStorageAt({ address: PROXY, slot: IMPL_SLOT, ...opts })).slice(26));
const matic = await client.readContract({ address: PROXY, abi: migration, functionName: "matic", ...opts });
const pol = await client.readContract({ address: PROXY, abi: migration, functionName: "polygon", ...opts });
const maticDecimals = await client.readContract({ address: matic, abi: erc20, functionName: "decimals", ...opts });
const polDecimals = await client.readContract({ address: pol, abi: erc20, functionName: "decimals", ...opts });
const maticSymbol = await client.readContract({ address: matic, abi: erc20, functionName: "symbol", ...opts });
const polSymbol = await client.readContract({ address: pol, abi: erc20, functionName: "symbol", ...opts });
const held = await client.readContract({ address: matic, abi: erc20, functionName: "balanceOf", args: [PROXY], ...opts });

const read = {
  block: Number(block),
  contract: PROXY,
  implementation,
  matic: `${maticSymbol} ${matic}`,
  pol: `${polSymbol} ${pol}`,
  decimals: { matic: Number(maticDecimals), pol: Number(polDecimals) },
  maticHeld: held.toString(),
};
console.log(JSON.stringify(read, null, 2));

const snap = JSON.parse(await readFile(new URL("../brand/facts.snapshot.json", import.meta.url), "utf8"));
const checks = {
  contract: snap.facts.contract === PROXY,
  implementation: snap.facts.implementation === implementation,
  matic: snap.facts.oldToken.endsWith(matic),
  pol: snap.facts.newToken.endsWith(pol),
  decimals: Number(maticDecimals) === 18 && Number(polDecimals) === 18,
};
console.log("snapshot matches (block differs by design; the snapshot is a fixed read):", checks);
if (!Object.values(checks).every(Boolean)) process.exitCode = 1;
