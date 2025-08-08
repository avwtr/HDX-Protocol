// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract ActivityLog {
    struct Activity {
        string activityId;
        address performedBy;
        string action;
        string targetObject;
        string targetType;
        string value;
        string timestamp;
        string license;
        string authenticitySignature;
        string environment;
    }

    Activity[] public activities;

    event ActivityRecorded(string activityId, address indexed performedBy);

    function recordActivity(
        string memory _activityId,
        string memory _action,
        string memory _targetObject,
        string memory _targetType,
        string memory _value,
        string memory _timestamp,
        string memory _license,
        string memory _authenticitySignature,
        string memory _environment
    ) public {
        Activity memory newActivity = Activity({
            activityId: _activityId,
            performedBy: msg.sender,
            action: _action,
            targetObject: _targetObject,
            targetType: _targetType,
            value: _value,
            timestamp: _timestamp,
            license: _license,
            authenticitySignature: _authenticitySignature,
            environment: _environment
        });

        activities.push(newActivity);

        emit ActivityRecorded(_activityId, msg.sender);
    }

    function getAllActivities() public view returns (Activity[] memory) {
        return activities;
    }
}
