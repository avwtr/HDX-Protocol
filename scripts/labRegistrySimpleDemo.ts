import { ethers } from "hardhat";

async function main() {
  console.log("🏛️ HDX Protocol - LabRegistry Demo\n");
  console.log("📋 Demonstrating individual-first lab management and collaboration\n");

  const [signer1, signer2, signer3] = await ethers.getSigners();
  console.log(`👥 Scientific Community:`);
  console.log(`   Dr. Vawter (Lab A): ${signer1.address}`);
  console.log(`   Dr. Lubick (Lab B): ${signer2.address}`);
  console.log(`   Dr. Smith (Lab C): ${signer3.address}\n`);

  // Deploy LabRegistry
  console.log("📦 Deploying LabRegistry...");
  const LabRegistry = await ethers.getContractFactory("LabRegistry");
  const labRegistry = await LabRegistry.deploy();
  await labRegistry.waitForDeployment();
  console.log(`✅ LabRegistry deployed to: ${labRegistry.target}\n`);

  // STEP 1: Individual Labs Register
  console.log("🏛️ STEP 1: Individual Labs Register");
  
  // Lab A - Vawter Research Lab
  const labAId = "vawter-research-lab";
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
  const labBId = "lubick-analytics-lab";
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

  // Lab C - Smith Collaborative Lab
  const labCId = "smith-collaborative-lab";
  await labRegistry.connect(signer3).registerLab(
    labCId,
    "Smith Collaborative Lab",
    "Cross-disciplinary research collaboration and open science initiatives",
    "https://smithcollaborative.org",
    "Remote",
    ["collaboration", "open-science", "interdisciplinary", "research"],
    '{"public": true, "allowCollaborators": true, "autoApprove": true}',
    ["Open Science Foundation", "Research Consortium"]
  );
  console.log(`✅ Lab C registered: ${labCId}\n`);

  // STEP 2: Establish Collaborations
  console.log("🤝 STEP 2: Establish Collaborations");
  
  // Vawter Lab adds Lubick as collaborator
  await labRegistry.connect(signer1).addCollaborator(labAId, signer2.address);
  console.log(`✅ Dr. Vawter added Dr. Lubick as collaborator to ${labAId}`);

  // Lubick Lab adds Smith as collaborator
  await labRegistry.connect(signer2).addCollaborator(labBId, signer3.address);
  console.log(`✅ Dr. Lubick added Dr. Smith as collaborator to ${labBId}`);

  // Smith Lab adds Vawter as collaborator (forming a triangle)
  await labRegistry.connect(signer3).addCollaborator(labCId, signer1.address);
  console.log(`✅ Dr. Smith added Dr. Vawter as collaborator to ${labCId}\n`);

  // STEP 3: Simulate Scientific Activity
  console.log("🔬 STEP 3: Simulate Scientific Activity");
  
  // Lab A creates objects
  await labRegistry.connect(signer1).incrementObjectCount(labAId);
  await labRegistry.connect(signer1).addLabObject(labAId, "excel-dataset-v1");
  await labRegistry.connect(signer1).addLabObject(labAId, "research-paper-v1");
  console.log(`✅ Lab A created 2 scientific objects`);

  // Lab B curates objects
  await labRegistry.connect(signer2).incrementCurationCount(labBId);
  await labRegistry.connect(signer2).addLabCuration(labBId, "excel-dataset-v1-curated");
  await labRegistry.connect(signer2).incrementCurationCount(labBId);
  await labRegistry.connect(signer2).addLabCuration(labBId, "research-paper-v1-reviewed");
  console.log(`✅ Lab B curated 2 scientific objects`);

  // Lab C creates collaborative objects
  await labRegistry.connect(signer3).incrementObjectCount(labCId);
  await labRegistry.connect(signer3).addLabObject(labCId, "collaborative-analysis-v1");
  console.log(`✅ Lab C created 1 collaborative object\n`);

  // STEP 4: Update Reputation Scores
  console.log("⭐ STEP 4: Update Reputation Scores");
  
  await labRegistry.connect(signer1).updateReputationScore(labAId, 850);
  await labRegistry.connect(signer2).updateReputationScore(labBId, 920);
  await labRegistry.connect(signer3).updateReputationScore(labCId, 780);
  console.log(`✅ Reputation scores updated for all labs\n`);

  // STEP 5: Query Lab Information
  console.log("📊 STEP 5: Query Lab Information");
  
  // Get all lab details
  const labA = await labRegistry.getLab(labAId);
  const labB = await labRegistry.getLab(labBId);
  const labC = await labRegistry.getLab(labCId);

  console.log(`🏛️ Lab A (${labAId}):`);
  console.log(`   Name: ${labA.name}`);
  console.log(`   Owner: ${labA.owner}`);
  console.log(`   Reputation: ${labA.reputationScore}`);
  console.log(`   Objects Created: ${labA.objectCount}`);
  console.log(`   Objects Curated: ${labA.curationCount}`);
  console.log(`   Collaborators: ${labA.collaborators.length}`);
  console.log(`   Tags: ${labA.tags.join(", ")}`);

  console.log(`\n🏛️ Lab B (${labBId}):`);
  console.log(`   Name: ${labB.name}`);
  console.log(`   Owner: ${labB.owner}`);
  console.log(`   Reputation: ${labB.reputationScore}`);
  console.log(`   Objects Created: ${labB.objectCount}`);
  console.log(`   Objects Curated: ${labB.curationCount}`);
  console.log(`   Collaborators: ${labB.collaborators.length}`);
  console.log(`   Tags: ${labB.tags.join(", ")}`);

  console.log(`\n🏛️ Lab C (${labCId}):`);
  console.log(`   Name: ${labC.name}`);
  console.log(`   Owner: ${labC.owner}`);
  console.log(`   Reputation: ${labC.reputationScore}`);
  console.log(`   Objects Created: ${labC.objectCount}`);
  console.log(`   Objects Curated: ${labC.curationCount}`);
  console.log(`   Collaborators: ${labC.collaborators.length}`);
  console.log(`   Tags: ${labC.tags.join(", ")}\n`);

  // STEP 6: Search and Discovery
  console.log("🔍 STEP 6: Search and Discovery");
  
  // Search labs by research area
  const blockchainLabs = await labRegistry.searchLabsByTag("blockchain");
  console.log(`🔗 Labs with "blockchain" focus: ${blockchainLabs.length}`);
  blockchainLabs.forEach((labId, index) => {
    console.log(`   ${index + 1}. ${labId}`);
  });

  const analyticsLabs = await labRegistry.searchLabsByTag("analytics");
  console.log(`\n📊 Labs with "analytics" focus: ${analyticsLabs.length}`);
  analyticsLabs.forEach((labId, index) => {
    console.log(`   ${index + 1}. ${labId}`);
  });

  const collaborationLabs = await labRegistry.searchLabsByTag("collaboration");
  console.log(`\n🤝 Labs with "collaboration" focus: ${collaborationLabs.length}`);
  collaborationLabs.forEach((labId, index) => {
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

  // STEP 7: Lab Object Tracking
  console.log("\n📦 STEP 7: Lab Object Tracking");
  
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

  // STEP 8: Lab Management
  console.log("\n⚙️ STEP 8: Lab Management");
  
  // Update lab information
  await labRegistry.connect(signer1).updateLab(
    labAId,
    "Vawter Research Lab (Updated)",
    "Updated description with new research focus",
    "https://vawterresearch-updated.com",
    "San Francisco, CA",
    ["blockchain", "scientific-data", "provenance", "research", "ai"],
    '{"public": true, "allowCollaborators": true, "autoApprove": false, "newFeature": true}',
    ["Stanford University", "HDX Protocol", "AI Research Institute"]
  );
  console.log(`✅ Lab A information updated`);

  // Get updated lab info
  const updatedLabA = await labRegistry.getLab(labAId);
  console.log(`📋 Updated Lab A details:`);
  console.log(`   Name: ${updatedLabA.name}`);
  console.log(`   Description: ${updatedLabA.description}`);
  console.log(`   Tags: ${updatedLabA.tags.join(", ")}`);
  console.log(`   Affiliations: ${updatedLabA.affiliations.join(", ")}`);

  console.log("\n🎉 LabRegistry Demo Complete!");
  console.log("\n📋 Summary:");
  console.log("   • 3 individual labs registered with unique research focuses");
  console.log("   • Cross-lab collaboration network established");
  console.log("   • Scientific activity tracking (objects created/curated)");
  console.log("   • Reputation scoring system implemented");
  console.log("   • Search and discovery functionality working");
  console.log("   • Lab management and updates demonstrated");

  console.log("\n💡 This demonstrates the complete LabRegistry vision:");
  console.log("   • Individual-first lab management");
  console.log("   • Lab-aware scientific collaboration");
  console.log("   • Reputation and activity tracking");
  console.log("   • Searchable lab discovery");
  console.log("   • Flexible lab settings and affiliations");
  console.log("   • Cross-lab object tracking");

  console.log("\n🔗 Integration with HDX Protocol:");
  console.log("   • LabRegistry provides lab context for ObjectRegistry");
  console.log("   • Lab-aware activity logging in ActivityLog");
  console.log("   • Lab-based provenance tracking in ProvenanceGraph");
  console.log("   • Individual reputation feeds into broader reputation system");
}

main().catch((error) => {
  console.error("❌ Error:", error);
  process.exit(1);
});
