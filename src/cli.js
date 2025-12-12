#!/usr/bin/env node

import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';
import fs from 'fs';
import path from 'path';
import { transpileAllFilesRecursively } from './index.js';

// ANSI color codes
const colors = {
    reset: '\x1b[0m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    red: '\x1b[31m',
    cyan: '\x1b[36m',
    dim: '\x1b[2m',
};

function log(message, color = colors.reset) {
    const time = `${colors.dim}[${new Date().toLocaleTimeString()}]${colors.reset}`;
    console.log(`${time} ${color}${message}${colors.reset}`);
}

function build(source, dest) {
    const sourcePath = path.resolve(source);
    const destPath = path.resolve(dest);

    if (!fs.existsSync(sourcePath)) {
        log(`Error: Source not found: ${sourcePath}`, colors.red);
        process.exit(1);
    }

    transpileAllFilesRecursively(sourcePath, destPath);
    log('✅ Transpiled successfully.', colors.green);
}

function watch(source, dest) {
    const sourcePath = path.resolve(source);

    log('👀 Watching for changes...', colors.cyan);

    build(source, dest);

    const sourceDir = path.dirname(sourcePath);

    fs.watch(sourceDir, { recursive: true }, (eventType, filename) => {
        if (filename && filename.endsWith('.js')) {
            log(`File changed: ${filename}`, colors.yellow);
            try {
                build(source, dest);
            } catch (err) {
                log(`Error: ${err.message}`, colors.red);
            }
        }
    });
}

yargs(hideBin(process.argv))
    .usage('Usage: js2php [options] <source> <dest>')
    .command(
        '$0 <source> <dest>',
        'Transpile JS to PHP',
        (yargs) => {
            yargs
                .positional('source', { describe: 'Source file or directory', type: 'string' })
                .positional('dest', { describe: 'Destination file or directory', type: 'string' });
        },
        (argv) => {
            if (argv.watch) {
                watch(argv.source, argv.dest);
            } else {
                build(argv.source, argv.dest);
            }
        }
    )
    .option('watch', {
        alias: 'w',
        type: 'boolean',
        description: 'Watch for file changes'
    })
    .help()
    .argv;