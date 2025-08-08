import { ethers } from "hardhat";
import type { ObjectRegistry, ActivityLog, ProvenanceGraph } from "../typechain-types";

async function main() {
  console.log("🔬 HDX Protocol - ProvenanceGraph Demo\n");
  console.log("📋 Demonstrating full provenance tracking for scientific objects\n");

  const [signer1, signer2, signer3] = await ethers.getSigners();
  console.log(`👥 Actors:`);
  console.log(`   Lab A (Original Creator): ${signer1.address}`);
  console.log(`   Lab B (Curator/Modifier): ${signer2.address}`);
  console.log(`   Lab C (Final User): ${signer3.address}\n`);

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

  const ProvenanceGraph = await ethers.getContractFactory("ProvenanceGraph");
  const provenanceGraph = await ProvenanceGraph.deploy(
    objectRegistry.target,
    activityLog.target
  );
  await provenanceGraph.waitForDeployment();
  console.log(`✅ ProvenanceGraph: ${provenanceGraph.target}\n`);

  // STEP 1: Original Excel File Upload (Lab A)
  console.log("🔬 STEP 1: Original Excel File Upload (Lab A)");
  const originalObjectId = `excel-${Date.now()}-original`;
  const originalCid = "bafybeihvjwa6w4xtm5bw2j5v6m5bw2j5v6m5bw2j5v6m5bw2j5v6m5bw2j5-original";
  
  // Register object in ObjectRegistry
  await objectRegistry.connect(signer1).registerObject(
    originalObjectId,
    originalCid,
    "",
    "upload",
    `https://ipfs.io/ipfs/${originalCid}`,
    "CC-BY-4.0",
    "lab-a",
    new Date().toISOString(),
    "public-global",
    "",
    "Initial experimental dataset with 1000 data points", // value field
    "", // no parent
    "" // no modifications
  );
  console.log(`✅ Object registered: ${originalObjectId}`);

  // Add to provenance graph as root node
  await provenanceGraph.connect(signer1).addObjectWithProvenance(originalObjectId, "");
  console.log(`✅ Added to provenance graph as root node`);

  // Log creation activity
  const createActivityId = `act-${Date.now()}-create`;
  await activityLog.connect(signer1).recordActivity(
    createActivityId,
    "create",
    originalObjectId,
    "object",
    "Initial Excel file upload with experimental data",
    new Date().toISOString(),
    "CC-BY-4.0",
    "",
    "public-global"
  );
  console.log(`✅ Creation activity logged: ${createActivityId}`);

  // Add activity to provenance graph
  await provenanceGraph.connect(signer1).addActivityWithProvenance(createActivityId, originalObjectId);
  console.log(`✅ Activity added to provenance graph\n`);

  // STEP 2: Lab B Discovers and Curates
  console.log("🔍 STEP 2: Lab B Discovers and Curates Object");
  const curatedObjectId = `excel-${Date.now()}-curated`;
  const curatedCid = "bafybeihvjwa6w4xtm5bw2j5v6m5bw2j5v6m5bw2j5v6m5bw2j5v6m5bw2j5-curated";
  
  // Register curated object
  await objectRegistry.connect(signer2).registerObject(
    curatedObjectId,
    curatedCid,
    signer1.address,
    "curated",
    `https://ipfs.io/ipfs/${curatedCid}`,
    "CC-BY-4.0",
    "lab-b",
    new Date().toISOString(),
    "public-global",
    "",
    "Curated dataset with enhanced metadata and validation", // value field
    originalObjectId, // parent object
    "Added metadata enhancements and data validation" // modification notes
  );
  console.log(`✅ Curated object registered: ${curatedObjectId}`);

  // Add to provenance graph with parent relationship
  await provenanceGraph.connect(signer2).addObjectWithProvenance(curatedObjectId, originalObjectId);
  console.log(`✅ Added to provenance graph as child of ${originalObjectId}`);

  // Log curation activity
  const curateActivityId = `act-${Date.now()}-curate`;
  await activityLog.connect(signer2).recordActivity(
    curateActivityId,
    "curate",
    originalObjectId,
    "object",
    "Added to Lab B collection for further analysis",
    new Date().toISOString(),
    "CC-BY-4.0",
    "",
    "public-global"
  );
  console.log(`✅ Curation activity logged: ${curateActivityId}`);

  // Add curation activity to provenance graph
  await provenanceGraph.connect(signer2).addActivityWithProvenance(curateActivityId, originalObjectId);
  console.log(`✅ Curation activity added to provenance graph\n`);

  // STEP 3: Lab B Modifies the Object
  console.log("🔧 STEP 3: Lab B Modifies the Object");
  const modifiedObjectId = `excel-${Date.now()}-modified`;
  const modifiedCid = "bafybeihvjwa6w4xtm5bw2j5v6m5bw2j5v6m5bw2j5v6m5bw2j5v6m5bw2j5-modified";
  
  // Register modified object
  await objectRegistry.connect(signer2).registerObject(
    modifiedObjectId,
    modifiedCid,
    signer1.address,
    "modified",
    `https://ipfs.io/ipfs/${modifiedCid}`,
    "CC-BY-4.0",
    "lab-b",
    new Date().toISOString(),
    "public-global",
    "",
    "Enhanced dataset with statistical analysis and visualizations", // value field
    curatedObjectId, // parent object
    "Added statistical analysis, cleaned data, and created visualizations" // modification notes
  );
  console.log(`✅ Modified object registered: ${modifiedObjectId}`);

  // Add to provenance graph with parent relationship
  await provenanceGraph.connect(signer2).addObjectWithProvenance(modifiedObjectId, curatedObjectId);
  console.log(`✅ Added to provenance graph as child of ${curatedObjectId}`);

  // Log modification activity
  const modifyActivityId = `act-${Date.now()}-modify`;
  await activityLog.connect(signer2).recordActivity(
    modifyActivityId,
    "modify",
    curatedObjectId,
    "object",
    "Enhanced dataset with statistical analysis and visualizations",
    new Date().toISOString(),
    "CC-BY-4.0",
    "",
    "public-global"
  );
  console.log(`✅ Modification activity logged: ${modifyActivityId}`);

  // Add modification activity to provenance graph
  await provenanceGraph.connect(signer2).addActivityWithProvenance(modifyActivityId, curatedObjectId);
  console.log(`✅ Modification activity added to provenance graph\n`);

  // STEP 4: Lab C Downloads and Re-uploads
  console.log("📥 STEP 4: Lab C Downloads and Re-uploads");
  const finalObjectId = `excel-${Date.now()}-final`;
  const finalCid = "bafybeihvjwa6w4xtm5bw2j5v6m5bw2j5v6m5bw2j5v6m5bw2j5v6m5bw2j5-final";
  
  // Register final object
  await objectRegistry.connect(signer3).registerObject(
    finalObjectId,
    finalCid,
    signer1.address,
    "forked",
    `https://ipfs.io/ipfs/${finalCid}`,
    "CC-BY-4.0",
    "lab-c",
    new Date().toISOString(),
    "public-global",
    "",
    "Forked dataset for comparative study with cross-validation analysis", // value field
    modifiedObjectId, // parent object
    "Downloaded for comparative study, added cross-validation analysis" // modification notes
  );
  console.log(`✅ Final object registered: ${finalObjectId}`);

  // Add to provenance graph with parent relationship
  await provenanceGraph.connect(signer3).addObjectWithProvenance(finalObjectId, modifiedObjectId);
  console.log(`✅ Added to provenance graph as child of ${modifiedObjectId}`);

  // Log fork activity
  const forkActivityId = `act-${Date.now()}-fork`;
  await activityLog.connect(signer3).recordActivity(
    forkActivityId,
    "fork",
    modifiedObjectId,
    "object",
    "Downloaded for comparative study in Lab C",
    new Date().toISOString(),
    "CC-BY-4.0",
    "",
    "public-global"
  );
  console.log(`✅ Fork activity logged: ${forkActivityId}`);

  // Add fork activity to provenance graph
  await provenanceGraph.connect(signer3).addActivityWithProvenance(forkActivityId, modifiedObjectId);
  console.log(`✅ Fork activity added to provenance graph\n`);

  // STEP 5: Query the Full Provenance Chain
  console.log("🔗 STEP 5: Querying Full Provenance Chain");
  
  const provenanceChain = await provenanceGraph.getProvenanceChain(finalObjectId);
  console.log(`📊 Provenance Chain for ${finalObjectId}:`);
  console.log(`   Chain length: ${provenanceChain.length} nodes`);
  
  for (let i = 0; i < provenanceChain.length; i++) {
    const nodeId = provenanceChain[i];
    const node = await provenanceGraph.getNode(nodeId);
    console.log(`   ${i + 1}. ${node.nodeId} (${node.nodeType})`);
    console.log(`      Depth: ${node.depth}`);
    console.log(`      Added by: ${node.addedBy}`);
    console.log(`      Timestamp: ${new Date(Number(node.timestamp) * 1000).toISOString()}`);
    console.log(`      Metadata: ${node.metadata}`);
    console.log("");
  }

  // STEP 6: Query Ancestors and Descendants
  console.log("📚 STEP 6: Querying Ancestors and Descendants");
  
  // Get ancestors of final object
  const ancestors = await provenanceGraph.getAncestors(finalObjectId);
  console.log(`👴 Ancestors of ${finalObjectId}:`);
  for (let i = 0; i < ancestors.length; i++) {
    console.log(`   ${i + 1}. ${ancestors[i]}`);
  }
  console.log("");

  // Get descendants of original object
  const descendants = await provenanceGraph.getDescendants(originalObjectId);
  console.log(`👶 Descendants of ${originalObjectId}:`);
  for (let i = 0; i < descendants.length; i++) {
    console.log(`   ${i + 1}. ${descendants[i]}`);
  }
  console.log("");

  // STEP 7: Query by Node Type
  console.log("📋 STEP 7: Querying by Node Type");
  
  const objectNodes = await provenanceGraph.getNodesByType("object");
  console.log(`📦 Object nodes (${objectNodes.length}):`);
  for (let i = 0; i < objectNodes.length; i++) {
    console.log(`   ${i + 1}. ${objectNodes[i]}`);
  }
  console.log("");

  const activityNodes = await provenanceGraph.getNodesByType("activity");
  console.log(`📝 Activity nodes (${activityNodes.length}):`);
  for (let i = 0; i < activityNodes.length; i++) {
    console.log(`   ${i + 1}. ${activityNodes[i]}`);
  }
  console.log("");

  // STEP 8: Get Root Nodes
  console.log("🌱 STEP 8: Root Nodes");
  const rootNodes = await provenanceGraph.getRootNodes();
  console.log(`🌱 Root nodes (${rootNodes.length}):`);
  for (let i = 0; i < rootNodes.length; i++) {
    console.log(`   ${i + 1}. ${rootNodes[i]}`);
  }
  console.log("");

  // STEP 9: Graph Statistics
  console.log("📊 STEP 9: Graph Statistics");
  const totalNodes = await provenanceGraph.getTotalNodeCount();
  console.log(`📊 Total nodes in graph: ${totalNodes}`);
  console.log(`📊 Object nodes: ${objectNodes.length}`);
  console.log(`📊 Activity nodes: ${activityNodes.length}`);
  console.log(`📊 Root nodes: ${rootNodes.length}`);

  console.log("\n🎉 ProvenanceGraph demo complete!");
  console.log("\n📋 Summary:");
  console.log("   • Full provenance chain tracked from original to final object");
  console.log("   • All activities linked to their target objects");
  console.log("   • Parent-child relationships maintained");
  console.log("   • Complete audit trail with timestamps and metadata");
  console.log("   • Queryable by node type, ancestors, descendants");
  console.log("\n💡 This demonstrates the full vision from your whitepaper:");
  console.log("   • Individual-first attribution");
  console.log("   • Creation-aware tracking");
  console.log("   • Provenance-native relationships");
  console.log("   • IP-aware with licensing");
  console.log("   • Interoperable with existing contracts");
}

main().catch((error) => {
  console.error("❌ Error in ProvenanceGraph demo:", error);
  process.exitCode = 1;
});
