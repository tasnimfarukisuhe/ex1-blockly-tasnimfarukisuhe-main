import * as Blockly from 'blockly';

import { javascriptGenerator } from 'blockly/javascript';
export const generator = javascriptGenerator;

generator.INDENT = '  ';

generator.forBlock['rbac_role'] = function (block: Blockly.Block): string {
  const role = String(block.getFieldValue('ROLE'));
  return `${JSON.stringify(role)}\n`;
};

generator.forBlock['rbac_resource'] = function (block: Blockly.Block): string {
  const resource = String(block.getFieldValue('RES'));
  return `${JSON.stringify(resource)}\n`;
};

generator.forBlock['rbac_rule'] = function (block: Blockly.Block): string {
  const effect = block.getFieldValue('EFFECT') === 'ALLOW' ? 'Allow' : 'Deny';
  const action = String(block.getFieldValue('ACTION'));
  const resourceLines = generator.statementToCode(block, 'RESOURCES').split('\n');
  const resources: string[] = [];

  for (const line of resourceLines) {
    const resource = line.trim();
    if (resource) {
      resources.push(resource);
    }
  }

  return `if (action === ${JSON.stringify(action)} && [${resources.join(', ')}].includes(resource)) return ${JSON.stringify(effect)};\n`;
};

generator.forBlock['rbac_policy'] = function (block: Blockly.Block): string {
  const name = block.getFieldValue('NAME') || 'Policy';
  const roleLines = generator.statementToCode(block, 'ROLES').split('\n');
  const roles: string[] = [];

  for (const line of roleLines) {
    const role = line.trim();
    if (role) {
      roles.push(role);
    }
  }

  const rules = generator.statementToCode(block, 'RULES');

  return `function ${name}(role, action, resource) {
  const allowedRoles = [${roles.join(', ')}];
  if (!allowedRoles.includes(role)) return "Deny";
${rules}  return "Deny";
}
`;
};
