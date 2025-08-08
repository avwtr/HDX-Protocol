import { ethers } from "hardhat";

async function main() {
  console.log("🏛️ HDX Protocol - LabRegistry Integration Demo\n");
  console.log("📋 Demonstrating lab-aware scientific collaboration\n");

  const [signer1, signer2, signer3] = await ethers.getSigners();
  console.log(`👥 Actors:`);
  console.log(`   Lab A Owner: ${signer1.address}`);
  console.log(`   Lab B Owner: ${signer2.address}`);
  console.log(`   Lab C Owner: ${signer3.address}\n`);

  // Deploy all contracts
  console.log("📦 Deploying contracts...");
  const ObjectRegistry = await ethers.getContractFactory("ObjectRegistry");
  const objectRegistry = await ObjectRegistry.deploy();
  await objectRegistry.waitForDeployment();
  console.log(`✅ ObjectRegistry: ${objectRegistry.target}`);

  const ActivityLog = await ethers.getContractFactory("ActivityLog");
  const activityLog = await ActivityLog.deploy();
  await activityLog.waitForDeployment();
  console.log(`✅ ActivityLog: ${activityLog.target}`);

  const LabRegistry = await ethers.getContractFactory("LabRegistry");
  const labRegistry = await LabRegistry.deploy();
  await labRegistry.waitForDeployment();
  console.log(`✅ LabRegistry: ${labRegistry.target}\n`);

  // STEP 1: Register Labs
  console.log("🏛️ STEP 1: Registering Labs");
  
  // Lab A - Vawter Research Lab
  const labAId = "lab-vawter-research";
  await labRegistry.connect(signer1).registerLab(
    labAId,
    "Vawter Research Lab",
    "Cutting-edge research in scientific data provenance and blockchain applications",
    "https://vawterresearch.com",
    "San Francisco, CA",
    ["blockchain", "scientific-data", "provenance", "research"],
    '{"public": true, "allowCollaborators": true, "autoApprove": false}',
    ["Stanford University", "HDX Protocol"]
  );
  console.log(`✅ Lab A registered: ${labAId}`);

  // Lab B - Lubick Analytics Lab
  const labBId = "lab-lubick-analytics";
  await labRegistry.connect(signer2).registerLab(
    labBId,
    "Lubick Analytics Lab",
    "Advanced data analytics and machine learning for scientific research",
    "https://lubickanalytics.com",
    "Boston, MA",
    ["analytics", "machine-learning", "data-science", "research"],
    '{"public": true, "allowCollaborators": true, "autoApprove": true}',
    ["MIT", "Data Science Institute"]
  );
  console.log(`✅ Lab B registered: ${labBId}`);

  // Lab C - Collaborative Research Lab
  const labCId = "lab-collaborative-research";
  await labRegistry.connect(signer3).registerLab(
    labCId,
    "Collaborative Research Lab",
    "Cross-disciplinary research collaboration and open science initiatives",
    "https://collaborativeresearch.org",
    "Remote",
    ["collaboration", "open-science", "interdisciplinary", "research"],
    '{"public": true, "allowCollaborators": true, "autoApprove": true}',
    ["Open Science Foundation", "Research Consortium"]
  );
  console.log(`✅ Lab C registered: ${labCId}\n`);

  // STEP 2: Add Collaborators
  console.log("👥 STEP 2: Adding Collaborators");
  
  // Add Lab B owner as collaborator to Lab A
  await labRegistry.connect(signer1).addCollaborator(labAId, signer2.address);
  console.log(`✅ Added ${signer2.address} as collaborator to ${labAId}`);

  // Add Lab C owner as collaborator to Lab B
  await labRegistry.connect(signer2).addCollaborator(labBId, signer3.address);
  console.log(`✅ Added ${signer3.address} as collaborator to ${labBId}\n`);

  // STEP 3: Lab A Creates Scientific Object
  console.log("🔬 STEP 3: Lab A Creates Scientific Object");
  
  const objectId = `excel-${Date.now()}-lab-a`;
  const contentHash = "bafybeihvjwa6w4xtm5bw2j5v6m5bw2j5v6m5bw2j5v6m5bw2j5v6m5bw2j5-lab-a";
  
  await objectRegistry.connect(signer1).registerObject(
    objectId,
    contentHash,
    "", // no curator yet
    "upload",
    `https://ipfs.io/ipfs/${contentHash}`,
    "CC-BY-4.0",
    labAId, // Use lab ID as lab context
    new Date().toISOString(),
    "public-global",
    "",
    "Initial experimental dataset with 1000 data points from Vawter Research Lab",
    "", // no parent
    "" // no modifications
  );
  console.log(`✅ Object registered: ${objectId}`);

  // Update lab statistics
  await labRegistry.connect(signer1).incrementObjectCount(labAId);
  await labRegistry.connect(signer1).addLabObject(labAId, objectId);
  console.log(`✅ Lab A object count updated`);

  // Log creation activity
  const createActivityId = `act-${Date.now()}-create`;
  await activityLog.connect(signer1).recordActivity(
    createActivityId,
    "create",
    objectId,
    "object",
    "Created initial experimental dataset in Vawter Research Lab",
    new Date().toISOString(),
    "CC-BY-4.0",
    "",
    "public-global"
  );
  console.log(`✅ Creation activity logged: ${createActivityId}\n`);

  // STEP 4: Lab B Discovers and Curates Object
  console.log("🔍 STEP 4: Lab B Discovers and Curates Object");
  
  const curatedObjectId = `excel-${Date.now()}-lab-b-curated`;
  const curatedContentHash = "bafybeihvjwa6w4xtm5bw2j5v6m5bw2j5v6m5bw2j5v6m5bw2j5v6m5bw2j5-lab-b";
  
  await objectRegistry.connect(signer2).registerObject(
    curatedObjectId,
    curatedContentHash,
    signer1.address, // original creator
    "curated",
    `https://ipfs.io/ipfs/${curatedContentHash}`,
    "CC-BY-4.0",
    labBId, // Lab B context
    new Date().toISOString(),
    "public-global",
    "",
    "Enhanced dataset with analytics and validation from Lubick Analytics Lab",
    objectId, // parent object
    "Added statistical analysis, data validation, and enhanced metadata"
  );
  console.log(`✅ Curated object registered: ${curatedObjectId}`);

  // Update lab statistics
  await labRegistry.connect(signer2).incrementCurationCount(labBId);
  await labRegistry.connect(signer2).addLabCuration(labBId, curatedObjectId);
  console.log(`✅ Lab B curation count updated`);

  // Log curation activity
  const curateActivityId = `act-${Date.now()}-curate`;
  await activityLog.connect(signer2).recordActivity(
    curateActivityId,
    "curate",
    objectId,
    "object",
    "Enhanced dataset with analytics in Lubick Analytics Lab",
    new Date().toISOString(),
    "CC-BY-4.0",
    "",
    "public-global"
  );
  console.log(`✅ Curation activity logged: ${curateActivityId}\n`);

  // STEP 5: Lab C Collaborates and Modifies
  console.log("🤝 STEP 5: Lab C Collaborates and Modifies");
  
  const modifiedObjectId = `excel-${Date.now()}-lab-c-modified`;
  const modifiedContentHash = "bafybeihvjwa6w4xtm5bw2j5v6m5bw2j5v6m5bw2j5v6m5bw2j5v6m5bw2j5-lab-c";
  
  await objectRegistry.connect(signer3).registerObject(
    modifiedObjectId,
    modifiedContentHash,
    signer1.address, // original creator
    "modified",
    `https://ipfs.io/ipfs/${modifiedContentHash}`,
    "CC-BY-4.0",
    labCId, // Lab C context
    new Date().toISOString(),
    "public-global",
    "",
    "Cross-validated dataset with collaborative insights from Collaborative Research Lab",
    curatedObjectId, // parent object
    "Added cross-validation analysis, collaborative insights, and open science annotations"
  );
  console.log(`✅ Modified object registered: ${modifiedObjectId}`);

  // Update lab statistics
  await labRegistry.connect(signer3).incrementObjectCount(labCId);
  await labRegistry.connect(signer3).addLabObject(labCId, modifiedObjectId);
  console.log(`✅ Lab C object count updated`);

  // Log modification activity
  const modifyActivityId = `act-${Date.now()}-modify`;
  await activityLog.connect(signer3).recordActivity(
    modifyActivityId,
    "modify",
    curatedObjectId,
    "object",
    "Enhanced dataset with collaborative insights in Collaborative Research Lab",
    new Date().toISOString(),
    "CC-BY-4.0",
    "",
    "public-global"
  );
  console.log(`✅ Modification activity logged: ${modifyActivityId}\n`);

  // STEP 6: Update Reputation Scores
  console.log("⭐ STEP 6: Updating Reputation Scores");
  
  await labRegistry.connect(signer1).updateReputationScore(labAId, 850);
  await labRegistry.connect(signer2).updateReputationScore(labBId, 920);
  await labRegistry.connect(signer3).updateReputationScore(labCId, 780);
  console.log(`✅ Reputation scores updated for all labs\n`);

  // STEP 7: Query Lab Information
  console.log("📊 STEP 7: Querying Lab Information");
  
  // Get Lab A details
  const labA = await labRegistry.getLab(labAId);
  console.log(`🏛️ Lab A (${labAId}):`);
  console.log(`   Name: ${labA.name}`);
  console.log(`   Owner: ${labA.owner}`);
  console.log(`   Reputation: ${labA.reputationScore}`);
  console.log(`   Objects Created: ${labA.objectCount}`);
  console.log(`   Objects Curated: ${labA.curationCount}`);
  console.log(`   Collaborators: ${labA.collaborators.length}`);
  console.log(`   Tags: ${labA.tags.join(", ")}`);

  // Get Lab B details
  const labB = await labRegistry.getLab(labBId);
  console.log(`\n🏛️ Lab B (${labBId}):`);
  console.log(`   Name: ${labB.name}`);
  console.log(`   Owner: ${labB.owner}`);
  console.log(`   Reputation: ${labB.reputationScore}`);
  console.log(`   Objects Created: ${labB.objectCount}`);
  console.log(`   Objects Curated: ${labB.curationCount}`);
  console.log(`   Collaborators: ${labB.collaborators.length}`);
  console.log(`   Tags: ${labB.tags.join(", ")}`);

  // Get Lab C details
  const labC = await labRegistry.getLab(labCId);
  console.log(`\n🏛️ Lab C (${labCId}):`);
  console.log(`   Name: ${labC.name}`);
  console.log(`   Owner: ${labC.owner}`);
  console.log(`   Reputation: ${labC.reputationScore}`);
  console.log(`   Objects Created: ${labC.objectCount}`);
  console.log(`   Objects Curated: ${labC.curationCount}`);
  console.log(`   Collaborators: ${labC.collaborators.length}`);
  console.log(`   Tags: ${labC.tags.join(", ")}\n`);

  // STEP 8: Search and Discovery
  console.log("🔍 STEP 8: Search and Discovery");
  
  // Search labs by tag
  const blockchainLabs = await labRegistry.searchLabsByTag("blockchain");
  console.log(`🔗 Labs with "blockchain" tag: ${blockchainLabs.length}`);
  blockchainLabs.forEach((labId, index) => {
    console.log(`   ${index + 1}. ${labId}`);
  });

  const analyticsLabs = await labRegistry.searchLabsByTag("analytics");
  console.log(`\n📊 Labs with "analytics" tag: ${analyticsLabs.length}`);
  analyticsLabs.forEach((labId, index) => {
    console.log(`   ${index + 1}. ${labId}`);
  });

  // Get top labs by reputation
  const topLabs = await labRegistry.getTopLabsByReputation(3);
  console.log(`\n🏆 Top 3 labs by reputation:`);
  topLabs.forEach((labId, index) => {
    console.log(`   ${index + 1}. ${labId}`);
  });

  // Get active labs
  const activeLabs = await labRegistry.getActiveLabs();
  console.log(`\n✅ Active labs: ${activeLabs.length}`);
  activeLabs.forEach((labId, index) => {
    console.log(`   ${index + 1}. ${labId}`);
  });

  // STEP 9: Lab Object Tracking
  console.log("\n📦 STEP 9: Lab Object Tracking");
  
  // Get objects created by each lab
  const labAObjects = await labRegistry.getLabObjects(labAId);
  console.log(`🔬 Objects created by Lab A: ${labAObjects.length}`);
  labAObjects.forEach((objectId, index) => {
    console.log(`   ${index + 1}. ${objectId}`);
  });

  const labBCurations = await labRegistry.getLabCurations(labBId);
  console.log(`\n🔍 Objects curated by Lab B: ${labBCurations.length}`);
  labBCurations.forEach((objectId, index) => {
    console.log(`   ${index + 1}. ${objectId}`);
  });

  const labCObjects = await labRegistry.getLabObjects(labCId);
  console.log(`\n🤝 Objects created by Lab C: ${labCObjects.length}`);
  labCObjects.forEach((objectId, index) => {
    console.log(`   ${index + 1}. ${objectId}`);
  });

  console.log("\n🎉 LabRegistry Integration Demo Complete!");
  console.log("\n📋 Summary:");
  console.log("   • 3 labs registered with different research focuses");
  console.log("   • Cross-lab collaboration established");
  console.log("   • Scientific objects tracked by lab context");
  console.log("   • Reputation scores and statistics maintained");
  console.log("   • Search and discovery functionality working");
  console.log("   • Complete lab-aware provenance tracking");

  console.log("\n💡 This demonstrates the complete vision from your whitepaper:");
  console.log("   • Individual-first lab management");
  console.log("   • Lab-aware scientific collaboration");
  console.log("   • Reputation and activity tracking");
  console.log("   • Cross-lab object provenance");
  console.log("   • Searchable lab discovery");
}

main().catch((error) => {
  console.error("❌ Error:", error);
  process.exit(1);
});
