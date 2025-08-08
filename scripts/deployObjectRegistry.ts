import { ethers } from "hardhat";

async function main() {
  const ObjectRegistry = await ethers.getContractFactory("ObjectRegistry");
  const objectRegistry = await ObjectRegistry.deploy();

  await objectRegistry.waitForDeployment();

  console.log(`✅ ObjectRegistry deployed to: ${objectRegistry.target}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
