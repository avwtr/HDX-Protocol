// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract LabRegistry {
    struct Lab {
        string labId;                    // Unique identifier for the lab
        address owner;                   // Ethereum address of lab owner
        string name;                     // Human-readable lab name
        string description;              // Lab description and focus areas
        string website;                  // Lab website URL
        string location;                 // Physical/virtual location
        string[] tags;                   // Research areas and tags
        string settings;                 // JSON string for lab settings
        uint256 reputationScore;         // Current reputation score
        uint256 createdAt;               // Timestamp when lab was created
        uint256 lastActive;              // Last activity timestamp
        bool isActive;                   // Whether lab is currently active
        uint256 objectCount;             // Number of objects created by this lab
        uint256 curationCount;           // Number of objects curated by this lab
        string[] collaborators;          // List of collaborator addresses
        string[] affiliations;           // Institutional affiliations
    }

    mapping(string => Lab) public labs;
    mapping(address => string[]) public userLabs;  // Labs owned by each user
    mapping(string => string[]) public labObjects; // Objects created by each lab
    mapping(string => string[]) public labCurations; // Objects curated by each lab

    event LabRegistered(string labId, address indexed owner, string name);
    event LabUpdated(string labId, address indexed owner);
    event LabDeactivated(string labId, address indexed owner);
    event LabReputationUpdated(string labId, uint256 newScore);
    event CollaboratorAdded(string labId, address indexed collaborator);
    event CollaboratorRemoved(string labId, address indexed collaborator);

    modifier onlyLabOwner(string memory labId) {
        require(labs[labId].owner == msg.sender, "Only lab owner can perform this action");
        _;
    }

    modifier labExists(string memory labId) {
        require(bytes(labs[labId].labId).length > 0, "Lab does not exist");
        _;
    }

    function registerLab(
        string memory labId,
        string memory name,
        string memory description,
        string memory website,
        string memory location,
        string[] memory tags,
        string memory settings,
        string[] memory affiliations
    ) public {
        require(bytes(labs[labId].labId).length == 0, "Lab ID already exists");
        require(bytes(name).length > 0, "Lab name cannot be empty");

        labs[labId] = Lab({
            labId: labId,
            owner: msg.sender,
            name: name,
            description: description,
            website: website,
            location: location,
            tags: tags,
            settings: settings,
            reputationScore: 0,
            createdAt: block.timestamp,
            lastActive: block.timestamp,
            isActive: true,
            objectCount: 0,
            curationCount: 0,
            collaborators: new string[](0),
            affiliations: affiliations
        });

        userLabs[msg.sender].push(labId);

        emit LabRegistered(labId, msg.sender, name);
    }

    function updateLab(
        string memory labId,
        string memory name,
        string memory description,
        string memory website,
        string memory location,
        string[] memory tags,
        string memory settings,
        string[] memory affiliations
    ) public onlyLabOwner(labId) labExists(labId) {
        require(bytes(name).length > 0, "Lab name cannot be empty");

        labs[labId].name = name;
        labs[labId].description = description;
        labs[labId].website = website;
        labs[labId].location = location;
        labs[labId].tags = tags;
        labs[labId].settings = settings;
        labs[labId].affiliations = affiliations;
        labs[labId].lastActive = block.timestamp;

        emit LabUpdated(labId, msg.sender);
    }

    function deactivateLab(string memory labId) public onlyLabOwner(labId) labExists(labId) {
        labs[labId].isActive = false;
        labs[labId].lastActive = block.timestamp;

        emit LabDeactivated(labId, msg.sender);
    }

    function reactivateLab(string memory labId) public onlyLabOwner(labId) labExists(labId) {
        labs[labId].isActive = true;
        labs[labId].lastActive = block.timestamp;

        emit LabUpdated(labId, msg.sender);
    }

    function updateReputationScore(string memory labId, uint256 newScore) public labExists(labId) {
        // This could be called by other contracts or governance
        labs[labId].reputationScore = newScore;
        labs[labId].lastActive = block.timestamp;

        emit LabReputationUpdated(labId, newScore);
    }

    function addCollaborator(string memory labId, address collaborator) public onlyLabOwner(labId) labExists(labId) {
        // Check if collaborator is not already added
        for (uint256 i = 0; i < labs[labId].collaborators.length; i++) {
            require(keccak256(bytes(labs[labId].collaborators[i])) != keccak256(bytes(addressToString(collaborator))), "Collaborator already exists");
        }

        labs[labId].collaborators.push(addressToString(collaborator));
        labs[labId].lastActive = block.timestamp;

        emit CollaboratorAdded(labId, collaborator);
    }

    function removeCollaborator(string memory labId, address collaborator) public onlyLabOwner(labId) labExists(labId) {
        string memory collaboratorStr = addressToString(collaborator);
        string[] storage collaborators = labs[labId].collaborators;
        
        for (uint256 i = 0; i < collaborators.length; i++) {
            if (keccak256(bytes(collaborators[i])) == keccak256(bytes(collaboratorStr))) {
                // Remove by swapping with last element and popping
                collaborators[i] = collaborators[collaborators.length - 1];
                collaborators.pop();
                break;
            }
        }

        labs[labId].lastActive = block.timestamp;

        emit CollaboratorRemoved(labId, collaborator);
    }

    function incrementObjectCount(string memory labId) public labExists(labId) {
        labs[labId].objectCount++;
        labs[labId].lastActive = block.timestamp;
    }

    function incrementCurationCount(string memory labId) public labExists(labId) {
        labs[labId].curationCount++;
        labs[labId].lastActive = block.timestamp;
    }

    function addLabObject(string memory labId, string memory objectId) public labExists(labId) {
        labObjects[labId].push(objectId);
    }

    function addLabCuration(string memory labId, string memory objectId) public labExists(labId) {
        labCurations[labId].push(objectId);
    }

    // View functions
    function getLab(string memory labId) public view labExists(labId) returns (Lab memory) {
        return labs[labId];
    }

    function getLabsByOwner(address owner) public view returns (string[] memory) {
        return userLabs[owner];
    }

    function getLabObjects(string memory labId) public view labExists(labId) returns (string[] memory) {
        return labObjects[labId];
    }

    function getLabCurations(string memory labId) public view labExists(labId) returns (string[] memory) {
        return labCurations[labId];
    }

    function getActiveLabs() public view returns (string[] memory) {
        // This is a simplified version - in production you might want pagination
        string[] memory activeLabs = new string[](100); // Max 100 labs
        uint256 count = 0;
        
        // Note: This is not efficient for large datasets
        // In production, you'd want to maintain a separate list of active labs
        for (uint256 i = 0; i < 100 && count < 100; i++) {
            string memory labId = string(abi.encodePacked("lab-", i));
            if (bytes(labs[labId].labId).length > 0 && labs[labId].isActive) {
                activeLabs[count] = labId;
                count++;
            }
        }
        
        // Resize array to actual count
        string[] memory result = new string[](count);
        for (uint256 i = 0; i < count; i++) {
            result[i] = activeLabs[i];
        }
        
        return result;
    }

    function searchLabsByTag(string memory tag) public view returns (string[] memory) {
        string[] memory matchingLabs = new string[](100); // Max 100 labs
        uint256 count = 0;
        
        for (uint256 i = 0; i < 100 && count < 100; i++) {
            string memory labId = string(abi.encodePacked("lab-", i));
            if (bytes(labs[labId].labId).length > 0 && labs[labId].isActive) {
                for (uint256 j = 0; j < labs[labId].tags.length; j++) {
                    if (keccak256(bytes(labs[labId].tags[j])) == keccak256(bytes(tag))) {
                        matchingLabs[count] = labId;
                        count++;
                        break;
                    }
                }
            }
        }
        
        // Resize array to actual count
        string[] memory result = new string[](count);
        for (uint256 i = 0; i < count; i++) {
            result[i] = matchingLabs[i];
        }
        
        return result;
    }

    function getTopLabsByReputation(uint256 limit) public view returns (string[] memory) {
        string[] memory topLabs = new string[](limit);
        uint256[] memory scores = new uint256[](limit);
        
        for (uint256 i = 0; i < 100; i++) {
            string memory labId = string(abi.encodePacked("lab-", i));
            if (bytes(labs[labId].labId).length > 0 && labs[labId].isActive) {
                uint256 score = labs[labId].reputationScore;
                
                // Insert into sorted array
                for (uint256 j = 0; j < limit; j++) {
                    if (score > scores[j]) {
                        // Shift elements
                        for (uint256 k = limit - 1; k > j; k--) {
                            topLabs[k] = topLabs[k - 1];
                            scores[k] = scores[k - 1];
                        }
                        topLabs[j] = labId;
                        scores[j] = score;
                        break;
                    }
                }
            }
        }
        
        return topLabs;
    }

    // Helper function to convert address to string
    function addressToString(address addr) internal pure returns (string memory) {
        bytes memory b = new bytes(20);
        for (uint256 i = 0; i < 20; i++) {
            b[i] = bytes1(uint8(uint256(uint160(addr)) / (2**(8*(19 - i)))));
        }
        return string(b);
    }
}
