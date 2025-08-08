import { ethers } from "hardhat";
import { readFileSync } from "fs";
import { basename } from "path";
import type { ObjectRegistry } from "../typechain-types";
import "dotenv/config";

// Note: Storacha imports are commented out until packages are installed
// import { StoreConf, StoreClient } from "@web3-storage/stor";
// import { importDAG } from "@ucan/transport";

async function main() {
  // Setup Storacha client (via local CLI UCAN proof)
  // const storeConf = await StoreConf.load();
  // const client = new StoreClient({ storeConf });

  // Read file
  const filePath = "data/sample.txt";
  const buffer = readFileSync(filePath);
  const fileName = basename(filePath);

  // Upload file to Storacha
  console.log("📦 Uploading file to Storacha...");
  // const upload = await client.uploadFile(new Blob([buffer]), fileName);
  // const cid = upload.root.toString();
  
  // For now, use a mock CID until Storacha is properly set up
  const cid = "bafybeihvjwa6w4xtm5bw2j5v6m5bw2j5v6m5bw2j5v6m5bw2j5v6m5bw2j5";
  console.log(`✅ Uploaded to CID: ${cid}`);

  // Register metadata on-chain
  console.log("🔗 Connecting to ObjectRegistry...");

  const [signer] = await ethers.getSigners();

  // Replace this with your actual deployed address
  const objectRegistryAddress = "0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0";

  // Get the contract with proper typing
  const ObjectRegistry = await ethers.getContractFactory("ObjectRegistry");
  const contract = ObjectRegistry.attach(objectRegistryAddress).connect(signer) as ObjectRegistry;

  // Fake example metadata
  const objectId = `obj-${Date.now()}`;
  const curatedBy = ""; // can be address or empty
  const originType = "upload";
  const sourceLink = `https://storacha.link/ipfs/${cid}`;
  const license = "CC-BY-4.0";
  const labContext = "lab-123";
  const timestamp = new Date().toISOString();
  const environment = "public-global";
  const authenticitySignature = ""; // optional, null for now

  console.log("📝 Registering object on-chain...");

  await contract.registerObject(
    objectId,
    cid,
    curatedBy,
    originType,
    sourceLink,
    license,
    labContext,
    timestamp,
    environment,
    authenticitySignature
  );

  console.log(`✅ Registered object ${objectId} on-chain with CID: ${cid}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
