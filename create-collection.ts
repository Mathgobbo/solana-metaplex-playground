import {
  createNft,
  fetchDigitalAsset,
  mplTokenMetadata,
} from "@metaplex-foundation/mpl-token-metadata";
import {
  airdropIfRequired,
  getExplorerLink,
  getKeypairFromFile,
} from "@solana-developers/helpers";
import { createUmi } from "@metaplex-foundation/umi-bundle-defaults";

import { clusterApiUrl, Connection, LAMPORTS_PER_SOL } from "@solana/web3.js";
import {
  generateSigner,
  keypairIdentity,
  percentAmount,
} from "@metaplex-foundation/umi";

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

const collectionMint = generateSigner(umi);
const transaction = createNft(umi, {
  mint: collectionMint,
  name: "Beyonders Collection",
  symbol: "BEYCOOL",
  uri: "https://ail6ff6bexzh52w6j46mtji6tiykgft7fyvrb2fhnla5cjy4hhhq.turbo-gateway.com/Ahfil8El8n7q3k88yaUemjCjFn8uKxDop2rB0SccOc8?",
  sellerFeeBasisPoints: percentAmount(0),
  isCollection: true,
});

await transaction.sendAndConfirm(umi, { confirm: { commitment: "finalized" } });

const createdCollectionNft = await fetchDigitalAsset(
  umi,
  collectionMint.publicKey
);

console.log(
  `Created collection 📦! Address is ${getExplorerLink(
    "address",
    createdCollectionNft.mint.publicKey,
    "devnet"
  )}`
);
