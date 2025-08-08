// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract ObjectRegistry {
    struct ScientificObject {
        string objectId;
        string contentHash;
        address createdBy;
        address curatedBy;
        string originType;
        string sourceLink;
        string license;
        string labContext;
        string timestamp;
        string environment;
        string authenticitySignature;
    }

    mapping(string => ScientificObject) public objects;

    event ObjectRegistered(
        string objectId,
        address indexed createdBy,
        string contentHash,
        string labContext,
        string environment
    );

    function registerObject(
        string memory objectId,
        string memory contentHash,
        string memory curatedBy,
        string memory originType,
        string memory sourceLink,
        string memory license,
        string memory labContext,
        string memory timestamp,
        string memory environment,
        string memory authenticitySignature
    ) public {
        require(bytes(objects[objectId].objectId).length == 0, "Object already exists");

        objects[objectId] = ScientificObject({
            objectId: objectId,
            contentHash: contentHash,
            createdBy: msg.sender,
            curatedBy: bytes(curatedBy).length == 0 ? address(0) : parseAddr(curatedBy),
            originType: originType,
            sourceLink: sourceLink,
            license: license,
            labContext: labContext,
            timestamp: timestamp,
            environment: environment,
            authenticitySignature: authenticitySignature
        });

        emit ObjectRegistered(objectId, msg.sender, contentHash, labContext, environment);
    }

    // helper function to convert a string to address (for curatedBy)
    function parseAddr(string memory _a) internal pure returns (address addr) {
        bytes memory tmp = bytes(_a);
        uint160 iaddr = 0;
        uint160 b1;
        uint160 b2;

        for (uint i = 2; i < 2 + 2 * 20; i += 2) {
            b1 = uint160(uint8(tmp[i]));
            b2 = uint160(uint8(tmp[i + 1]));

            b1 = b1 >= 97 ? b1 - 87 : b1 >= 65 ? b1 - 55 : b1 - 48;
            b2 = b2 >= 97 ? b2 - 87 : b2 >= 65 ? b2 - 55 : b2 - 48;

            iaddr = (iaddr << 8) | (b1 << 4) | b2;
        }
        return address(iaddr);
    }
}
