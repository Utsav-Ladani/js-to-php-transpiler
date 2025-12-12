class Generator {
  generate(ast) {
    const code = [
      '<?php',
      'global $exports;',
    ];

    ast.program.body.forEach(node => {
      code.push(this.generateNode(node));
    });

    return code.join('\n');
  }

  generateNode(node, context = {}) {
    if (!node) {
      return '';
    }

    if (node.type === 'VariableDeclaration') {
      return this.generateVariableDeclaration(node);
    }

    if (node.type === 'VariableDeclarator') {
      return this.generateVariableDeclarator(node);
    }

    if (node.type === 'Identifier') {
      return this.generateIdentifier(node, context);
    }

    if (node.type === 'NumericLiteral') {
      return this.generateNumericLiteral(node);
    }

    if (node.type === 'FunctionDeclaration') {
      return this.generateFunctionDeclaration(node);
    }

    if (node.type === 'BlockStatement') {
      return this.generateBlockStatement(node);
    }

    if (node.type === 'ReturnStatement') {
      return this.generateReturnStatement(node);
    }

    if (node.type === 'StringLiteral') {
      return `'${node.value}'`;
    }

    if (node.type === 'ConditionalExpression') {
      return this.generateConditionalExpression(node);
    }

    if (node.type === 'BinaryExpression') {
      return this.generateBinaryExpression(node);
    }

    if (node.type === 'CallExpression') {
      return this.generateCallExpression(node);
    }

    if (node.type === 'NullLiteral') {
      return this.generateNullLiteral(node);
    }

    if (node.type === 'ExpressionStatement') {
      return this.generateExpressionStatement(node);
    }

    if (node.type === 'ArrayPattern') {
      return this.generateArrayPattern(node);
    }

    if (node.type === 'IfStatement') {
      return this.generateIfStatement(node);
    }

    if (node.type === 'LogicalExpression') {
      return this.generateLogicalExpression(node);
    }

    if (node.type === 'MemberExpression') {
      return this.generateMemberExpression(node);
    }

    if (node.type === 'NewExpression') {
      return this.generateNewExpression(node);
    }

    if (node.type === 'AssignmentExpression') {
      return this.generateAssignmentExpression(node);
    }

    if (node.type === 'ArrayExpression') {
      return this.generateArrayExpression(node);
    }

    if (node.type === 'ObjectExpression') {
      return this.generateObjectExpression(node);
    }

    if (node.type === 'ObjectProperty') {
      return this.generateObjectProperty(node);
    }

    if (node.type === 'SpreadElement') {
      return this.generateSpreadElement(node);
    }

    if (node.type === 'BooleanLiteral') {
      return this.generateBooleanLiteral(node);
    }

    if (node.type === 'RestElement') {
      return this.generateRestElement(node);
    }

    if (node.type === 'ArrowFunctionExpression') {
      return this.generateArrowFunctionExpression(node);
    }

    if (node.type === 'ExportNamedDeclaration') {
      return this.generateExportNamedDeclaration(node);
    }

    if (node.type === 'ImportDeclaration') {
      return this.generateImportDeclaration(node);
    }

    if (node.type === 'ImportSpecifier') {
      return this.generateImportSpecifier(node);
    }

    if (node.type === 'ImportDefaultSpecifier') {
      return this.generateImportDefaultSpecifier(node);
    }

    if (node.type === 'ExportDefaultDeclaration') {
      return this.generateExportDefaultDeclaration(node);
    }

    console.warn(`No generator for node type: ${node.type}`);

    return '';
  }

  generateVariableDeclaration(node) {
    return `${node.declarations.map(this.generateNode.bind(this)).join(';\n')};`;
  }

  generateVariableDeclarator(node) {
    return `${this.generateNode(node.id)} = ${this.generateNode(node.init)}`;
  }

  generateIdentifier(node, context = {}) {
    if (context.isFunctionName || context.isProperty || node._isPhpBuiltin) {
      return node.name;
    }

    return `$${node.name}`;
  }

  generateNumericLiteral(node) {
    return node.value.toString();
  }

  generateFunctionDeclaration(node) {
    const id = this.generateNode(node.id);
    const params = node.params.map(this.generateNode.bind(this)).join(', ');
    const body = this.generateNode(node.body);

    if (node.capturedVariables?.length > 0) {
      const use = ` use (${node.capturedVariables.map(varName => `$${varName}`).join(', ')})`;

      return `${id} = function(${params})${use} ${body};`;
    }

    return `${id} = function(${params}) ${body};`;
  }

  generateBlockStatement(node) {
    const body = node.body.map(this.generateNode.bind(this)).join('\n');
    return `{\n${body}\n}`;
  }

  generateReturnStatement(node) {
    const argument = this.generateNode(node.argument);
    return `return ${argument};`;
  }

  generateConditionalExpression(node) {
    const test = this.generateNode(node.test);
    const consequent = this.generateNode(node.consequent);
    const alternate = this.generateNode(node.alternate);

    return `${test} ? ${consequent} : ${alternate}`;
  }

  generateBinaryExpression(node) {
    const left = this.generateNode(node.left);
    const right = this.generateNode(node.right);
    const operator = node.operator;

    if (node.left.type === 'StringLiteral' && node.operator === '+') {
      return `${left} . ${right}`;
    }

    return `${left} ${operator} ${right}`;
  }

  generateCallExpression(node) {
    const callee = this.generateNode(node.callee);
    const args = node.arguments.map(this.generateNode.bind(this)).join(', ');

    return `${callee}(${args})`;
  }

  generateNullLiteral(node) {
    return 'null';
  }

  generateExpressionStatement(node) {
    return `${this.generateNode(node.expression)};`;
  }

  generateArrayPattern(node) {
    const elements = node.elements.map(el => this.generateNode(el)).join(', ');

    return `list(${elements})`;
  }

  generateIfStatement(node) {
    const test = this.generateNode(node.test);
    const consequent = this.generateNode(node.consequent);
    const alternate = this.generateNode(node.alternate);

    if (alternate) {
      return `if (${test}) ${consequent} else ${alternate}`;
    }

    return `if (${test}) ${consequent}`;
  }

  generateLogicalExpression(node) {
    const left = this.generateNode(node.left);
    const right = this.generateNode(node.right);
    const operator = node.operator;

    return `${left} ${operator} ${right}`;
  }

  generateMemberExpression(node) {
    const object = this.generateNode(node.object);
    const property = this.generateNode(node.property, { isProperty: true });

    return `${object}->${property}`;
  }

  generateNewExpression(node) {
    const callee = this.generateNode(node.callee, { isFunctionName: true });
    const args = node.arguments.map(this.generateNode.bind(this)).join(', ');

    return `new ${callee}(${args})`;
  }

  generateAssignmentExpression(node) {
    const left = this.generateNode(node.left);
    const right = this.generateNode(node.right);
    const operator = node.operator;

    return `${left} ${operator} ${right}`;
  }

  generateArrayExpression(node) {
    const elements = node.elements.map(this.generateNode.bind(this)).join(', ');
    return `[${elements}]`;
  }

  generateObjectExpression(node) {
    const properties = node.properties.map(this.generateNode.bind(this)).join(', ');
    return `[${properties}]`;
  }

  generateObjectProperty(node) {
    const key = this.generateNode(node.key, { isProperty: true });
    const value = this.generateNode(node.value);

    // TODO: Improve this logic to handle different key types
    return `${node.key.type === 'Identifier' ? `'${key}'` : key} => ${value}`;
  }

  generateSpreadElement(node) {
    const argument = this.generateNode(node.argument);
    return `...${argument}`;
  }

  generateBooleanLiteral(node) {
    return node.value ? 'true' : 'false';
  }

  generateRestElement(node) {
    const argument = this.generateNode(node.argument);
    return `...${argument}`;
  }

  generateArrowFunctionExpression(node) {
    const params = node.params.map(this.generateNode.bind(this)).join(', ');
    const body = this.generateNode(node.body);

    const isReturnBody = node.body.type !== 'BlockStatement';
    const bodyContent = isReturnBody
      ? `{return ${body};}`
      : body;

    if (node.capturedVariables?.length > 0) {
      const use = ` use (${node.capturedVariables.map(varName => `$${varName}`).join(', ')})`;

      return `function(${params})${use} ${bodyContent}`;
    }

    return `function(${params}) ${bodyContent}`;
  }

  generateExportNamedDeclaration(node) {
    const id = this.generateNode(node.declaration.id, { isFunctionName: true });
    const params = node.declaration.params.map(this.generateNode.bind(this)).join(', ');
    const body = this.generateNode(node.declaration.body);

    if (node.declaration.capturedVariables?.length > 0) {
      const use = ` use (${node.declaration.capturedVariables.map(varName => `$${varName}`).join(', ')})`;

      return `$exports['${id}'] = function(${params})${use} ${body};`;
    }

    return `$exports['${id}'] = function(${params}) ${body};`;
  }

  generateImportDeclaration(node) {
    const source = node.source.value;

    const phpStatements = [
      '$exports = [];',
    ];

    if (source.startsWith('./')) {
      phpStatements.push(`require SERVER_BUILD_DIR . '/${source.replace('./', '').replace('.js', '.php')}';`);
    } else {
      phpStatements.push(`require SERVER_MODULES_DIR . '/${source}/index.php';`);
    }

    phpStatements.push(...node.specifiers.map(this.generateNode.bind(this)));

    return phpStatements.join('\n');
  }

  generateImportSpecifier(node) {
    const imported = this.generateNode(node.imported, { isFunctionName: true });
    const local = this.generateNode(node.local, { isFunctionName: true });

    return `$${local} = $exports['${imported}'];`;
  }

  generateImportDefaultSpecifier(node) {
    const local = this.generateNode(node.local, { isFunctionName: true });

    return `$${local} = $exports['default'];`;
  }

  generateExportDefaultDeclaration(node) {
    const params = node.declaration.params.map(this.generateNode.bind(this)).join(', ');
    const body = this.generateNode(node.declaration.body);

    if (node.declaration.capturedVariables?.length > 0) {
      const use = ` use (${node.declaration.capturedVariables.map(varName => `$${varName}`).join(', ')})`;

      return `$exports['default'] = function(${params})${use} ${body};`;
    }

    return `$exports['default'] = function(${params}) ${body};`;
  }
}

export default new Generator();