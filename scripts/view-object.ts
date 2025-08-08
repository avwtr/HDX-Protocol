// scripts/view-object.ts
import { ethers } from "hardhat";
import type { ObjectRegistry, ActivityLog } from "../typechain-types";

async function main() {
  const [signer] = await ethers.getSigners();

  const address = "0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0"; // your deployed ObjectRegistry
  
  // Get the contract factory and attach to deployed address
  const ObjectRegistry = await ethers.getContractFactory("ObjectRegistry");
  const contract = ObjectRegistry.attach(address).connect(signer) as ObjectRegistry;

  const objectId = "example-id";
  
  // Access the objects mapping using the correct method
  try {
    const object = await contract.objects(objectId);
    console.log("🔍 Object:", object);
  } catch (error) {
    console.log("❌ Error accessing object:", error);
  }
  
  // Also try to get all activities if ActivityLog is deployed
  try {
    const ActivityLog = await ethers.getContractFactory("ActivityLog");
    const activityLogAddress = "0x..."; // Replace with actual ActivityLog address
    const activityLog = ActivityLog.attach(activityLogAddress).connect(signer) as ActivityLog;
    
    const activities = await activityLog.getAllActivities();
    console.log("📊 Activities:", activities);
  } catch (error) {
    console.log("ActivityLog not deployed or not accessible");
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
