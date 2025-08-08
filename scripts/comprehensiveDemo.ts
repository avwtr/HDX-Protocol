import { ethers } from "hardhat";

async function main() {
  console.log("🏛️ HDX Protocol - Comprehensive Data Demo\n");
  console.log("📋 Showing ALL contract data including empty/optional fields\n");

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
    "", // authenticity signature (empty)
    "Initial experimental dataset with 1000 data points from Vawter Research Lab", // value
    "", // no parent object
    "" // no modification notes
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
    "", // authenticity signature (empty)
    "Enhanced dataset with additional analytics and machine learning insights", // value
    excelObjectId, // parent object
    "Added statistical analysis, data validation, and ML preprocessing steps" // modification notes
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

  // STEP 5: Comprehensive Data Query
  console.log("🔍 STEP 5: Comprehensive Contract Data Analysis");
  console.log("=" .repeat(80));

  // Query LabRegistry data - COMPLETE
  console.log("\n🏛️ LAB REGISTRY - COMPLETE DATA STRUCTURE");
  console.log("=" .repeat(50));
  
  const labA = await labRegistry.getLab(labAId);
  const labB = await labRegistry.getLab(labBId);
  
  console.log(`\n📋 Lab A (${labAId}) - ALL FIELDS:`);
  console.log(`   labId: "${labA.labId}"`);
  console.log(`   owner: "${labA.owner}"`);
  console.log(`   name: "${labA.name}"`);
  console.log(`   description: "${labA.description}"`);
  console.log(`   website: "${labA.website}"`);
  console.log(`   location: "${labA.location}"`);
  console.log(`   tags: [${labA.tags.map(tag => `"${tag}"`).join(", ")}]`);
  console.log(`   settings: "${labA.settings}"`);
  console.log(`   reputationScore: ${labA.reputationScore}`);
  console.log(`   createdAt: ${labA.createdAt} (${new Date(Number(labA.createdAt) * 1000).toISOString()})`);
  console.log(`   lastActive: ${labA.lastActive} (${new Date(Number(labA.lastActive) * 1000).toISOString()})`);
  console.log(`   isActive: ${labA.isActive}`);
  console.log(`   objectCount: ${labA.objectCount}`);
  console.log(`   curationCount: ${labA.curationCount}`);
  console.log(`   collaborators: [${labA.collaborators.map(collab => `"${collab}"`).join(", ")}]`);
  console.log(`   affiliations: [${labA.affiliations.map(affil => `"${affil}"`).join(", ")}]`);
  
  console.log(`\n📋 Lab B (${labBId}) - ALL FIELDS:`);
  console.log(`   labId: "${labB.labId}"`);
  console.log(`   owner: "${labB.owner}"`);
  console.log(`   name: "${labB.name}"`);
  console.log(`   description: "${labB.description}"`);
  console.log(`   website: "${labB.website}"`);
  console.log(`   location: "${labB.location}"`);
  console.log(`   tags: [${labB.tags.map(tag => `"${tag}"`).join(", ")}]`);
  console.log(`   settings: "${labB.settings}"`);
  console.log(`   reputationScore: ${labB.reputationScore}`);
  console.log(`   createdAt: ${labB.createdAt} (${new Date(Number(labB.createdAt) * 1000).toISOString()})`);
  console.log(`   lastActive: ${labB.lastActive} (${new Date(Number(labB.lastActive) * 1000).toISOString()})`);
  console.log(`   isActive: ${labB.isActive}`);
  console.log(`   objectCount: ${labB.objectCount}`);
  console.log(`   curationCount: ${labB.curationCount}`);
  console.log(`   collaborators: [${labB.collaborators.map(collab => `"${collab}"`).join(", ")}]`);
  console.log(`   affiliations: [${labB.affiliations.map(affil => `"${affil}"`).join(", ")}]`);

  // Query ObjectRegistry data - COMPLETE
  console.log("\n📦 OBJECT REGISTRY - COMPLETE DATA STRUCTURE");
  console.log("=" .repeat(50));
  
  const excelObject = await objectRegistry.objects(excelObjectId);
  const curatedObject = await objectRegistry.objects(curatedObjectId);
  
  console.log(`\n📋 Original Excel Object (${excelObjectId}) - ALL FIELDS:`);
  console.log(`   objectId: "${excelObject.objectId}"`);
  console.log(`   contentHash: "${excelObject.contentHash}"`);
  console.log(`   createdBy: "${excelObject.createdBy}"`);
  console.log(`   curatedBy: "${excelObject.curatedBy}"`);
  console.log(`   originType: "${excelObject.originType}"`);
  console.log(`   sourceLink: "${excelObject.sourceLink}"`);
  console.log(`   license: "${excelObject.license}"`);
  console.log(`   labContext: "${excelObject.labContext}"`);
  console.log(`   timestamp: "${excelObject.timestamp}"`);
  console.log(`   environment: "${excelObject.environment}"`);
  console.log(`   authenticitySignature: "${excelObject.authenticitySignature}"`);
  console.log(`   value: "${excelObject.value}"`);
  console.log(`   parentObjectId: "${excelObject.parentObjectId}"`);
  console.log(`   modificationNotes: "${excelObject.modificationNotes}"`);
  console.log(`   version: ${excelObject.version}`);
  
  console.log(`\n📋 Curated Object (${curatedObjectId}) - ALL FIELDS:`);
  console.log(`   objectId: "${curatedObject.objectId}"`);
  console.log(`   contentHash: "${curatedObject.contentHash}"`);
  console.log(`   createdBy: "${curatedObject.createdBy}"`);
  console.log(`   curatedBy: "${curatedObject.curatedBy}"`);
  console.log(`   originType: "${curatedObject.originType}"`);
  console.log(`   sourceLink: "${curatedObject.sourceLink}"`);
  console.log(`   license: "${curatedObject.license}"`);
  console.log(`   labContext: "${curatedObject.labContext}"`);
  console.log(`   timestamp: "${curatedObject.timestamp}"`);
  console.log(`   environment: "${curatedObject.environment}"`);
  console.log(`   authenticitySignature: "${curatedObject.authenticitySignature}"`);
  console.log(`   value: "${curatedObject.value}"`);
  console.log(`   parentObjectId: "${curatedObject.parentObjectId}"`);
  console.log(`   modificationNotes: "${curatedObject.modificationNotes}"`);
  console.log(`   version: ${curatedObject.version}`);

  // Query ActivityLog data - COMPLETE
  console.log("\n📝 ACTIVITY LOG - COMPLETE DATA STRUCTURE");
  console.log("=" .repeat(50));
  
  const allActivities = await activityLog.getAllActivities();
  
  console.log(`\n📊 Total Activities Recorded: ${allActivities.length}`);
  
  allActivities.forEach((activity, index) => {
    console.log(`\n📋 Activity ${index + 1} - ALL FIELDS:`);
    console.log(`   activityId: "${activity.activityId}"`);
    console.log(`   performedBy: "${activity.performedBy}"`);
    console.log(`   action: "${activity.action}"`);
    console.log(`   targetObject: "${activity.targetObject}"`);
    console.log(`   targetType: "${activity.targetType}"`);
    console.log(`   value: "${activity.value}"`);
    console.log(`   timestamp: "${activity.timestamp}"`);
    console.log(`   license: "${activity.license}"`);
    console.log(`   authenticitySignature: "${activity.authenticitySignature}"`);
    console.log(`   environment: "${activity.environment}"`);
  });

  // Query ProvenanceGraph data - COMPLETE
  console.log("\n🕸️ PROVENANCE GRAPH - COMPLETE DATA STRUCTURE");
  console.log("=" .repeat(50));
  
  // Get total node count
  const totalNodes = await provenanceGraph.getTotalNodeCount();
  console.log(`\n📊 Graph Statistics:`);
  console.log(`   Total Nodes: ${totalNodes}`);
  
  // Get root nodes
  const rootNodes = await provenanceGraph.getRootNodes();
  console.log(`   Root Nodes: ${rootNodes.length}`);
  
  // Get object nodes
  const objectNodes = await provenanceGraph.getNodesByType("object");
  console.log(`   Object Nodes: ${objectNodes.length}`);
  
  // Get all nodes and their details
  console.log(`\n📋 All Nodes in Graph - COMPLETE DATA:`);
  
  for (let i = 0; i < objectNodes.length; i++) {
    const nodeId = objectNodes[i];
    const node = await provenanceGraph.getNode(nodeId);
    
    console.log(`\n   Node ${i + 1} (${nodeId}):`);
    console.log(`     nodeId: "${node.nodeId}"`);
    console.log(`     nodeType: "${node.nodeType}"`);
    console.log(`     parentNodeId: "${node.parentNodeId}"`);
    console.log(`     childNodeIds: [${node.childNodeIds.map(child => `"${child}"`).join(", ")}]`);
    console.log(`     depth: ${node.depth}`);
    console.log(`     timestamp: ${node.timestamp} (${new Date(Number(node.timestamp) * 1000).toISOString()})`);
    console.log(`     addedBy: "${node.addedBy}"`);
    console.log(`     metadata: "${node.metadata}"`);
  }
  
  // Get provenance relationships
  console.log(`\n🔗 Provenance Relationships:`);
  
  // Get ancestors of curated object
  const ancestors = await provenanceGraph.getAncestors(curatedObjectId);
  console.log(`   Ancestors of ${curatedObjectId}: [${ancestors.map(anc => `"${anc}"`).join(", ")}]`);
  
  // Get descendants of original object
  const descendants = await provenanceGraph.getDescendants(excelObjectId);
  console.log(`   Descendants of ${excelObjectId}: [${descendants.map(desc => `"${desc}"`).join(", ")}]`);
  
  // Check node existence
  console.log(`\n✅ Node Existence Checks:`);
  console.log(`   ${excelObjectId} exists: ${await provenanceGraph.nodeExists(excelObjectId)}`);
  console.log(`   ${curatedObjectId} exists: ${await provenanceGraph.nodeExists(curatedObjectId)}`);
  console.log(`   "non-existent-node" exists: ${await provenanceGraph.nodeExists("non-existent-node")}`);

  // Additional Lab Registry Queries
  console.log("\n🏛️ ADDITIONAL LAB REGISTRY QUERIES");
  console.log("=" .repeat(50));
  
  // Get labs by owner
  const vawterLabs = await labRegistry.getLabsByOwner(signer1.address);
  const lubickLabs = await labRegistry.getLabsByOwner(signer2.address);
  
  console.log(`\n📋 Labs by Owner:`);
  console.log(`   ${signer1.address} owns: [${vawterLabs.map(lab => `"${lab}"`).join(", ")}]`);
  console.log(`   ${signer2.address} owns: [${lubickLabs.map(lab => `"${lab}"`).join(", ")}]`);
  
  // Get lab objects
  const labAObjects = await labRegistry.getLabObjects(labAId);
  const labBCurations = await labRegistry.getLabCurations(labBId);
  
  console.log(`\n📦 Lab Object Tracking:`);
  console.log(`   ${labAId} created objects: [${labAObjects.map(obj => `"${obj}"`).join(", ")}]`);
  console.log(`   ${labBId} curated objects: [${labBCurations.map(obj => `"${obj}"`).join(", ")}]`);

  // Object Registry Additional Queries
  console.log("\n📦 ADDITIONAL OBJECT REGISTRY QUERIES");
  console.log("=" .repeat(50));
  
  // Get object history (if any)
  const excelHistory = await objectRegistry.getObjectHistory(excelObjectId);
  const curatedHistory = await objectRegistry.getObjectHistory(curatedObjectId);
  
  console.log(`\n📋 Object History:`);
  console.log(`   ${excelObjectId} history: [${excelHistory.map(obj => `"${obj}"`).join(", ")}]`);
  console.log(`   ${curatedObjectId} history: [${curatedHistory.map(obj => `"${obj}"`).join(", ")}]`);
  
  // Get provenance chain
  const excelProvenance = await objectRegistry.getProvenanceChain(excelObjectId);
  const curatedProvenance = await objectRegistry.getProvenanceChain(curatedObjectId);
  
  console.log(`\n🔗 Object Provenance Chains:`);
  console.log(`   ${excelObjectId} provenance: [${excelProvenance.map(obj => `"${obj}"`).join(", ")}]`);
  console.log(`   ${curatedObjectId} provenance: [${curatedProvenance.map(obj => `"${obj}"`).join(", ")}]`);

  console.log("\n🎉 Comprehensive HDX Protocol Data Analysis Complete!");
  console.log("\n📋 Summary:");
  console.log("   • All contract data structures fully displayed");
  console.log("   • Empty/optional fields shown");
  console.log("   • Complete relationship mapping");
  console.log("   • Full provenance chain visualization");
  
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
