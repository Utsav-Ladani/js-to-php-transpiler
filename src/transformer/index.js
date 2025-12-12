import babelTraverse from '@babel/traverse';
import TransformContext from './context.js';
import functionHandler from './handlers/function.js';
import arrayMapHandler from './handlers/array-map.js';

const traverse = babelTraverse.default;

class Transformer {
  transform(ast) {
    const varaibleContext = new TransformContext();

    /** Function Closures : Starts */
    traverse(ast, {
      VariableDeclaration: (path) => {
        path.node.declarations.forEach(decl => {
          varaibleContext.defineVariable(decl.id.name);
        });
      },
      FunctionDeclaration: (path) => {
        path.node.params.forEach(param => {
          varaibleContext.defineVariable(param.name);
        });
        functionHandler.transform(path, varaibleContext);
      },
      BinaryExpression: (path) => {
        varaibleContext.defineVariable(path.node.left.name);
        varaibleContext.defineVariable(path.node.right.name);
      },
      ImportDeclaration: (path) => {
        path.node.specifiers.forEach(specifier => {
          varaibleContext.defineVariable(specifier.local.name);
        });
      },
      CallExpression: (path) => {
        varaibleContext.defineVariable(path.node.callee.name);
        arrayMapHandler.transform(path);
      },
      ArrowFunctionExpression: (path) => {
        functionHandler.transform(path, varaibleContext);
      },
    });

    /** Function Closures : End */

    return ast;
  }
}

export default new Transformer();