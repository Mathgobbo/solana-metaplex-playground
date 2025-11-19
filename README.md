# Metaplex Playground

Collection of TypeScript scripts that demonstrate how to use the Metaplex Umi SDK to mint and manage NFTs and fungible tokens on Solana devnet. It automates four flows:

- `create-collection.ts` – mints a collection NFT that other assets can reference.
- `create-nft.ts` – mints a member NFT that points to the collection and sends it to a recipient.
- `verify-nft.ts` – verifies that the NFT really belongs to the collection on-chain.
- `create-token.ts` – mints a fungible token, then mints a supply into a recipient account.

All scripts log Explorer URLs so you can inspect the resulting on-chain accounts immediately.

## Prerequisites

- Node.js 18+
- A Solana keypair file (`pk1.json` in this repo). You can copy an existing `~/.config/solana/id.json` or create a fresh one with `solana-keygen new --outfile pk1.json`.
- Devnet SOL in the keypair (uncomment the `airdropIfRequired` blocks in the scripts if you want the helper to request SOL for you).

## Install

```bash
npm install
```

## Configure

Sample metadata files (`collection-metadata.json`, `nft-metadata.json`, and `token-metadata.json`) plus the images (`logo.png`, `space-cowboy.png`) document the attributes this project used when uploading to decentralized storage. The TypeScript scripts already contain the uploaded URIs, but if you want to swap in your own assets:

1. Update the JSON metadata locally.
2. Upload the images and matching JSON files to Arweave, Pinata, or another host and note the resulting URIs.
3. Replace the `uri`, `collectionAddress`, `recipient`, or `sellerFeeBasisPoints` constants inside the scripts with the new values you want to mint.

Every script targets Solana devnet by default (`clusterApiUrl("devnet")`). Change the cluster argument if you want to use testnet or mainnet.

## Usage

All commands should be run from the repository root. The project uses [esrun](https://github.com/esbuild/ts-node-esm) to execute the TypeScript files without a build step.

### 1. Create a collection NFT

```bash
npx esrun create-collection.ts
```

This generates a new mint keypair, mints an NFT flagged as a collection, and prints the collection mint address plus an Explorer link.

### 2. Mint a member NFT

```bash
npx esrun create-nft.ts
```

Update the `collectionAddress`, `recipient`, and metadata URI in the script before running. The script mints to the `recipient` wallet and references the collection so it can be verified later.

### 3. Verify the NFT against the collection

```bash
npx esrun verify-nft.ts
```

Set the `collectionAddress` and `nftAddress` constants first. When the transaction confirms, the NFT’s metadata shows as “Verified” for that collection in the Explorer.

### 4. Mint a fungible token and initial supply

```bash
npx esrun create-token.ts
```

This script creates a fungible mint with the metadata URI you supply, then immediately calls `mintV1` to mint `amount` tokens into the `recipient` account.

## Tips & Troubleshooting

- If transactions fail with `Blockhash not found`, rerun; devnet blockhashes expire quickly.
- Replace the hard-coded public keys/URIs with environment variables or CLI arguments if you plan to reuse the scripts frequently.
- You can wrap the scripts in npm tasks (for example, `"create:nft": "esrun create-nft.ts"`) to shorten the commands.
- When moving beyond devnet, delete or keep the `airdropIfRequired` calls commented—airdrops only succeed on devnet/testnet.

Happy minting!
