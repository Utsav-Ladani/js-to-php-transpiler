# JS to PHP Transpiler

A simple transpiler that converts JavaScript code to PHP. It supports both single file and directory transpilation, with an optional watch mode to monitor changes in source files.

Check out the demo project showcasing its usage: 👉 [React SSR in WordPress](https://github.com/Utsav-Ladani/React-SSR-in-WordPress)

> ⚠️ **Note:** This is a fun experiment only. Not intended for production use.

## Installation

```bash
npm install js-to-php-transpiler
```

## Usage

### Build

```bash
js2php <source> <dest>
```

### Watch Mode

```bash
js2php -w <source> <dest>
js2php --watch <source> <dest>
```

### Examples

```bash
# Transpile a single file
js2php ./src/app.js ./build/app.php

# Transpile a directory
js2php ./src ./build

# Watch for changes
js2php -w ./src ./build
```

## License

MIT License.
