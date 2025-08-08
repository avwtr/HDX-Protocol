import { ethers } from "hardhat";

async function main() {
  console.log("🏛️ HDX Protocol - Simple Demo\n");
  console.log("📋 Demonstrating basic functionality with current contract version\n");

  const [signer1, signer2, signer3] = await ethers.getSigners();
  console.log(`👥 Scientific Community:`);
  console.log(`   Dr. Vawter: ${signer1.address}`);
  console.log(`   Dr. Lubick: ${signer2.address}`);
  console.log(`   Dr. Smith: ${signer3.address}\n`);

  // Deploy all 4 core contracts
  console.log("📦 Deploying all 4 core contracts...");
  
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
  console.log(`✅ LabRegistry: ${labRegistry.target}`);

  const ProvenanceGraph = await ethers.getContractFactory("ProvenanceGraph");
  const provenanceGraph = await ProvenanceGraph.deploy(objectRegistry.target, activityLog.target);
  await provenanceGraph.waitForDeployment();
  console.log(`✅ ProvenanceGraph: ${provenanceGraph.target}\n`);

  // STEP 1: Lab Creation Events
  console.log("🏛️ STEP 1: Lab Creation Events");
  
  // Create Lab A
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
  console.log(`✅ Lab A created: ${labAId}`);

  // Log lab creation activity
  const labCreationActivityId = `act-${Date.now()}-lab-creation`;
  await activityLog.connect(signer1).recordActivity(
    labCreationActivityId,
    "create_lab",
    labAId,
    "lab",
    "Created Vawter Research Lab for blockchain and scientific data research",
    new Date().toISOString(),
    "CC-BY-4.0",
    "",
    "public-global"
  );
  console.log(`✅ Lab creation activity logged: ${labCreationActivityId}`);

  // Create Lab B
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
  console.log(`✅ Lab B created: ${labBId}`);

  // Log lab creation activity
  const labBCreationActivityId = `act-${Date.now()}-lab-b-creation`;
  await activityLog.connect(signer2).recordActivity(
    labBCreationActivityId,
    "create_lab",
    labBId,
    "lab",
    "Created Lubick Analytics Lab for advanced data analytics research",
    new Date().toISOString(),
    "CC-BY-4.0",
    "",
    "public-global"
  );
  console.log(`✅ Lab B creation activity logged: ${labBCreationActivityId}\n`);

  // STEP 2: File Upload Events (using 10 parameters)
  console.log("📁 STEP 2: File Upload Events");
  
  // Upload Excel file from Lab A
  const excelObjectId = `excel-${Date.now()}-vawter-lab`;
  const excelContentHash = "bafybeihvjwa6w4xtm5bw2j5v6m5bw2j5v6m5bw2j5v6m5bw2j5v6m5bw2j5-excel";
  
  await objectRegistry.connect(signer1).registerObject(
    excelObjectId,
    excelContentHash,
    "", // no curator yet
    "upload",
    `https://ipfs.io/ipfs/${excelContentHash}`,
    "CC-BY-4.0",
    labAId, // Lab context
    new Date().toISOString(),
    "public-global",
    "" // authenticity signature
  );
  console.log(`✅ Excel file uploaded: ${excelObjectId}`);

  // Log file upload activity
  const uploadActivityId = `act-${Date.now()}-upload`;
  await activityLog.connect(signer1).recordActivity(
    uploadActivityId,
    "upload",
    excelObjectId,
    "object",
    "Uploaded Excel dataset with experimental data from Vawter Research Lab",
    new Date().toISOString(),
    "CC-BY-4.0",
    "",
    "public-global"
  );
  console.log(`✅ Upload activity logged: ${uploadActivityId}`);

  // Add to provenance graph
  await provenanceGraph.connect(signer1).addObjectWithProvenance(
    excelObjectId,
    "" // no parent
  );
  console.log(`✅ Object added to provenance graph: ${excelObjectId}\n`);

  // STEP 3: Curation Events
  console.log("🔍 STEP 3: Curation Events");
  
  // Lab B curates the Excel file
  const curatedObjectId = `excel-${Date.now()}-lubick-curated`;
  const curatedContentHash = "bafybeihvjwa6w4xtm5bw2j5v6m5bw2j5v6m5bw2j5v6m5bw2j5v6m5bw2j5-curated";
  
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
    "" // authenticity signature
  );
  console.log(`✅ Curated object registered: ${curatedObjectId}`);

  // Log curation activity
  const curateActivityId = `act-${Date.now()}-curate`;
  await activityLog.connect(signer2).recordActivity(
    curateActivityId,
    "curate",
    excelObjectId,
    "object",
    "Enhanced dataset with analytics in Lubick Analytics Lab",
    new Date().toISOString(),
    "CC-BY-4.0",
    "",
    "public-global"
  );
  console.log(`✅ Curation activity logged: ${curateActivityId}`);

  // Add curated object to provenance graph
  await provenanceGraph.connect(signer2).addObjectWithProvenance(
    curatedObjectId,
    excelObjectId // parent
  );
  console.log(`✅ Curated object added to provenance graph: ${curatedObjectId}\n`);

  // STEP 4: Update Lab Statistics
  console.log("📊 STEP 4: Update Lab Statistics");
  
  // Update lab object counts
  await labRegistry.connect(signer1).incrementObjectCount(labAId);
  await labRegistry.connect(signer1).addLabObject(labAId, excelObjectId);
  
  await labRegistry.connect(signer2).incrementCurationCount(labBId);
  await labRegistry.connect(signer2).addLabCuration(labBId, curatedObjectId);
  
  console.log(`✅ Lab statistics updated\n`);

  // STEP 5: Query All Contract Data
  console.log("🔍 STEP 5: Query All Contract Data");
  
  // Query LabRegistry data
  console.log("🏛️ LAB REGISTRY DATA:");
  const labA = await labRegistry.getLab(labAId);
  const labB = await labRegistry.getLab(labBId);
  
  console.log(`Lab A (${labAId}):`);
  console.log(`   Name: ${labA.name}`);
  console.log(`   Owner: ${labA.owner}`);
  console.log(`   Objects Created: ${labA.objectCount}`);
  console.log(`   Objects Curated: ${labA.curationCount}`);
  console.log(`   Tags: ${labA.tags.join(", ")}`);
  
  console.log(`\nLab B (${labBId}):`);
  console.log(`   Name: ${labB.name}`);
  console.log(`   Owner: ${labB.owner}`);
  console.log(`   Objects Created: ${labB.objectCount}`);
  console.log(`   Objects Curated: ${labB.curationCount}`);
  console.log(`   Tags: ${labB.tags.join(", ")}`);

  // Query ObjectRegistry data
  console.log("\n📦 OBJECT REGISTRY DATA:");
  const excelObject = await objectRegistry.objects(excelObjectId);
  const curatedObject = await objectRegistry.objects(curatedObjectId);
  
  console.log(`Original Excel Object (${excelObjectId}):`);
  console.log(`   Content Hash: ${excelObject.contentHash}`);
  console.log(`   Created By: ${excelObject.createdBy}`);
  console.log(`   Lab Context: ${excelObject.labContext}`);
  console.log(`   Origin Type: ${excelObject.originType}`);
  
  console.log(`\nCurated Object (${curatedObjectId}):`);
  console.log(`   Content Hash: ${curatedObject.contentHash}`);
  console.log(`   Created By: ${curatedObject.createdBy}`);
  console.log(`   Lab Context: ${curatedObject.labContext}`);
  console.log(`   Origin Type: ${curatedObject.originType}`);

  // Query ActivityLog data
  console.log("\n📝 ACTIVITY LOG DATA:");
  const allActivities = await activityLog.getAllActivities();
  
  console.log(`Total Activities Recorded: ${allActivities.length}`);
  
  allActivities.forEach((activity, index) => {
    console.log(`\nActivity ${index + 1}:`);
    console.log(`   Activity ID: ${activity.activityId}`);
    console.log(`   Action: ${activity.action}`);
    console.log(`   Target Object: ${activity.targetObject}`);
    console.log(`   Target Type: ${activity.targetType}`);
    console.log(`   Performed By: ${activity.performedBy}`);
    console.log(`   Value: ${activity.value}`);
    console.log(`   Timestamp: ${activity.timestamp}`);
    console.log(`   License: ${activity.license}`);
    console.log(`   Environment: ${activity.environment}`);
  });

  // Query ProvenanceGraph data
  console.log("\n🕸️ PROVENANCE GRAPH DATA:");
  
  // Get total node count
  const totalNodes = await provenanceGraph.getTotalNodeCount();
  console.log(`Total Nodes in Graph: ${totalNodes}`);
  
  // Get root nodes
  const rootNodes = await provenanceGraph.getRootNodes();
  console.log(`Root Nodes: ${rootNodes.length}`);
  rootNodes.forEach((nodeId, index) => {
    console.log(`   ${index + 1}. ${nodeId}`);
  });
  
  // Get object nodes
  const objectNodes = await provenanceGraph.getNodesByType("object");
  console.log(`\nObject Nodes: ${objectNodes.length}`);
  objectNodes.forEach((nodeId, index) => {
    console.log(`   ${index + 1}. ${nodeId}`);
  });
  
  // Get provenance chain for curated object
  const ancestors = await provenanceGraph.getAncestors(curatedObjectId);
  console.log(`\nProvenance Chain for ${curatedObjectId}:`);
  console.log(`   Current: ${curatedObjectId}`);
  ancestors.forEach((nodeId, index) => {
    console.log(`   ${index + 1}. ${nodeId} (ancestor)`);
  });
  
  // Get descendants of original object
  const descendants = await provenanceGraph.getDescendants(excelObjectId);
  console.log(`\nDescendants of ${excelObjectId}:`);
  descendants.forEach((nodeId, index) => {
    console.log(`   ${index + 1}. ${nodeId}`);
  });

  console.log("\n🎉 Simple HDX Protocol Demo Complete!");
  console.log("\n📋 Event Summary:");
  console.log("   • Lab Creation: LabRegistry + ActivityLog events");
  console.log("   • File Upload: ObjectRegistry + ActivityLog + ProvenanceGraph events");
  console.log("   • File Curation: ObjectRegistry + ActivityLog + ProvenanceGraph events");
  
  console.log("\n🔗 Contract Addresses:");
  console.log(`   ObjectRegistry: ${objectRegistry.target}`);
  console.log(`   ActivityLog: ${activityLog.target}`);
  console.log(`   LabRegistry: ${labRegistry.target}`);
  console.log(`   ProvenanceGraph: ${provenanceGraph.target}`);
  
  console.log("\n⚠️ Note: This demo uses the current 10-parameter version of registerObject.");
  console.log("   The full 13-parameter version with value, parentObjectId, and modificationNotes");
  console.log("   requires resolving the 'Stack too deep' compilation issue.");
}

main().catch((error) => {
  console.error("❌ Error:", error);
  process.exit(1);
});
