import { ethers } from "hardhat";

async function main() {
  console.log("🏛️ HDX Protocol - Complete System Demo\n");
  console.log("📋 Demonstrating all 4 core contracts with dummy data\n");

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

  // STEP 2: File Upload Events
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
    "",
    "Initial experimental dataset with 1000 data points from Vawter Research Lab",
    "", // no parent
    "" // no modifications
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
    "object",
    "", // no parent
    "Excel dataset uploaded by Vawter Research Lab"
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
    "",
    "Enhanced dataset with analytics and validation from Lubick Analytics Lab",
    excelObjectId, // parent object
    "Added statistical analysis, data validation, and enhanced metadata"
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
    "object",
    excelObjectId, // parent
    "Excel dataset curated by Lubick Analytics Lab"
  );
  console.log(`✅ Curated object added to provenance graph: ${curatedObjectId}\n`);

  // STEP 4: Modification Events
  console.log("🔧 STEP 4: Modification Events");
  
  // Lab C modifies the curated file
  const modifiedObjectId = `excel-${Date.now()}-smith-modified`;
  const modifiedContentHash = "bafybeihvjwa6w4xtm5bw2j5v6m5bw2j5v6m5bw2j5v6m5bw2j5v6m5bw2j5-modified";
  
  await objectRegistry.connect(signer3).registerObject(
    modifiedObjectId,
    modifiedContentHash,
    signer1.address, // original creator
    "modified",
    `https://ipfs.io/ipfs/${modifiedContentHash}`,
    "CC-BY-4.0",
    "smith-collaborative-lab", // Lab C context
    new Date().toISOString(),
    "public-global",
    "",
    "Cross-validated dataset with collaborative insights from Smith Collaborative Lab",
    curatedObjectId, // parent object
    "Added cross-validation analysis, collaborative insights, and open science annotations"
  );
  console.log(`✅ Modified object registered: ${modifiedObjectId}`);

  // Log modification activity
  const modifyActivityId = `act-${Date.now()}-modify`;
  await activityLog.connect(signer3).recordActivity(
    modifyActivityId,
    "modify",
    curatedObjectId,
    "object",
    "Enhanced dataset with collaborative insights in Smith Collaborative Lab",
    new Date().toISOString(),
    "CC-BY-4.0",
    "",
    "public-global"
  );
  console.log(`✅ Modification activity logged: ${modifyActivityId}`);

  // Add modified object to provenance graph
  await provenanceGraph.connect(signer3).addObjectWithProvenance(
    modifiedObjectId,
    "object",
    curatedObjectId, // parent
    "Excel dataset modified by Smith Collaborative Lab"
  );
  console.log(`✅ Modified object added to provenance graph: ${modifiedObjectId}\n`);

  // STEP 5: Update Lab Statistics
  console.log("📊 STEP 5: Update Lab Statistics");
  
  // Update lab object counts
  await labRegistry.connect(signer1).incrementObjectCount(labAId);
  await labRegistry.connect(signer1).addLabObject(labAId, excelObjectId);
  
  await labRegistry.connect(signer2).incrementCurationCount(labBId);
  await labRegistry.connect(signer2).addLabCuration(labBId, curatedObjectId);
  
  await labRegistry.connect(signer3).incrementObjectCount("smith-collaborative-lab");
  await labRegistry.connect(signer3).addLabObject("smith-collaborative-lab", modifiedObjectId);
  
  console.log(`✅ Lab statistics updated\n`);

  // STEP 6: Query All Contract Data
  console.log("🔍 STEP 6: Query All Contract Data");
  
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
  const modifiedObject = await objectRegistry.objects(modifiedObjectId);
  
  console.log(`Original Excel Object (${excelObjectId}):`);
  console.log(`   Content Hash: ${excelObject.contentHash}`);
  console.log(`   Created By: ${excelObject.createdBy}`);
  console.log(`   Lab Context: ${excelObject.labContext}`);
  console.log(`   Origin Type: ${excelObject.originType}`);
  console.log(`   Value: ${excelObject.value}`);
  console.log(`   Version: ${excelObject.version}`);
  
  console.log(`\nCurated Object (${curatedObjectId}):`);
  console.log(`   Content Hash: ${curatedObject.contentHash}`);
  console.log(`   Created By: ${curatedObject.createdBy}`);
  console.log(`   Lab Context: ${curatedObject.labContext}`);
  console.log(`   Parent Object: ${curatedObject.parentObjectId}`);
  console.log(`   Modification Notes: ${curatedObject.modificationNotes}`);
  console.log(`   Version: ${curatedObject.version}`);
  
  console.log(`\nModified Object (${modifiedObjectId}):`);
  console.log(`   Content Hash: ${modifiedObject.contentHash}`);
  console.log(`   Created By: ${modifiedObject.createdBy}`);
  console.log(`   Lab Context: ${modifiedObject.labContext}`);
  console.log(`   Parent Object: ${modifiedObject.parentObjectId}`);
  console.log(`   Modification Notes: ${modifiedObject.modificationNotes}`);
  console.log(`   Version: ${modifiedObject.version}`);

  // Query ActivityLog data
  console.log("\n📝 ACTIVITY LOG DATA:");
  const labCreationActivity = await activityLog.activities(labCreationActivityId);
  const uploadActivity = await activityLog.activities(uploadActivityId);
  const curateActivity = await activityLog.activities(curateActivityId);
  const modifyActivity = await activityLog.activities(modifyActivityId);
  
  console.log(`Lab Creation Activity (${labCreationActivityId}):`);
  console.log(`   Activity Type: ${labCreationActivity.activityType}`);
  console.log(`   Target Object: ${labCreationActivity.targetObject}`);
  console.log(`   Performed By: ${labCreationActivity.performedBy}`);
  console.log(`   Description: ${labCreationActivity.description}`);
  
  console.log(`\nUpload Activity (${uploadActivityId}):`);
  console.log(`   Activity Type: ${uploadActivity.activityType}`);
  console.log(`   Target Object: ${uploadActivity.targetObject}`);
  console.log(`   Performed By: ${uploadActivity.performedBy}`);
  console.log(`   Description: ${uploadActivity.description}`);
  
  console.log(`\nCuration Activity (${curateActivityId}):`);
  console.log(`   Activity Type: ${curateActivity.activityType}`);
  console.log(`   Target Object: ${curateActivity.targetObject}`);
  console.log(`   Performed By: ${curateActivity.performedBy}`);
  console.log(`   Description: ${curateActivity.description}`);
  
  console.log(`\nModification Activity (${modifyActivityId}):`);
  console.log(`   Activity Type: ${modifyActivity.activityType}`);
  console.log(`   Target Object: ${modifyActivity.targetObject}`);
  console.log(`   Performed By: ${modifyActivity.performedBy}`);
  console.log(`   Description: ${modifyActivity.description}`);

  // Query ProvenanceGraph data
  console.log("\n🕸️ PROVENANCE GRAPH DATA:");
  const provenanceChain = await provenanceGraph.getProvenanceChain(modifiedObjectId);
  const graphStats = await provenanceGraph.getGraphStatistics();
  
  console.log(`Provenance Chain for ${modifiedObjectId}:`);
  provenanceChain.forEach((nodeId, index) => {
    console.log(`   ${index + 1}. ${nodeId}`);
  });
  
  console.log(`\nGraph Statistics:`);
  console.log(`   Total Nodes: ${graphStats.totalNodes}`);
  console.log(`   Object Nodes: ${graphStats.objectNodes}`);
  console.log(`   Activity Nodes: ${graphStats.activityNodes}`);
  console.log(`   Lab Nodes: ${graphStats.labNodes}`);

  console.log("\n🎉 Complete HDX Protocol Demo Finished!");
  console.log("\n📋 Event Summary:");
  console.log("   • Lab Creation: LabRegistry + ActivityLog events");
  console.log("   • File Upload: ObjectRegistry + ActivityLog + ProvenanceGraph events");
  console.log("   • File Curation: ObjectRegistry + ActivityLog + ProvenanceGraph events");
  console.log("   • File Modification: ObjectRegistry + ActivityLog + ProvenanceGraph events");
  
  console.log("\n🔗 Contract Addresses:");
  console.log(`   ObjectRegistry: ${objectRegistry.target}`);
  console.log(`   ActivityLog: ${activityLog.target}`);
  console.log(`   LabRegistry: ${labRegistry.target}`);
  console.log(`   ProvenanceGraph: ${provenanceGraph.target}`);
}

main().catch((error) => {
  console.error("❌ Error:", error);
  process.exit(1);
});
