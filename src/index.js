import fs from 'fs';
import path from 'path';

import parser from './parser/parser.js';
import transformer from './transformer/index.js';
import generator from './generator/generator.js';

const processedFiles = new Set();

export function transpileAllFilesRecursively(sourcePath, destPath) {
  const stat = fs.statSync(sourcePath);

  if (stat.isDirectory()) {
    fs.mkdirSync(destPath, { recursive: true });
    const files = fs.readdirSync(sourcePath);

    files.forEach(file => {
      transpileAllFilesRecursively(
        path.join(sourcePath, file),
        path.join(destPath, file)
      );
    });
  } else if (sourcePath.endsWith('.js')) {
    transpileFileWithImports(sourcePath, destPath);
  }
}

function transpileFileWithImports(sourcePath, destPath) {
  if (processedFiles.has(sourcePath)) {
    return;
  }
  processedFiles.add(sourcePath);

  const jsCode = fs.readFileSync(sourcePath, 'utf-8');

  const imports = extractImports(jsCode);
  const sourceDir = path.dirname(sourcePath);

  imports.forEach(importPath => {
    const resolvedImportPath = resolveImportPath(importPath, sourceDir);

    if (resolvedImportPath) {
      const importDestPath = resolvedImportPath
        .replace(path.dirname(sourcePath), path.dirname(destPath))
        .replace('.js', '.php');

      transpileFileWithImports(resolvedImportPath, importDestPath);
    }
  });

  const phpCode = transpileCode(jsCode);
  const outputPath = destPath.replace('.js', '.php');
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, phpCode);
}

function extractImports(jsCode) {
  try {
    const ast = parser.parse(jsCode);
    const imports = [];

    ast.program.body.forEach(node => {
      if (node.type === 'ImportDeclaration') {
        imports.push(node.source.value);
      }
    });

    return imports;
  } catch {
    return [];
  }
}

function resolveImportPath(importPath, sourceDir) {
  if (!importPath.startsWith('./')) {
    return null;
  }

  const resolvedPath = path.resolve(
    sourceDir,
    importPath.endsWith('.js') ? importPath : importPath + '.js'
  );

  return fs.existsSync(resolvedPath) ? resolvedPath : null;
}

function transpileCode(jsCode) {
  const ast = parser.parse(jsCode);
  const transformedAst = transformer.transform(ast);
  const phpCode = generator.generate(transformedAst);
  return phpCode;
}