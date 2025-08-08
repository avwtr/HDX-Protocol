import { ethers } from "hardhat";

async function main() {
  console.log("🔍 HDX Protocol - Smart Contract Explorer\n");

  const [signer] = await ethers.getSigners();
  console.log(`👤 Connected as: ${signer.address}\n`);

  // Contract addresses from deployment
  const objectRegistryAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
  const activityLogAddress = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512";

  console.log("📋 Contract Addresses:");
  console.log(`   ObjectRegistry: ${objectRegistryAddress}`);
  console.log(`   ActivityLog: ${activityLogAddress}\n`);

  // Get contract instances
  const ObjectRegistry = await ethers.getContractFactory("ObjectRegistry");
  const ActivityLog = await ethers.getContractFactory("ActivityLog");
  
  const objectRegistry = ObjectRegistry.attach(objectRegistryAddress).connect(signer);
  const activityLog = ActivityLog.attach(activityLogAddress).connect(signer);

  // Get contract code
  const objectRegistryCode = await ethers.provider.getCode(objectRegistryAddress);
  const activityLogCode = await ethers.provider.getCode(activityLogAddress);

  console.log("📄 Contract Deployment Status:");
  console.log(`   ObjectRegistry deployed: ${objectRegistryCode !== "0x" ? "✅ Yes" : "❌ No"}`);
  console.log(`   ActivityLog deployed: ${activityLogCode !== "0x" ? "✅ Yes" : "❌ No"}\n`);

  // Get recent transactions
  console.log("🔄 Recent Transactions:");
  const latestBlock = await ethers.provider.getBlockNumber();
  
  for (let i = Math.max(1, latestBlock - 10); i <= latestBlock; i++) {
    const block = await ethers.provider.getBlock(i, true);
    if (block && block.transactions.length > 0) {
      for (const tx of block.transactions) {
        if (typeof tx === 'object' && tx.to) {
          if (tx.to.toLowerCase() === objectRegistryAddress.toLowerCase() || 
              tx.to.toLowerCase() === activityLogAddress.toLowerCase()) {
            console.log(`   Block ${i}: ${tx.hash}`);
            console.log(`     From: ${tx.from}`);
            console.log(`     To: ${tx.to}`);
            console.log(`     Gas Used: ${tx.gasLimit?.toString() || 'N/A'}`);
            console.log("");
          }
        }
      }
    }
  }

  // Try to get registered objects (if any exist)
  console.log("📊 Registered Objects:");
  try {
    // Try some common object IDs that might exist
    const testIds = [
      "obj-1754582949812", // from earlier test
      "demo-obj-" + Date.now(),
      "test-object"
    ];

    for (const objectId of testIds) {
      try {
        const object = await objectRegistry.objects(objectId);
        if (object && object.objectId !== "") {
          console.log(`\n   Object ID: ${object.objectId}`);
          console.log(`   Content Hash: ${object.contentHash}`);
          console.log(`   Created By: ${object.createdBy}`);
          console.log(`   Origin Type: ${object.originType}`);
          console.log(`   Lab Context: ${object.labContext}`);
          console.log(`   Environment: ${object.environment}`);
          console.log(`   License: ${object.license}`);
          console.log(`   Timestamp: ${object.timestamp}`);
        }
      } catch (error) {
        // Object doesn't exist, continue
      }
    }
  } catch (error) {
    console.log("   No objects found or error reading objects");
  }

  // Get activities
  console.log("\n📝 Activities:");
  try {
    const activities = await activityLog.getAllActivities();
    if (activities && activities.length > 0) {
      activities.forEach((activity, index) => {
        console.log(`\n   Activity ${index + 1}:`);
        console.log(`     ID: ${activity.activityId}`);
        console.log(`     Action: ${activity.action}`);
        console.log(`     Target: ${activity.targetObject}`);
        console.log(`     Value: ${activity.value}`);
        console.log(`     Performed By: ${activity.performedBy}`);
        console.log(`     Timestamp: ${activity.timestamp}`);
      });
    } else {
      console.log("   No activities found");
    }
  } catch (error) {
    console.log("   Error reading activities:", error.message);
  }

  // Contract ABI information
  console.log("\n🔧 Contract Interface:");
  console.log("   ObjectRegistry Functions:");
  console.log("     - registerObject(string,string,string,string,string,string,string,string,string,string)");
  console.log("     - objects(string) view returns (ScientificObject)");
  console.log("     - ObjectRegistered event");
  
  console.log("\n   ActivityLog Functions:");
  console.log("     - recordActivity(string,string,string,string,string,string,string,string,string)");
  console.log("     - getAllActivities() view returns (Activity[])");
  console.log("     - ActivityRecorded event");

  console.log("\n🎉 Contract exploration complete!");
}

main().catch((error) => {
  console.error("❌ Error exploring contracts:", error);
  process.exitCode = 1;
});
