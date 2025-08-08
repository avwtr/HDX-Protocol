import { ethers } from "hardhat";
import type { ObjectRegistry, ActivityLog } from "../typechain-types";

async function main() {
  console.log("🧪 Testing Heterodox Protocol Workflow...\n");

  const [signer] = await ethers.getSigners();
  console.log(`👤 Using signer: ${signer.address}\n`);

  // Deploy contracts if not already deployed
  console.log("📦 Deploying contracts...");
  
  const ObjectRegistry = await ethers.getContractFactory("ObjectRegistry");
  const objectRegistry = await ObjectRegistry.deploy();
  await objectRegistry.waitForDeployment();
  console.log(`✅ ObjectRegistry deployed to: ${objectRegistry.target}`);

  const ActivityLog = await ethers.getContractFactory("ActivityLog");
  const activityLog = await ActivityLog.deploy();
  await activityLog.waitForDeployment();
  console.log(`✅ ActivityLog deployed to: ${activityLog.target}\n`);

  // Register a scientific object
  console.log("🔬 Registering scientific object...");
  const objectId = `obj-${Date.now()}`;
  const cid = "bafybeihvjwa6w4xtm5bw2j5v6m5bw2j5v6m5bw2j5v6m5bw2j5v6m5bw2j5";
  
  await objectRegistry.registerObject(
    objectId,
    cid,
    "", // curatedBy (empty for now)
    "upload",
    `https://storacha.link/ipfs/${cid}`,
    "CC-BY-4.0",
    "lab-123",
    new Date().toISOString(),
    "public-global",
    "" // authenticitySignature
  );
  console.log(`✅ Registered object: ${objectId}\n`);

  // Log some activities
  console.log("📝 Logging activities...");
  
  const activityId1 = `act-${Date.now()}-1`;
  await activityLog.recordActivity(
    activityId1,
    "label",
    objectId,
    "object",
    "Sample experiment data",
    new Date().toISOString(),
    "CC-BY-4.0",
    "",
    "public-global"
  );
  console.log(`✅ Logged activity: ${activityId1}`);

  const activityId2 = `act-${Date.now()}-2`;
  await activityLog.recordActivity(
    activityId2,
    "annotate",
    objectId,
    "object",
    "Temperature reading: 25.5°C",
    new Date().toISOString(),
    "CC-BY-4.0",
    "",
    "public-global"
  );
  console.log(`✅ Logged activity: ${activityId2}\n`);

  // Query the data
  console.log("🔍 Querying registered data...");
  
  const object = await objectRegistry.objects(objectId);
  console.log("📊 Object data:", {
    objectId: object.objectId,
    contentHash: object.contentHash,
    createdBy: object.createdBy,
    originType: object.originType,
    labContext: object.labContext,
    environment: object.environment
  });

  const activities = await activityLog.getAllActivities();
  console.log(`📋 Total activities: ${activities.length}`);
  activities.forEach((activity, index) => {
    console.log(`  Activity ${index + 1}:`, {
      activityId: activity.activityId,
      action: activity.action,
      targetObject: activity.targetObject,
      value: activity.value
    });
  });

  console.log("\n🎉 Heterodox Protocol workflow test completed successfully!");
}

main().catch((error) => {
  console.error("❌ Test failed:", error);
  process.exitCode = 1;
});
