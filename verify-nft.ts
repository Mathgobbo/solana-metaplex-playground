import {
  findMetadataPda,
  mplTokenMetadata,
  verifyCollectionV1,
} from "@metaplex-foundation/mpl-token-metadata";
import { createUmi } from "@metaplex-foundation/umi-bundle-defaults";
import {
  getExplorerLink,
  getKeypairFromFile,
} from "@solana-developers/helpers";

import { keypairIdentity, publicKey } from "@metaplex-foundation/umi";
import { clusterApiUrl, Connection } from "@solana/web3.js";

const connection = new Connection(clusterApiUrl("devnet"));

const user = await getKeypairFromFile("./pk1.json");

// await airdropIfRequired(
//   connection,
//   user.publicKey,
//   5 * LAMPORTS_PER_SOL,
//   1 * LAMPORTS_PER_SOL
// );

console.log("Loaded user", user.publicKey.toBase58());

const umi = createUmi(connection);
umi.use(mplTokenMetadata());

const umiUser = umi.eddsa.createKeypairFromSecretKey(user.secretKey);
umi.use(keypairIdentity(umiUser));

console.log("Set up Umi instance for user");

const collectionAddress = publicKey(
  "By5DF7JHYaC56PMzKHer7HGEZ99exxrEQRSZFLcCQD8d"
);

const nftAddress = publicKey("3c3XiFvVE8NNcWiZj6mnVJHNr65rHewfQ6KRAerBhx3A");

const transaction = verifyCollectionV1(umi, {
  metadata: findMetadataPda(umi, { mint: nftAddress }),
  collectionMint: collectionAddress,
  authority: umi.identity,
});

await transaction.sendAndConfirm(umi, { confirm: { commitment: "finalized" } });

console.log(
  `✅ NFT ${nftAddress} verified as member of collection ${collectionAddress}! See Explore at ${getExplorerLink(
    "address",
    nftAddress,
    "devnet"
  )}`
);
