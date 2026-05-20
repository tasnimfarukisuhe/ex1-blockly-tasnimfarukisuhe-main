import * as Blockly from 'blockly';

// Export a function to define our blocks
export function defineBlocks() {
  Blockly.defineBlocksWithJsonArray([
    {
      "type": "rbac_policy",
      "message0": "policy %1 roles %2 rules %3",
      "args0": [
        {
          "type": "field_input",
          "name": "NAME",
          "text": "HotelPropertyManagement"
        },
        {
          "type": "input_statement",
          "name": "ROLES",
          "check": "rbac_role"
        },
        {
          "type": "input_statement",
          "name": "RULES",
          "check": "rbac_rule"
        }
      ],
      "colour": 25
      
  
    },
    {
      "type": "rbac_role",
      "message0": "role %1",
      "args0": [
        {
          "type": "field_dropdown",
          "name": "ROLE",
          "options": [
            ["GeneralManager", "GENERALMANAGER"],
            ["FrontDeskAgent", "FRONTDESKAGENT"],
            ["Housekeeper", "HOUSEKEEPER"]
          ]
        }
      ],
      "previousStatement": "rbac_role",
      "nextStatement": "rbac_role",
      "colour": 50
      
      
    },
    {
      "type": "rbac_rule",
      "message0": "%1 action %2 resources %3",
      "args0": [
        {
          "type": "field_dropdown",
          "name": "EFFECT",
          "options": [
            ["Allow", "ALLOW"],
            ["Deny", "DENY"]
          ]
        },
        {
          "type": "field_dropdown",
          "name": "ACTION",
          "options": [
            ["Refund", "REFUND"],
            ["Check-in", "CHECK-IN"],
            ["Clean", "CLEAN"]
          ]
        },
        {
          "type": "input_statement",
          "name": "RESOURCES",
          "check": "rbac_resource"
        }
      ],
      "previousStatement": "rbac_rule",
      "nextStatement": "rbac_rule",
      "colour": 75
      
      
    },
    {
      "type": "rbac_resource",
      "message0": "resource %1",
      "args0": [
        {
          "type": "field_dropdown",
          "name": "RES",
          "options": [
            ["FinancialLedgers", "FINANCIALLEDGERS"],
            ["GuestRooms", "GUESTROOMS"],
            ["CleaningSchedule", "CLEANINGSCHEDULE"]
          ]
        }
      ],
      "previousStatement": "rbac_resource",
      "nextStatement": "rbac_resource",
      "colour": 100
      
      
    }
  ]);
}
