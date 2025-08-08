import { ethers } from "hardhat";

async function main() {
  console.log("🔗 Deploying ProvenanceGraph Contract...\n");

  // Get the signer
  const [signer] = await ethers.getSigners();
  console.log(`👤 Deploying from: ${signer.address}\n`);

  // Deploy ObjectRegistry first (if not already deployed)
  console.log("📦 Deploying ObjectRegistry...");
  const ObjectRegistry = await ethers.getContractFactory("ObjectRegistry");
  const objectRegistry = await ObjectRegistry.deploy();
  await objectRegistry.waitForDeployment();
  console.log(`✅ ObjectRegistry deployed to: ${objectRegistry.target}`);

  // Deploy ActivityLog
  console.log("📝 Deploying ActivityLog...");
  const ActivityLog = await ethers.getContractFactory("ActivityLog");
  const activityLog = await ActivityLog.deploy();
  await activityLog.waitForDeployment();
  console.log(`✅ ActivityLog deployed to: ${activityLog.target}`);

  // Deploy ProvenanceGraph with references to other contracts
  console.log("🔗 Deploying ProvenanceGraph...");
  const ProvenanceGraph = await ethers.getContractFactory("ProvenanceGraph");
  const provenanceGraph = await ProvenanceGraph.deploy(
    objectRegistry.target,
    activityLog.target
  );
  await provenanceGraph.waitForDeployment();
  console.log(`✅ ProvenanceGraph deployed to: ${provenanceGraph.target}\n`);

  // Verify the connections
  console.log("🔍 Verifying contract connections...");
  const connectedObjectRegistry = await provenanceGraph.objectRegistry();
  const connectedActivityLog = await provenanceGraph.activityLog();
  
  console.log(`   ObjectRegistry reference: ${connectedObjectRegistry}`);
  console.log(`   ActivityLog reference: ${connectedActivityLog}`);
  console.log(`   Expected ObjectRegistry: ${objectRegistry.target}`);
  console.log(`   Expected ActivityLog: ${activityLog.target}`);
  
  if (connectedObjectRegistry === objectRegistry.target && 
      connectedActivityLog === activityLog.target) {
    console.log("✅ Contract connections verified successfully!\n");
  } else {
    console.log("❌ Contract connections verification failed!\n");
  }

  console.log("📋 Deployment Summary:");
  console.log(`   ObjectRegistry: ${objectRegistry.target}`);
  console.log(`   ActivityLog: ${activityLog.target}`);
  console.log(`   ProvenanceGraph: ${provenanceGraph.target}`);
  console.log("\n🎉 ProvenanceGraph deployment complete!");
  console.log("\n💡 Next steps:");
  console.log("   1. Use ProvenanceGraph to track object relationships");
  console.log("   2. Add objects and activities to the graph");
  console.log("   3. Query provenance chains and relationships");
}

main().catch((error) => {
  console.error("❌ Error deploying ProvenanceGraph:", error);
  process.exitCode = 1;
});
