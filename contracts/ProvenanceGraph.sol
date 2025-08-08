// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "./ObjectRegistry.sol";
import "./ActivityLog.sol";

/**
 * @title ProvenanceGraph
 * @dev Links objects and activities in a traceable graph for scientific provenance
 * Based on Heterodox Protocol Whitepaper v-1 specifications
 */
contract ProvenanceGraph {
    // Reference to other contracts
    ObjectRegistry public objectRegistry;
    ActivityLog public activityLog;

    // Graph structure for tracking relationships
    struct ProvenanceNode {
        string nodeId;           // Unique identifier for this node
        string nodeType;         // "object" | "activity" | "lab"
        string parentNodeId;     // ID of parent node (empty for root nodes)
        string[] childNodeIds;   // Array of child node IDs
        uint256 depth;           // Depth in the provenance tree
        uint256 timestamp;       // When this node was added to the graph
        address addedBy;         // Who added this node to the graph
        string metadata;         // Additional JSON metadata
    }

    // Mapping from node ID to ProvenanceNode
    mapping(string => ProvenanceNode) public nodes;
    
    // Mapping from parent to children for efficient traversal
    mapping(string => string[]) public children;
    
    // Mapping from child to parent for reverse traversal
    mapping(string => string) public parents;
    
    // Track all root nodes (nodes with no parents)
    string[] public rootNodes;
    
    // Track all nodes by type
    mapping(string => string[]) public nodesByType; // type => nodeIds[]

    // Events
    event NodeAdded(
        string indexed nodeId,
        string nodeType,
        string parentNodeId,
        address indexed addedBy,
        uint256 timestamp
    );

    event RelationshipCreated(
        string indexed parentId,
        string indexed childId,
        string relationshipType,
        address indexed createdBy
    );

    event ProvenanceChainTraced(
        string indexed startNodeId,
        string[] chain,
        address indexed tracedBy
    );

    constructor(address _objectRegistry, address _activityLog) {
        objectRegistry = ObjectRegistry(_objectRegistry);
        activityLog = ActivityLog(_activityLog);
    }

    /**
     * @dev Add a new node to the provenance graph
     * @param nodeId Unique identifier for the node
     * @param nodeType Type of node ("object", "activity", "lab")
     * @param parentNodeId ID of parent node (empty string for root nodes)
     * @param metadata Additional JSON metadata
     */
    function addNode(
        string memory nodeId,
        string memory nodeType,
        string memory parentNodeId,
        string memory metadata
    ) public {
        require(bytes(nodes[nodeId].nodeId).length == 0, "Node already exists");
        
        // If parent is specified, verify it exists
        uint256 depth = 0;
        if (bytes(parentNodeId).length > 0) {
            require(bytes(nodes[parentNodeId].nodeId).length > 0, "Parent node does not exist");
            depth = nodes[parentNodeId].depth + 1;
        } else {
            // This is a root node
            rootNodes.push(nodeId);
        }

        // Create the node
        ProvenanceNode memory newNode = ProvenanceNode({
            nodeId: nodeId,
            nodeType: nodeType,
            parentNodeId: parentNodeId,
            childNodeIds: new string[](0),
            depth: depth,
            timestamp: block.timestamp,
            addedBy: msg.sender,
            metadata: metadata
        });

        nodes[nodeId] = newNode;
        nodesByType[nodeType].push(nodeId);

        // Update parent-child relationships
        if (bytes(parentNodeId).length > 0) {
            parents[nodeId] = parentNodeId;
            children[parentNodeId].push(nodeId);
            
            // Update parent's child list
            nodes[parentNodeId].childNodeIds.push(nodeId);
        }

        emit NodeAdded(nodeId, nodeType, parentNodeId, msg.sender, block.timestamp);
    }

    /**
     * @dev Add an object to the provenance graph with automatic parent detection
     * @param objectId Object ID from ObjectRegistry
     * @param parentObjectId Parent object ID (empty for original objects)
     */
    function addObjectWithProvenance(
        string memory objectId,
        string memory parentObjectId
    ) public {
        // Verify object exists in ObjectRegistry
        try objectRegistry.objects(objectId) returns (
            string memory,
            string memory,
            address,
            address,
            string memory originType,
            string memory,
            string memory license,
            string memory labContext,
            string memory,
            string memory,
            string memory
        ) {
            // Create metadata JSON
            string memory metadata = string(abi.encodePacked(
                '{"origin_type":"', originType, '","lab_context":"', labContext, '","license":"', license, '"}'
            ));

            addNode(objectId, "object", parentObjectId, metadata);
        } catch {
            revert("Object not found in ObjectRegistry");
        }
    }

    /**
     * @dev Add an activity to the provenance graph
     * @param activityId Activity ID from ActivityLog
     * @param targetObjectId Object or activity this activity targets
     */
    function addActivityWithProvenance(
        string memory activityId,
        string memory targetObjectId
    ) public {
        // For now, we'll add the activity without verifying it exists in ActivityLog
        // In a full implementation, you'd query the ActivityLog contract
        
        string memory metadata = '{"activity_type":"user_action"}';
        addNode(activityId, "activity", targetObjectId, metadata);
    }

    /**
     * @dev Get the full provenance chain from a node back to its root
     * @param nodeId Starting node ID
     * @return chain Array of node IDs from root to the specified node
     */
    function getProvenanceChain(string memory nodeId) public view returns (string[] memory chain) {
        require(bytes(nodes[nodeId].nodeId).length > 0, "Node does not exist");
        
        // Count the chain length
        uint256 chainLength = 0;
        string memory currentId = nodeId;
        while (bytes(currentId).length > 0) {
            chainLength++;
            currentId = parents[currentId];
        }
        
        // Build the chain from root to target
        chain = new string[](chainLength);
        currentId = nodeId;
        for (uint256 i = chainLength; i > 0; i--) {
            chain[i - 1] = currentId;
            currentId = parents[currentId];
        }
        
        return chain;
    }

    /**
     * @dev Get all descendants of a node
     * @param nodeId Parent node ID
     * @return descendants Array of descendant node IDs
     */
    function getDescendants(string memory nodeId) public view returns (string[] memory descendants) {
        require(bytes(nodes[nodeId].nodeId).length > 0, "Node does not exist");
        return children[nodeId];
    }

    /**
     * @dev Get all ancestors of a node
     * @param nodeId Child node ID
     * @return ancestors Array of ancestor node IDs
     */
    function getAncestors(string memory nodeId) public view returns (string[] memory ancestors) {
        require(bytes(nodes[nodeId].nodeId).length > 0, "Node does not exist");
        
        // Count ancestors
        uint256 ancestorCount = 0;
        string memory currentId = parents[nodeId];
        while (bytes(currentId).length > 0) {
            ancestorCount++;
            currentId = parents[currentId];
        }
        
        // Build ancestor array
        ancestors = new string[](ancestorCount);
        currentId = parents[nodeId];
        for (uint256 i = 0; i < ancestorCount; i++) {
            ancestors[i] = currentId;
            currentId = parents[currentId];
        }
        
        return ancestors;
    }

    /**
     * @dev Get all nodes of a specific type
     * @param nodeType Type of nodes to retrieve
     * @return nodeIds Array of node IDs of the specified type
     */
    function getNodesByType(string memory nodeType) public view returns (string[] memory nodeIds) {
        return nodesByType[nodeType];
    }

    /**
     * @dev Get all root nodes (nodes with no parents)
     * @return rootNodeIds Array of root node IDs
     */
    function getRootNodes() public view returns (string[] memory rootNodeIds) {
        return rootNodes;
    }

    /**
     * @dev Get detailed information about a node
     * @param nodeId Node ID to query
     * @return node The ProvenanceNode struct
     */
    function getNode(string memory nodeId) public view returns (ProvenanceNode memory node) {
        require(bytes(nodes[nodeId].nodeId).length > 0, "Node does not exist");
        return nodes[nodeId];
    }

    /**
     * @dev Check if a node exists
     * @param nodeId Node ID to check
     * @return exists True if node exists
     */
    function nodeExists(string memory nodeId) public view returns (bool exists) {
        return bytes(nodes[nodeId].nodeId).length > 0;
    }

    /**
     * @dev Get the total number of nodes in the graph
     * @return count Total node count
     */
    function getTotalNodeCount() public view returns (uint256 count) {
        return rootNodes.length + getDescendantCount();
    }

    /**
     * @dev Helper function to count all descendants recursively
     */
    function getDescendantCount() internal view returns (uint256 count) {
        for (uint256 i = 0; i < rootNodes.length; i++) {
            count += countDescendantsRecursive(rootNodes[i]);
        }
        return count;
    }

    function countDescendantsRecursive(string memory nodeId) internal view returns (uint256 count) {
        string[] memory childIds = children[nodeId];
        count = childIds.length;
        for (uint256 i = 0; i < childIds.length; i++) {
            count += countDescendantsRecursive(childIds[i]);
        }
        return count;
    }
}
