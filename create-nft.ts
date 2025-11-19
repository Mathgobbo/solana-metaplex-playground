import {
  createNft,
  fetchDigitalAsset,
  mplTokenMetadata,
} from "@metaplex-foundation/mpl-token-metadata";
import { createUmi } from "@metaplex-foundation/umi-bundle-defaults";
import {
  getExplorerLink,
  getKeypairFromFile,
} from "@solana-developers/helpers";

import {
  generateSigner,
  keypairIdentity,
  percentAmount,
  publicKey,
} from "@metaplex-foundation/umi";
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

console.log("Creating NFT...");

const mint = generateSigner(umi);
const recipient = publicKey("5rTN6GRBnnQHUfu7Hfj11VoBjRkdmfMUcyoY2hWqv4ZW");

const transaction = createNft(umi, {
  mint: mint,
  tokenOwner: recipient,

  name: "Beyonders Space Cowboy",
  uri: "https://bm5xirwo67ojjxv2hianoahm3xurzuxh6twielzkpvtiqm73yb5a.turbo-gateway.com/Czt0Rs733JTeujoA1wDs3ekc0uf07IIvKn1miDP7wHo?",
  sellerFeeBasisPoints: percentAmount(0),
  collection: {
    key: collectionAddress,
    verified: false,
  },
});

await transaction.sendAndConfirm(umi, { confirm: { commitment: "finalized" } });
const createdNft = await fetchDigitalAsset(umi, mint.publicKey);

console.log(
  `Created NFT 🖼️! Address is ${getExplorerLink(
    "address",
    createdNft.mint.publicKey,
    "devnet"
  )}`
);
