import { ethers } from "hardhat";

async function main() {
  const ActivityLog = await ethers.getContractFactory("ActivityLog");
  const activityLog = await ActivityLog.deploy();

  await activityLog.waitForDeployment();

  console.log(`✅ ActivityLog deployed to: ${activityLog.target}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
