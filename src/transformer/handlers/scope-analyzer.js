import babelTraverse from '@babel/traverse';

const traverse = babelTraverse.default;

class ScopeAnalyzer {
  findCapturedVariables(path, context) {
    const referenced = new Set();
    const declared = new Set();

    traverse(path.node, {
      VariableDeclaration: (path) => {
        path.node.declarations.forEach(decl => {
          declared.add(decl.id.name);
        });
      },
      Identifier: (path) => {
        if (path.isReferencedIdentifier() && !path.isDeclaration()) {
          referenced.add(path.node.name);
        }
      },
    }, path.scope, {}, path.parentPath);

    const captured = [...referenced].filter(
      name => !declared.has(name)
        // && context.has(name) TODO: Fix this to check in context
        && !path.node.params.some(param => param.name === name)
        && path.node.id?.name !== name
    );

    return captured;
  }
}

export default new ScopeAnalyzer();