import * as t from '@babel/types';

class ArrayMapHandler {
    transform(path) {
        if (
            path.node.callee.type === 'MemberExpression' &&
            path.node.callee.property.type === 'Identifier' &&
            path.node.callee.property.name === 'map'
        ) {
            const callback = path.node.arguments[0];
            const array = path.node.callee.object;

            const identifier = t.identifier('array_map');
            identifier._isPhpBuiltin = true;

            path.replaceWith(
                t.callExpression(identifier, [callback, array])
            );
        }
    }
}

export default new ArrayMapHandler();