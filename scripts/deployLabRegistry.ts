import { ethers } from "hardhat";

async function main() {
  console.log("🏛️ Deploying LabRegistry Contract...\n");

  // Get the signer
  const [signer] = await ethers.getSigners();
  console.log(`👤 Deploying from: ${signer.address}\n`);

  // Deploy LabRegistry
  console.log("📦 Deploying LabRegistry...");
  const LabRegistry = await ethers.getContractFactory("LabRegistry");
  const labRegistry = await LabRegistry.deploy();
  await labRegistry.waitForDeployment();
  console.log(`✅ LabRegistry deployed to: ${labRegistry.target}\n`);

  // Test lab registration
  console.log("🧪 Testing lab registration...");
  
  const labId = "lab-vawter-research";
  const name = "Vawter Research Lab";
  const description = "Cutting-edge research in scientific data provenance and blockchain applications";
  const website = "https://vawterresearch.com";
  const location = "San Francisco, CA";
  const tags = ["blockchain", "scientific-data", "provenance", "research"];
  const settings = '{"public": true, "allowCollaborators": true, "autoApprove": false}';
  const affiliations = ["Stanford University", "HDX Protocol"];

  const tx = await labRegistry.registerLab(
    labId,
    name,
    description,
    website,
    location,
    tags,
    settings,
    affiliations
  );
  await tx.wait();
  console.log(`✅ Lab registered: ${labId}`);

  // Test lab retrieval
  const lab = await labRegistry.getLab(labId);
  console.log(`📋 Lab details:`);
  console.log(`   Name: ${lab.name}`);
  console.log(`   Owner: ${lab.owner}`);
  console.log(`   Description: ${lab.description}`);
  console.log(`   Reputation Score: ${lab.reputationScore}`);
  console.log(`   Object Count: ${lab.objectCount}`);
  console.log(`   Curation Count: ${lab.curationCount}`);
  console.log(`   Tags: ${lab.tags.join(", ")}`);
  console.log(`   Affiliations: ${lab.affiliations.join(", ")}`);

  // Test getting labs by owner
  const userLabs = await labRegistry.getLabsByOwner(signer.address);
  console.log(`\n👤 Labs owned by ${signer.address}:`);
  userLabs.forEach((labId, index) => {
    console.log(`   ${index + 1}. ${labId}`);
  });

  console.log("\n🎉 LabRegistry deployment and testing complete!");
  console.log(`📄 Contract address: ${labRegistry.target}`);
}

main().catch((error) => {
  console.error("❌ Error:", error);
  process.exit(1);
});
