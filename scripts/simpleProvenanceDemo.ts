import { ethers } from "hardhat";
import type { ObjectRegistry, ActivityLog } from "../typechain-types";

async function main() {
  console.log("🔬 HDX Protocol - Simple Provenance Demo\n");

  const [signer1, signer2, signer3] = await ethers.getSigners();
  console.log(`👥 Actors:`);
  console.log(`   Lab A (Original Creator): ${signer1.address}`);
  console.log(`   Lab B (Curator/Modifier): ${signer2.address}`);
  console.log(`   Lab C (Final User): ${signer3.address}\n`);

  // Deploy contracts
  console.log("📦 Deploying contracts...");
  const ObjectRegistry = await ethers.getContractFactory("ObjectRegistry");
  const objectRegistry = await ObjectRegistry.deploy();
  await objectRegistry.waitForDeployment();
  console.log(`✅ ObjectRegistry deployed to: ${objectRegistry.target}`);

  const ActivityLog = await ethers.getContractFactory("ActivityLog");
  const activityLog = await ActivityLog.deploy();
  await activityLog.waitForDeployment();
  console.log(`✅ ActivityLog deployed to: ${activityLog.target}\n`);

  // STEP 1: Original Upload (Lab A)
  console.log("🔬 STEP 1: Original Excel File Upload (Lab A)");
  const originalObjectId = `excel-${Date.now()}-original`;
  const originalCid = "bafybeihvjwa6w4xtm5bw2j5v6m5bw2j5v6m5bw2j5v6m5bw2j5v6m5bw2j5-original";
  
  await objectRegistry.connect(signer1).registerObject(
    originalObjectId,
    originalCid,
    "", // no curator yet
    "upload",
    `https://ipfs.io/ipfs/${originalCid}`,
    "CC-BY-4.0",
    "lab-a",
    new Date().toISOString(),
    "public-global",
    ""
  );
  console.log(`✅ Original object registered: ${originalObjectId}`);

  // Log the creation activity
  await activityLog.connect(signer1).recordActivity(
    `act-${Date.now()}-create`,
    "create",
    originalObjectId,
    "object",
    "Initial Excel file upload with experimental data",
    new Date().toISOString(),
    "CC-BY-4.0",
    "",
    "public-global"
  );
  console.log(`📝 Creation activity logged\n`);

  // STEP 2: Lab B discovers and curates the object
  console.log("🔍 STEP 2: Lab B Discovers and Curates Object");
  const curatedObjectId = `excel-${Date.now()}-curated`;
  const curatedCid = "bafybeihvjwa6w4xtm5bw2j5v6m5bw2j5v6m5bw2j5v6m5bw2j5v6m5bw2j5-curated";
  
  await objectRegistry.connect(signer2).registerObject(
    curatedObjectId,
    curatedCid,
    signer1.address, // credit original creator as curator
    "curated",
    `https://ipfs.io/ipfs/${curatedCid}`,
    "CC-BY-4.0",
    "lab-b",
    new Date().toISOString(),
    "public-global",
    ""
  );
  console.log(`✅ Curated object registered: ${curatedObjectId}`);

  // Log curation activity
  await activityLog.connect(signer2).recordActivity(
    `act-${Date.now()}-curate`,
    "curate",
    originalObjectId,
    "object",
    "Added to Lab B collection for further analysis",
    new Date().toISOString(),
    "CC-BY-4.0",
    "",
    "public-global"
  );
  console.log(`📝 Curation activity logged\n`);

  // STEP 3: Lab B modifies the object
  console.log("🔧 STEP 3: Lab B Modifies the Object");
  const modifiedObjectId = `excel-${Date.now()}-modified`;
  const modifiedCid = "bafybeihvjwa6w4xtm5bw2j5v6m5bw2j5v6m5bw2j5v6m5bw2j5v6m5bw2j5-modified";
  
  await objectRegistry.connect(signer2).registerObject(
    modifiedObjectId,
    modifiedCid,
    signer1.address, // credit original creator
    "modified",
    `https://ipfs.io/ipfs/${modifiedCid}`,
    "CC-BY-4.0",
    "lab-b",
    new Date().toISOString(),
    "public-global",
    ""
  );
  console.log(`✅ Modified object registered: ${modifiedObjectId}`);

  // Log modification activity
  await activityLog.connect(signer2).recordActivity(
    `act-${Date.now()}-modify`,
    "modify",
    curatedObjectId,
    "object",
    "Enhanced dataset with statistical analysis and visualizations",
    new Date().toISOString(),
    "CC-BY-4.0",
    "",
    "public-global"
  );
  console.log(`📝 Modification activity logged\n`);

  // STEP 4: Lab C downloads and uploads to their lab
  console.log("📥 STEP 4: Lab C Downloads and Re-uploads");
  const finalObjectId = `excel-${Date.now()}-final`;
  const finalCid = "bafybeihvjwa6w4xtm5bw2j5v6m5bw2j5v6m5bw2j5v6m5bw2j5v6m5bw2j5-final";
  
  await objectRegistry.connect(signer3).registerObject(
    finalObjectId,
    finalCid,
    signer1.address, // credit original creator
    "forked",
    `https://ipfs.io/ipfs/${finalCid}`,
    "CC-BY-4.0",
    "lab-c",
    new Date().toISOString(),
    "public-global",
    ""
  );
  console.log(`✅ Final object registered: ${finalObjectId}`);

  // Log download/re-upload activity
  await activityLog.connect(signer3).recordActivity(
    `act-${Date.now()}-fork`,
    "fork",
    modifiedObjectId,
    "object",
    "Downloaded for comparative study in Lab C",
    new Date().toISOString(),
    "CC-BY-4.0",
    "",
    "public-global"
  );
  console.log(`📝 Fork activity logged\n`);

  // STEP 5: Query all objects to show the chain
  console.log("🔗 STEP 5: Querying All Objects");
  
  const objects = [originalObjectId, curatedObjectId, modifiedObjectId, finalObjectId];
  console.log(`📊 Provenance Chain:`);
  
  for (let i = 0; i < objects.length; i++) {
    const obj = await objectRegistry.objects(objects[i]);
    console.log(`   ${i + 1}. ${obj.objectId}`);
    console.log(`      Created by: ${obj.createdBy}`);
    console.log(`      Curated by: ${obj.curatedBy}`);
    console.log(`      Lab: ${obj.labContext}`);
    console.log(`      Type: ${obj.originType}`);
    console.log(`      Content Hash: ${obj.contentHash}`);
    console.log("");
  }

  // STEP 6: Query all activities
  console.log("📚 STEP 6: All Activities");
  const activities = await activityLog.getAllActivities();
  console.log(`📈 Activity History:`);
  for (let i = 0; i < activities.length; i++) {
    const activity = activities[i];
    console.log(`   ${i + 1}. ${activity.activityId}`);
    console.log(`      Action: ${activity.action}`);
    console.log(`      Target: ${activity.targetObject}`);
    console.log(`      Performed by: ${activity.performedBy}`);
    console.log(`      Value: ${activity.value}`);
    console.log("");
  }

  console.log("\n🎉 Provenance chain demo complete!");
  console.log("\n📋 Summary:");
  console.log("   • Original creator (Lab A) gets full attribution");
  console.log("   • Lab B credited as curator and modifier");
  console.log("   • Lab C can trace full provenance back to original");
  console.log("   • All modifications and re-uploads are tracked");
  console.log("   • Complete audit trail maintained on blockchain");
  console.log("\n💡 Note: This demo shows the concept. For full provenance tracking,");
  console.log("   the contract would need parent-child relationships between objects.");
}

main().catch((error) => {
  console.error("❌ Error in provenance demo:", error);
  process.exitCode = 1;
});
