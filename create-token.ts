import {
  createFungible,
  createNft,
  fetchDigitalAsset,
  mintV1,
  mplTokenMetadata,
  TokenStandard,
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

console.log("Creating Token...");

const recipient = publicKey("5rTN6GRBnnQHUfu7Hfj11VoBjRkdmfMUcyoY2hWqv4ZW");

const mint = generateSigner(umi);

const transaction = createFungible(umi, {
  mint: mint,
  name: "Beyonders Token",
  uri: "https://nkb67kddmuycesbdrifqvrvfvi24mzs3rpzifojhzssppq5kugjq.turbo-gateway.com/aoPvqGNlMCJII4oLCsalqjXGZluL8oK5J8yk98OqoZM?",
  symbol: "BYC",
  sellerFeeBasisPoints: percentAmount(2),
  decimals: 9,
});

await transaction.sendAndConfirm(umi, { confirm: { commitment: "finalized" } });

const createdToken = await fetchDigitalAsset(umi, mint.publicKey);

console.log(
  `Created Token 🪙! Address is ${getExplorerLink(
    "address",
    createdToken.mint.publicKey,
    "devnet"
  )}`
);

const mintResponse = await mintV1(umi, {
  mint: mint.publicKey,
  tokenStandard: TokenStandard.Fungible,
  amount: 100,
  tokenOwner: recipient,
}).sendAndConfirm(umi, { confirm: { commitment: "finalized" } });

console.log("Minted new tokens!!!! Mint response: " + mintResponse.signature);
